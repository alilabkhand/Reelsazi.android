package ir.jonoobyar.reelstudio;

import android.app.Activity;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Intent;
import android.media.MediaScannerConnection;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import android.webkit.JavascriptInterface;

import org.json.JSONObject;

import java.io.BufferedOutputStream;
import java.io.File;
import java.io.FileOutputStream;
import java.io.OutputStream;

/**
 * Native Android MediaStore bridge for Jonoob-Yar Reel Studio.
 * Supports chunked streaming writes so large MP4/WebM videos never OOM.
 */
public class MediaStoreBridge {
    private static final String SUBFOLDER = "JonoobYar";

    private final Activity activity;
    private final Object lock = new Object();

    private OutputStream activeStream = null;
    private Uri activeUri = null;
    private File activeLegacyFile = null;
    private String activeMime = "";
    private String activeDisplayPath = "";
    private boolean isLegacyMode = false;

    public MediaStoreBridge(Activity activity) {
        this.activity = activity;
    }

    @JavascriptInterface
    public boolean isNativeAndroid() {
        return true;
    }

    @JavascriptInterface
    public String beginSave(String fileName, String mimeType) {
        synchronized (lock) {
            closeAndCleanupPending();
            try {
                String safeName = sanitizeFileName(fileName);
                String safeMime = (mimeType == null || mimeType.trim().isEmpty())
                        ? "application/octet-stream"
                        : mimeType.trim();

                String folderLabel;
                if (safeMime.startsWith("video/")) {
                    folderLabel = "Movies/" + SUBFOLDER;
                } else if (safeMime.startsWith("image/")) {
                    folderLabel = "Pictures/" + SUBFOLDER;
                } else {
                    folderLabel = "Download/" + SUBFOLDER;
                }

                activeMime = safeMime;
                activeDisplayPath = folderLabel + "/" + safeName;

                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    isLegacyMode = false;
                    ContentResolver resolver = activity.getContentResolver();
                    ContentValues values = new ContentValues();
                    values.put(MediaStore.MediaColumns.DISPLAY_NAME, safeName);
                    values.put(MediaStore.MediaColumns.MIME_TYPE, safeMime);
                    values.put(MediaStore.MediaColumns.RELATIVE_PATH, folderLabel + "/");
                    values.put(MediaStore.MediaColumns.IS_PENDING, 1);

                    Uri collection;
                    if (safeMime.startsWith("video/")) {
                        collection = MediaStore.Video.Media.EXTERNAL_CONTENT_URI;
                    } else if (safeMime.startsWith("image/")) {
                        collection = MediaStore.Images.Media.EXTERNAL_CONTENT_URI;
                    } else {
                        collection = MediaStore.Downloads.EXTERNAL_CONTENT_URI;
                    }

                    Uri inserted = resolver.insert(collection, values);
                    if (inserted == null) {
                        return err("MediaStore insert returned null");
                    }
                    OutputStream os = resolver.openOutputStream(inserted, "w");
                    if (os == null) {
                        resolver.delete(inserted, null, null);
                        return err("Could not open MediaStore output stream");
                    }
                    activeUri = inserted;
                    activeStream = new BufferedOutputStream(os, 65536);
                } else {
                    isLegacyMode = true;
                    String baseType;
                    if (safeMime.startsWith("video/")) {
                        baseType = Environment.DIRECTORY_MOVIES;
                    } else if (safeMime.startsWith("image/")) {
                        baseType = Environment.DIRECTORY_PICTURES;
                    } else {
                        baseType = Environment.DIRECTORY_DOWNLOADS;
                    }
                    File dir = new File(Environment.getExternalStoragePublicDirectory(baseType), SUBFOLDER);
                    if (!dir.exists() && !dir.mkdirs()) {
                        return err("Could not create folder: " + dir.getAbsolutePath());
                    }
                    File outFile = new File(dir, safeName);
                    activeLegacyFile = outFile;
                    activeUri = Uri.fromFile(outFile);
                    activeStream = new BufferedOutputStream(new FileOutputStream(outFile), 65536);
                }

                JSONObject res = new JSONObject();
                res.put("ok", true);
                res.put("path", activeDisplayPath);
                return res.toString();
            } catch (Exception e) {
                closeAndCleanupPending();
                return err(e.getMessage() != null ? e.getMessage() : e.toString());
            }
        }
    }

    @JavascriptInterface
    public String appendChunk(String base64Chunk) {
        synchronized (lock) {
            if (activeStream == null) {
                return err("No active save session");
            }
            try {
                if (base64Chunk != null && !base64Chunk.isEmpty()) {
                    byte[] data = Base64.decode(base64Chunk, Base64.DEFAULT);
                    activeStream.write(data);
                }
                JSONObject res = new JSONObject();
                res.put("ok", true);
                return res.toString();
            } catch (Exception e) {
                return err(e.getMessage() != null ? e.getMessage() : e.toString());
            }
        }
    }

    @JavascriptInterface
    public String finishSave() {
        synchronized (lock) {
            if (activeStream == null) {
                return err("No active save session");
            }
            try {
                activeStream.flush();
                activeStream.close();
                activeStream = null;

                String uriString = activeUri != null ? activeUri.toString() : "";
                String pathOut = activeDisplayPath;
                String mimeOut = activeMime;

                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q && !isLegacyMode && activeUri != null) {
                    ContentValues values = new ContentValues();
                    values.put(MediaStore.MediaColumns.IS_PENDING, 0);
                    activity.getContentResolver().update(activeUri, values, null, null);
                } else if (isLegacyMode && activeLegacyFile != null) {
                    MediaScannerConnection.scanFile(
                            activity.getApplicationContext(),
                            new String[]{activeLegacyFile.getAbsolutePath()},
                            new String[]{mimeOut},
                            null
                    );
                }

                activeUri = null;
                activeLegacyFile = null;
                activeMime = "";
                activeDisplayPath = "";

                JSONObject res = new JSONObject();
                res.put("ok", true);
                res.put("uri", uriString);
                res.put("path", pathOut);
                res.put("mimeType", mimeOut);
                return res.toString();
            } catch (Exception e) {
                closeAndCleanupPending();
                return err(e.getMessage() != null ? e.getMessage() : e.toString());
            }
        }
    }

    @JavascriptInterface
    public String abortSave() {
        synchronized (lock) {
            closeAndCleanupPending();
            try {
                JSONObject res = new JSONObject();
                res.put("ok", true);
                return res.toString();
            } catch (Exception e) {
                return "{\"ok\":true}";
            }
        }
    }

    @JavascriptInterface
    public String saveMediaBase64(String base64Data, String fileName, String mimeType) {
        String start = beginSave(fileName, mimeType);
        try {
            JSONObject sObj = new JSONObject(start);
            if (!sObj.optBoolean("ok", false)) return start;
        } catch (Exception e) {
            return err("Failed to start save");
        }
        String chunkRes = appendChunk(base64Data);
        try {
            JSONObject cObj = new JSONObject(chunkRes);
            if (!cObj.optBoolean("ok", false)) {
                abortSave();
                return chunkRes;
            }
        } catch (Exception e) {
            abortSave();
            return err("Failed to write chunk");
        }
        return finishSave();
    }

    @JavascriptInterface
    public String shareMedia(String uriStr, String mimeType) {
        try {
            if (uriStr == null || uriStr.trim().isEmpty()) {
                return err("Empty media URI");
            }
            final Uri uri = Uri.parse(uriStr.trim());
            final String safeMime = (mimeType == null || mimeType.trim().isEmpty()) ? "*/*" : mimeType.trim();

            activity.runOnUiThread(() -> {
                Intent share = new Intent(Intent.ACTION_SEND);
                share.setType(safeMime);
                share.putExtra(Intent.EXTRA_STREAM, uri);
                share.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                Intent chooser = Intent.createChooser(share, "اشتراک‌گذاری فایل");
                chooser.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                activity.startActivity(chooser);
            });

            JSONObject res = new JSONObject();
            res.put("ok", true);
            return res.toString();
        } catch (Exception e) {
            return err(e.getMessage() != null ? e.getMessage() : e.toString());
        }
    }

    private void closeAndCleanupPending() {
        if (activeStream != null) {
            try { activeStream.close(); } catch (Exception ignored) {}
            activeStream = null;
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q && !isLegacyMode && activeUri != null) {
            try {
                activity.getContentResolver().delete(activeUri, null, null);
            } catch (Exception ignored) {}
        } else if (isLegacyMode && activeLegacyFile != null && activeLegacyFile.exists()) {
            try { activeLegacyFile.delete(); } catch (Exception ignored) {}
        }
        activeUri = null;
        activeLegacyFile = null;
        activeMime = "";
        activeDisplayPath = "";
    }

    private String sanitizeFileName(String name) {
        String base = (name == null || name.trim().isEmpty()) ? "jonoobyar-file" : name.trim();
        base = base.replaceAll("[\\\\/:*?\"<>|\\s]+", "_");
        if (base.length() > 80) {
            int dot = base.lastIndexOf('.');
            if (dot > 0) {
                String ext = base.substring(dot);
                base = base.substring(0, Math.min(dot, 70)) + ext;
            } else {
                base = base.substring(0, 80);
            }
        }
        return base;
    }

    private String err(String msg) {
        try {
            JSONObject obj = new JSONObject();
            obj.put("ok", false);
            obj.put("error", msg);
            return obj.toString();
        } catch (Exception e) {
            return "{\"ok\":false,\"error\":\"Unknown error\"}";
        }
    }
}

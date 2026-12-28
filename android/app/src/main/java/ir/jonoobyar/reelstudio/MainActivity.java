package ir.jonoobyar.reelstudio;

import android.os.Bundle;
import android.webkit.WebView;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    private boolean mediaBridgeAttached = false;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        attachMediaBridge();
    }

    @Override
    public void onStart() {
        super.onStart();
        attachMediaBridge();
    }

    private void attachMediaBridge() {
        if (mediaBridgeAttached) return;
        if (getBridge() != null) {
            WebView webView = getBridge().getWebView();
            if (webView != null) {
                webView.addJavascriptInterface(new MediaStoreBridge(this), "JonoobYarMedia");
                mediaBridgeAttached = true;
            }
        }
    }
}

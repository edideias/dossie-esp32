package br.com.edeletronica.dossie;

import android.app.Activity;
import android.content.ClipData;
import android.provider.MediaStore;
import android.webkit.WebChromeClient;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.ValueCallback;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import androidx.core.content.FileProvider;
import java.io.File;
import androidx.webkit.WebViewAssetLoader;


/** Dossiê ESP32: aplicativo interativo e offline (HTML dentro de uma WebView) + livro em PDF. */
public class MainActivity extends Activity {
    private static final String HOST = "appassets.androidplatform.net";
    private WebView web;
    private ValueCallback<Uri[]> cb;
    private Uri camUri;

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("#02110D"));
        setContentView(web);

        final WebViewAssetLoader loader = new WebViewAssetLoader.Builder()
                .setDomain(HOST)
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();

        WebSettings s = web.getSettings();
        s.setCacheMode(WebSettings.LOAD_NO_CACHE);
        web.clearCache(true);
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setAllowFileAccess(false);
        s.setBuiltInZoomControls(false);
        s.setTextZoom(100);

        web.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (HOST.equals(u.getHost())) return false;
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW, u));
                } catch (Exception e) { }
                return true;
            }

            @Override
            public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                Uri u = r.getUrl();
                if (!HOST.equals(u.getHost())) return null;
                WebResourceResponse resp = loader.shouldInterceptRequest(u);
                String p = u.getPath();
                if (resp != null && p != null && p.endsWith(".js")) {
                    return new WebResourceResponse("text/javascript", "utf-8", resp.getData());
                }
                if (resp != null && p != null && p.endsWith(".json")) {
                    return new WebResourceResponse("application/json", "utf-8", resp.getData());
                }
                return resp;
            }
        });


        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView w, ValueCallback<Uri[]> c, FileChooserParams p) {
                if (cb != null) cb.onReceiveValue(null);
                cb = c;
                try {
                    Intent i;
                    if (p.isCaptureEnabled()) {
                        File dir = new File(getCacheDir(), "fotos");
                        dir.mkdirs();
                        File f = File.createTempFile("foto", ".jpg", dir);
                        camUri = FileProvider.getUriForFile(MainActivity.this, getPackageName() + ".fp", f);
                        i = new Intent(MediaStore.ACTION_IMAGE_CAPTURE);
                        i.putExtra(MediaStore.EXTRA_OUTPUT, camUri);
                        i.setClipData(ClipData.newRawUri("", camUri));
                        i.addFlags(Intent.FLAG_GRANT_WRITE_URI_PERMISSION | Intent.FLAG_GRANT_READ_URI_PERMISSION);
                    } else {
                        camUri = null;
                        i = new Intent(Intent.ACTION_GET_CONTENT);
                        i.addCategory(Intent.CATEGORY_OPENABLE);
                        i.setType("image/*");
                    }
                    startActivityForResult(i, 1);
                } catch (Exception e) {
                    cb = null;
                    c.onReceiveValue(null);
                }
                return true;
            }
        });

        if (b != null) web.restoreState(b);
        else web.loadUrl("https://" + HOST + "/assets/www/index.html");
    }

    @Override
    protected void onActivityResult(int req, int res, Intent data) {
        super.onActivityResult(req, res, data);
        if (req != 1 || cb == null) return;
        Uri[] out = null;
        if (res == Activity.RESULT_OK) {
            if (camUri != null) {
                out = new Uri[]{camUri};
            } else if (data != null) {
                if (data.getClipData() != null && data.getClipData().getItemCount() > 0) {
                    int n = data.getClipData().getItemCount();
                    out = new Uri[n];
                    for (int k = 0; k < n; k++) out[k] = data.getClipData().getItemAt(k).getUri();
                } else if (data.getData() != null) {
                    out = new Uri[]{data.getData()};
                }
            }
        }
        cb.onReceiveValue(out);
        cb = null;
        camUri = null;
    }

    @Override
    protected void onSaveInstanceState(Bundle o) {
        super.onSaveInstanceState(o);
        web.saveState(o);
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("(window.dossieBack&&window.dossieBack())?'1':'0'", new ValueCallback<String>() {
            @Override
            public void onReceiveValue(String v) {
                if (v == null || !v.contains("1")) MainActivity.super.onBackPressed();
            }
        });
    }
}

package com.jjptt.kanabattle;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import androidx.core.content.FileProvider;
import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import android.os.Bundle;
import android.speech.tts.TextToSpeech;
import android.webkit.JavascriptInterface;
import java.util.Locale;
import android.view.View;
import android.view.WindowManager;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import androidx.webkit.WebViewAssetLoader;

// 整個遊戲是 assets/web/ 裡的網頁；用 https://appassets.androidplatform.net/ 開，跟網頁版行為一樣。
public class MainActivity extends Activity {
    private WebView web;
    private TextToSpeech tts;
    // 去哪裡查新版：tools/build-apk.sh 打包時寫進 assets/web/update.txt，每行「ver.txt 網址 空格 APK 網址」，依序試
    // 公開版只有 GitHub；自家版會再加上本機 tools/update-home.txt 的網址（那個檔不進 git）
    private String[][] sources() {
        java.util.List<String[]> l = new java.util.ArrayList<>();
        try (InputStream in = getAssets().open("web/update.txt")) {
            for (String line : new String(in.readAllBytes()).split("\n")) {
                String[] p = line.trim().split("\\s+");
                if (p.length == 2 && !p[0].startsWith("#")) l.add(p);
            }
        } catch (Exception ignored) {}
        return l.toArray(new String[0][]);
    }
    String[] source = null; // 查新版時連得到的那一組，下載也用它
    private int remoteVer = 0;

    // WebView 沒有 speechSynthesis，改用手機內建的文字轉語音念招式名
    public class Voice {
        @JavascriptInterface public void say(String text, String lang) {
            if (tts == null) return;
            tts.setLanguage(Locale.forLanguageTag(lang == null || lang.isEmpty() ? "ja-JP" : lang));
            tts.setSpeechRate(1.25f); tts.setPitch(1.1f);
            tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "kb");
        }
        @JavascriptInterface public void stop() { if (tts != null) tts.stop(); }
        // 使用者在「有新版」提示上按了更新：下載新 APK，開系統安裝畫面
        @JavascriptInterface public void update() { new Thread(MainActivity.this::downloadAndInstall).start(); }
    }

    private int myVer() {
        try { return Integer.parseInt(getPackageManager().getPackageInfo(getPackageName(), 0).versionName.trim()); }
        catch (Exception e) { return 0; }
    }
    private HttpURLConnection get(String url) throws Exception {
        HttpURLConnection c = (HttpURLConnection) new URL(url).openConnection();
        c.setConnectTimeout(4000); c.setReadTimeout(20000); c.setUseCaches(false); c.setInstanceFollowRedirects(true);
        return c;
    }
    // 查有沒有比較新的版本；全部連不到就安靜略過
    private void checkUpdate() {
        new Thread(() -> {
            for (String[] src : sources()) {
                try {
                    HttpURLConnection c = get(src[0]);
                    if (c.getResponseCode() != 200) continue;
                    String v; try (InputStream in = c.getInputStream()) { v = new String(in.readAllBytes()).trim(); }
                    remoteVer = Integer.parseInt(v); source = src;
                    android.util.Log.i("kbUpdate", "src=" + src[0] + " remote=" + remoteVer + " mine=" + myVer());
                    if (remoteVer > myVer()) runOnUiThread(() -> web.evaluateJavascript("window.kbUpdate&&kbUpdate(" + remoteVer + ")", null));
                    return;
                } catch (Exception e) { android.util.Log.w("kbUpdate", "check failed " + src[0] + ": " + e); }
            }
        }).start();
    }
    private void js(String code) { runOnUiThread(() -> web.evaluateJavascript(code, null)); }
    private void downloadAndInstall() {
        try {
            js("window.kbUpdateMsg&&kbUpdateMsg('下載中…')");
            if (source == null) throw new Exception("no source");
            HttpURLConnection c = get(source[1]);
            if (c.getResponseCode() != 200) throw new Exception("HTTP " + c.getResponseCode());
            File dir = new File(getCacheDir(), "update"); dir.mkdirs();
            File f = new File(dir, "kana-battle.apk");
            try (InputStream in = c.getInputStream(); FileOutputStream out = new FileOutputStream(f)) { in.transferTo(out); }
            Uri u = FileProvider.getUriForFile(this, getPackageName() + ".files", f);
            Intent i = new Intent(Intent.ACTION_VIEW).setDataAndType(u, "application/vnd.android.package-archive")
                    .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(i);
            js("window.kbUpdateMsg&&kbUpdateMsg('請按安裝')");
        } catch (Exception e) {
            js("window.kbUpdateMsg&&kbUpdateMsg('更新失敗：連不到網路，請稍後再試')");
        }
    }

    @Override protected void onCreate(Bundle b) {
        super.onCreate(b);
        android.webkit.WebView.setWebContentsDebuggingEnabled(true); // 自家用，方便用 Chrome 檢查畫面
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        final WebViewAssetLoader loader = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this)).build();
        web = new WebView(this);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setTextZoom(100);
        web.setWebViewClient(new WebViewClient() {
            @Override public void onPageFinished(WebView v, String url) { checkUpdate(); }
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest r) {
                return loader.shouldInterceptRequest(r.getUrl());
            }
        });
        tts = new TextToSpeech(this, st -> {});
        web.addJavascriptInterface(new Voice(), "AndroidVoice");
        web.setBackgroundColor(0xFF111111);
        setContentView(web);
        hideBars();
        if (b == null) web.loadUrl("https://appassets.androidplatform.net/assets/web/index.html");
        else web.restoreState(b);
    }
    private void hideBars() {
        web.setSystemUiVisibility(View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN
                | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE);
    }
    @Override public void onWindowFocusChanged(boolean f) { super.onWindowFocusChanged(f); if (f) hideBars(); }
    @Override protected void onSaveInstanceState(Bundle o) { super.onSaveInstanceState(o); web.saveState(o); }
    @Override protected void onPause() { super.onPause(); web.onPause(); }
    @Override protected void onResume() { super.onResume(); web.onResume(); checkUpdate(); }
    @Override protected void onDestroy() { if (tts != null) tts.shutdown(); super.onDestroy(); }
    @Override public void onBackPressed() { if (web.canGoBack()) web.goBack(); else super.onBackPressed(); }
}

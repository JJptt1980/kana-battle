// 音標對戰 APK：用 WebView 包網頁版，網頁、圖、聲音全部打包進 App，離線也能玩。
// 編譯前先跑 ../tools/build-apk.sh，它會把網頁檔複製到 src/main/assets/web/（不進 git）。
plugins { id("com.android.application") }
android {
    namespace = "com.jjptt.kanabattle"
    compileSdk = 37
    defaultConfig {
        applicationId = "com.jjptt.kanabattle"; minSdk = 26; targetSdk = 37
        versionCode = ((System.currentTimeMillis() / 60000) - 29433600).toInt()
        versionName = (rootProject.file("../ver.txt").takeIf { it.exists() }?.readText()?.trim() ?: "0")
    }
    buildTypes { release { isMinifyEnabled = false; signingConfig = signingConfigs.getByName("debug") } }
    compileOptions { sourceCompatibility = JavaVersion.VERSION_17; targetCompatibility = JavaVersion.VERSION_17 }
    androidResources { noCompress += listOf("mp3", "img", "png", "woff2") }
}
dependencies { implementation("androidx.webkit:webkit:1.15.0"); implementation("androidx.core:core:1.19.1") }

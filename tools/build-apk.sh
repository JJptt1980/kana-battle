#!/bin/bash
# 把網頁版（含本機的圖和聲音）複製進 APK 再編譯。
# PUBLIC=1 bash tools/build-apk.sh → 公開正式版：只從 GitHub 查新版；不加就是自家版，再加上 tools/update-home.txt 的網址。
set -e
cd "$(dirname "$0")/.."
python3 tools/make-assets.py
W=android/app/src/main/assets/web
rm -rf "$W" && mkdir -p "$W"
cp index.html rules.js game.js sw.js manifest.json ver.txt assets.json "$W/"
cp -R fonts icons "$W/"
mkdir -p "$W/img" "$W/snd"
cp img/*.png img/*.img "$W/img/"
cp snd/*.mp3 "$W/snd/"
# 查新版的網址清單，和允許用 http 的主機（只限清單裡的 http 網址）
echo "https://jjptt1980.github.io/kana-battle/ver.txt https://github.com/JJptt1980/kana-battle/releases/latest/download/kana-battle.apk" > "$W/update.txt"
if [ -z "$PUBLIC" ] && [ -f tools/update-home.txt ]; then grep -v '^#' tools/update-home.txt >> "$W/update.txt"; fi
X=android/app/src/main/res/xml/net.xml
{ echo '<?xml version="1.0" encoding="utf-8"?>'; echo '<network-security-config>'
  H=$(grep -o 'http://[^/:]*' "$W/update.txt" | sed 's#http://##' | sort -u)
  if [ -n "$H" ]; then echo '  <domain-config cleartextTrafficPermitted="true">'; for h in $H; do echo "    <domain includeSubdomains=\"false\">$h</domain>"; done; echo '  </domain-config>'; fi
  echo '</network-security-config>'; } > "$X"
cd android && ./gradlew -q assembleRelease
V=$(cat ../ver.txt)
T=${PUBLIC:+-public}
cp app/build/outputs/apk/release/app-release.apk "../kana-battle-v$V$T.apk"
# 給已裝的 APK 自己更新用（Mac 伺服器上固定檔名）
cp app/build/outputs/apk/release/app-release.apk ../kana-battle.apk
echo "../kana-battle-v$V$T.apk"

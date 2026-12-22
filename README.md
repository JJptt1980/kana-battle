# 音標對戰

把背音標變成打架：一支手機放中間，2～4 個人圍著玩，看到字、選對念法就出招，把對手的血扣光就贏。

- 題目：平假名、片假名、日文混合、韓文、英文 KK 音標，每個人各選各的
- 人不夠，找電腦補位；第一次打開後，沒網路也能玩
- 免費、不用註冊

## 怎麼玩

- **網頁版**：手機打開 https://jjptt1980.github.io/kana-battle/ ，可以加到主畫面
- **安卓 App**：到 [Releases](https://github.com/JJptt1980/kana-battle/releases/latest) 下載 `kana-battle.apk` 安裝；有新版時 App 會提示，按一下就更新

網頁版不包含角色圖和配音；安卓 App 則有。角色圖和配音的版權屬於原作者，這裡只做個人學習用途。

## 自己改

```bash
python3 -m http.server 8765
```

```bash
node --test tests/
```

```bash
PUBLIC=1 bash tools/build-apk.sh
```

字型 JJSans（SIL OFL 1.1，見 fonts/OFL.txt）。

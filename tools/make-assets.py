#!/usr/bin/env python3
"""列出遊戲要用的圖和聲音（img/、snd/ 只放本機不進 git），寫成 assets.json。
PWA 的 service worker 照這份清單先存進手機；APK 打包也照這份複製。"""
import json, os, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
core = ['./', 'index.html', 'rules.js', 'game.js', 'manifest.json', 'ver.txt',
        'fonts/jj-sans-400.woff2', 'fonts/jj-sans-700.woff2',
        'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-180.png']
media = []
for d, exts in (('img', ('.png', '.img')), ('snd', ('.mp3',))):
    p = os.path.join(root, d)
    if os.path.isdir(p):
        media += sorted(d + '/' + f for f in os.listdir(p) if f.endswith(exts))
json.dump({'core': core, 'media': media}, open(os.path.join(root, 'assets.json'), 'w'), ensure_ascii=False, indent=0)
print(len(core), 'core,', len(media), 'media')

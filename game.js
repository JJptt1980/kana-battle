// 音標對戰：同一支手機 2～4 人拼刀。每人各自一題（語言可不同），答對就打自己鎖定的對手，打倒再換
const CHARS = {
  giorno: { n: '喬魯諾', ab: '生命賦予' },
  bucci: { n: '布加拉提', ab: '看穿' },
  mista: { n: '米斯達', ab: '子彈轉向' },
  diavolo: { n: '迪亞波羅', ab: '墓碑銘' },
  fugo: { n: '福葛', ab: '紫煙病毒' },
  narancia: { n: '納蘭迦', ab: '二氧化碳雷達' },
  abba: { n: '阿帕基', ab: '憂鬱藍調重播' },
  trish: { n: '特莉休', ab: '軟化' },
  risotto: { n: '里蘇特', ab: '金屬製品' },
  prosciutto: { n: '普羅修特', ab: '壯烈成仁' },
};
const VOICE_L = {
  ko: {
    giorno: { stand: '골드 익스피리언스', rush: '무다무다무다무다!', ult: '골드 익스피리언스 레퀴엠!' },
    bucci: { stand: '스티키 핑거즈', rush: '아리아리아리아리, 아리베데르치!', ult: '각오는 되었나? 나는 되어 있다' },
    mista: { stand: '섹스 피스톨즈', rush: '패스! 패스! 패스!', ult: '섹스 피스톨즈, 전원 발사!' },
    diavolo: { stand: '킹 크림슨', rush: '소용없다!', ult: '킹 크림슨! 시간은 날아간다!' },
    fugo: { stand: '퍼플 헤이즈', rush: '우바샤아아!', ult: '퍼플 헤이즈!' },
    narancia: { stand: '에어로스미스', rush: '볼라볼라볼라볼라!', ult: '볼라레 비아!' },
    abba: { stand: '무디 블루스', rush: '리플레이다!', ult: '무디 블루스, 리플레이!' },
    trish: { stand: '스파이스 걸', rush: '워너비이이!', ult: '스파이스 걸!' },
    risotto: { stand: '메탈리카', rush: '메탈리카!', ult: '메탈리카! 피 속의 철분을 조종한다' },
    prosciutto: { stand: '더 그레이트풀 데드', rush: '죽여주마!', ult: '죽이겠다고 마음속으로 생각했을 때는 이미 끝나 있다!' },
  },
  en: {
    giorno: { stand: 'Gold Experience', rush: 'Muda muda muda muda!', ult: 'Gold Experience Requiem!' },
    bucci: { stand: 'Sticky Fingers', rush: 'Ari ari ari ari, arrivederci!', ult: 'Are you prepared? Because I am.' },
    mista: { stand: 'Sex Pistols', rush: 'Pass! Pass! Pass!', ult: 'Sex Pistols, open fire!' },
    diavolo: { stand: 'King Crimson', rush: 'Useless!', ult: 'King Crimson! Time has been erased!' },
    fugo: { stand: 'Purple Haze', rush: 'Ubasha!', ult: 'Purple Haze!' },
    narancia: { stand: 'Aerosmith', rush: 'Vola vola vola vola!', ult: 'Volare via!' },
    abba: { stand: 'Moody Blues', rush: 'Replay!', ult: 'Moody Blues, replay!' },
    trish: { stand: 'Spice Girl', rush: 'Wannabe!', ult: 'Spice Girl!' },
    risotto: { stand: 'Metallica', rush: 'Metallica!', ult: 'Metallica! I control the iron in your blood!' },
    prosciutto: { stand: 'The Grateful Dead', rush: 'I will kill you!', ult: 'When I think the word kill, it is already done!' },
  },
};
const LANG = { ko: 'ko-KR', en: 'en-US' };
const VOICE = {
  giorno: { stand: 'ゴールド・エクスペリエンス', rush: '無駄無駄無駄無駄ァ！', ult: 'ゴールド・エクスペリエンス・レクイエム！', standZh: '黃金體驗', ultZh: '黃金體驗・鎮魂曲', rushZh: '無駄無駄無駄！' },
  bucci: { stand: 'スティッキィ・フィンガーズ', rush: 'アリアリアリアリ、アリーヴェデルチ！', ult: '覚悟はいいか？オレはできてる', standZh: '鋼鏈手指', ultZh: 'Arrivederci！', rushZh: '阿里阿里阿里！' },
  mista: { stand: 'セックス・ピストルズ', rush: 'パス！パス！パス！', ult: '暗殺ならまかせな', standZh: '性感手槍', ultZh: '性感手槍 No.1～6', rushZh: '傳球！傳球！' },
  diavolo: { stand: 'キング・クリムゾン', rush: '無駄だ！', ult: 'キング・クリムゾン！時間は消し飛ぶ！', standZh: '緋紅之王', ultZh: '時間被刪除了！', rushZh: '沒用的！' },
  fugo: { stand: 'パープル・ヘイズ', rush: 'ウバシャアアーーッ！', ult: 'パープル・ヘイズ！', standZh: '紫煙', ultZh: '紫煙病毒！', rushZh: '烏巴夏！' },
  narancia: { stand: 'エアロスミス', rush: 'ボラボラボラボラ！', ult: 'ボラーレ・ヴィーア！', standZh: '空氣蒸發', ultZh: 'Volare Via！', rushZh: '波拉波拉波拉！' },
  abba: { stand: 'ムーディー・ブルース', rush: 'リプレイだ！', ult: 'ムーディー・ブルース、リプレイ！', standZh: '憂鬱藍調', ultZh: '重播！', rushZh: '重播！' },
  trish: { stand: 'スパイス・ガール', rush: 'WAAAAANNABEEEEE！', ult: 'スパイス・ガール！', standZh: '辣妹', ultZh: '辣妹！', rushZh: 'WANNABE！' },
  risotto: { stand: 'メタリカ', rush: 'メタリカ！', ult: 'メタリカ！血の中の鉄分を操る', standZh: '金屬製品', ultZh: '金屬製品！', rushZh: '金屬製品！' },
  prosciutto: { stand: 'ザ・グレイトフル・デッド', rush: 'ブッ殺す！', ult: 'ブッ殺すと心の中で思ったならッ！', standZh: '壯烈成仁', ultZh: '在心裡想著要殺時，就已經殺完了！', rushZh: '殺！' },
};
const MAXHP = 150, ULT_EN = 4, SECS = 60;
// 座位＝玩家編號：0＝1P 下左、1＝2P 上左、2＝3P 下右、3＝4P 上右（上排是玩家時轉 180 度）
const SEATS = ['1P（下左）', '2P（上左）', '3P（下右）', '4P（上右）'];
const PCOLOR = ['#e33', '#38f', '#2b5', '#fc0']; // 1P 紅、2P 藍、3P 綠、4P 黃
const PTEXT = ['#fff', '#fff', '#fff', '#000']; // 黃底配黑字
const cfg = { seats: [
  { who: 'me', c: 'giorno', set: 'hira' }, { who: 'bot', c: 'diavolo', set: 'hira' },
  { who: 'off', c: 'bucci', set: 'hira' }, { who: 'off', c: 'mista', set: 'hira' }] };
// 「再一場」「換人」會記住上一場的設定
try { const saved = JSON.parse(sessionStorage.getItem('kbCfg') || 'null'); if (saved && saved.seats) cfg.seats = saved.seats; } catch (e) {}
const SETNAMES = [['hira', '平假名'], ['kata', '片假名'], ['mix', '日文混合'], ['ko', '韓文'], ['en', 'KK 音標']];
const SETLABEL = Object.fromEntries(SETNAMES);
const SETS = { hira: KANA, kata: KATA, mix: KANA.concat(KATA), ko: HANGUL, en: KK };
const rnd = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const $ = id => document.getElementById(id);
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const buzz = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };

// ---------- 開戰前設定：沒參加的座位只有「＋ 加入」，參加的才展開；角色、題目從底部選單挑 ----------
function closePop() { document.querySelectorAll('.dim,.sheet,.card-pop.help').forEach(e => e.remove()); }
function popup(el) { closePop(); const d = document.createElement('div'); d.className = 'dim'; d.onclick = closePop; document.body.append(d, el); }
function sheet(title, items, cur, color, onPick, wrap) {
  const sh = document.createElement('div'); sh.className = 'sheet';
  sh.innerHTML = '<h2>' + title + '</h2><div class="list' + (wrap ? ' wrap' : '') + '"></div>';
  items.forEach(([v, label]) => {
    const b = document.createElement('button'); b.textContent = label;
    if (v === cur) { b.style.background = color; b.style.color = '#fff'; }
    b.onclick = () => { onPick(v); closePop(); buildSetup(); buzz(10); };
    sh.querySelector('.list').appendChild(b);
  });
  popup(sh);
}
function buildSetup() {
  const box = $('seats'); box.innerHTML = '';
  [1, 3, 0, 2].forEach(i => {
    const s = cfg.seats[i], col = PCOLOR[i], txt = PTEXT[i];
    if (s.who === 'off') {
      const j = document.createElement('button'); j.className = 'join'; j.style.borderColor = col; j.style.color = col;
      j.innerHTML = '＋ 加入<small>' + SEATS[i] + '・空位，點此加入</small>';
      j.onclick = () => { s.who = 'me'; buzz(10); buildSetup(); };
      return box.appendChild(j);
    }
    const card = document.createElement('div'); card.className = 'seat'; card.style.borderColor = col;
    card.innerHTML = '<div class="hd"><b style="color:' + col + '">' + (i + 1) + 'P <small>' + ['下左', '上左', '下右', '上右'][i] + '</small></b><button class="x" aria-label="不參加">✕</button></div>'
      + '<div class="seg"><button data-w="me">玩家</button><button data-w="bot">電腦</button></div>'
      + '<button class="pick" data-k="c"><span>' + CHARS[s.c].n + '</span><small>角色 ›</small></button>'
      + '<button class="pick" data-k="set"><span>' + SETLABEL[s.set] + '</span><small>題目 ›</small></button>';
    card.querySelectorAll('.seg button').forEach(b => {
      if (b.dataset.w === s.who) { b.style.background = col; b.style.color = txt; }
      b.onclick = () => { s.who = b.dataset.w; buzz(10); buildSetup(); };
    });
    card.querySelector('.x').onclick = () => { s.who = 'off'; buildSetup(); };
    card.querySelector('[data-k=c]').onclick = () => sheet(SEATS[i] + ' 選角色', Object.entries(CHARS).map(([k, v]) => [k, v.n]), s.c, col, v => s.c = v);
    card.querySelector('[data-k=set]').onclick = () => sheet(SEATS[i] + ' 選題目', SETNAMES, s.set, col, v => s.set = v, true);
    box.appendChild(card);
  });
  const n = cfg.seats.filter(s => s.who !== 'off').length;
  $('go').disabled = n < 2; $('go').innerHTML = n < 2 ? '至少要 2 人' : '開戰！<b class="num">（' + n + ' 人）</b>';
}
$('help').onclick = () => {
  const c = document.createElement('div'); c.className = 'card-pop help';
  c.innerHTML = '<b>怎麼玩</b><br>① 每個座位按「＋ 加入」，選玩家或電腦，2～4 人<br>② 看自己格子的大字，按對的念法<br>③ 答對就打一個對手，打倒再換下一個；答錯自己停 1 秒<br>④ 最後活著，或 60 秒後血最多的贏<br><small style="color:#8e8e93">點旁邊關掉</small>';
  c.onclick = closePop; popup(c);
};
buildSetup();

// ---------- 對戰 ----------
let P = [], over = false, started = false, paused = false, timeLeft = SECS, elapsed = 0;
const stats = { t0: 0 };
const alive = () => P.filter(p => p.hp > 0);
// 鎖定一個對手打到死為止，死了再隨機換一個：火力集中打得死人，也不會有人永遠沒被打
function target(p) {
  const os = alive().filter(o => o !== p); if (!os.length) return null;
  if (!p.tgt || p.tgt.hp <= 0 || !os.includes(p.tgt)) p.tgt = rnd(os);
  return p.tgt;
}
function newQ(p) {
  const pool = SETS[p.set]; let q; do { q = rnd(pool); } while (p.q && q.r === p.q.r);
  const opts = [q.r]; while (opts.length < 4) { const d = rnd(pool).r; if (!opts.includes(d)) opts.push(d); }
  p.q = q; p.opts = shuffle(opts); p.t0 = Date.now();
}
function gcd(a, b) { return b ? gcd(b, a % b) : a; }
function start() {
  sessionStorage.setItem('kbCfg', JSON.stringify(cfg));
  $('setup').style.display = 'none';
  const g = $('game'); g.style.display = 'grid';
  const act = cfg.seats.map((s, i) => Object.assign({}, s, { seat: i })).filter(s => s.who !== 'off');
  const top = act.filter(s => s.seat % 2 === 1), bot = act.filter(s => s.seat % 2 === 0);
  const cols = top.length && bot.length ? top.length * bot.length / gcd(top.length, bot.length) : Math.max(top.length, bot.length);
  g.style.gridTemplateColumns = 'repeat(' + cols + ',1fr)';
  g.style.gridTemplateRows = (top.length ? '1fr ' : '') + '44px' + (bot.length ? ' 1fr' : '');
  g.innerHTML = '';
  const mk = (s, row, col, span) => {
    const el = document.createElement('div'); el.className = 'pane' + (s.seat % 2 && s.who === 'me' ? ' top' : '');
    el.style.gridRow = row; el.style.gridColumn = col + ' / span ' + span;
    el.style.borderColor = PCOLOR[s.seat]; el.style.background = ['#4a1414', '#14284a', '#144a20', '#4a4214'][s.seat];
    const body = document.createElement('div'); body.className = 'body'; el.appendChild(body); g.appendChild(el);
    return { seat: s.seat, who: s.who, c: s.c, set: s.set, hp: MAXHP, en: 0, streak: 0, best: 0, stunUntil: 0, frozeUntil: 0, hintUntil: 0, abUsed: false, buff: 1, shield: false, el, body };
  };
  top.forEach((s, k) => P.push(mk(s, 1, k * (cols / top.length) + 1, cols / top.length)));
  const mid = document.createElement('div'); mid.id = 'mid'; mid.style.gridRow = top.length ? 2 : 1; mid.style.gridColumn = '1 / span ' + cols; g.appendChild(mid);
  bot.forEach((s, k) => P.push(mk(s, top.length ? 3 : 2, k * (cols / bot.length) + 1, cols / bot.length)));
  P.forEach(p => { newQ(p); render(p); });
  countdown(() => { started = true; stats.t0 = Date.now(); P.forEach(p => { p.t0 = Date.now(); if (p.who === 'bot') botTurn(p); }); run(); });
}
$('go').onclick = () => { if (!$('go').disabled) start(); };

// 只換 .body 的內容，疊在格子上的動畫（打勾、大絕圖、能力提示）不會被洗掉
function render(p) {
  const C = CHARS[p.c], dead = p.hp <= 0, lk = Date.now() < lockUntil, hint = Date.now() < p.hintUntil, bot = p.who === 'bot';
  p.el.classList.toggle('dead', dead);
  const k = p.q.k, long = k.length > 3;
  const card = dead ? '<div class="card think">出局</div>'
    : bot ? '<div class="card think">電腦思考中…</div>'
    : '<div class="card' + (long ? ' long' : '') + '"><span class="set">' + SETLABEL[p.set] + '</span>' + (lk ? '…' : esc(k)) + '</div>';
  const btns = bot || dead ? '<div class="skel"></div><div class="skel"></div><div class="skel"></div><div class="skel"></div>'
    : p.opts.map(r => '<button class="btn' + (r.length > 4 ? ' sm' : '') + '" style="' + (hint && r === p.q.r ? 'background:#248a3d' : '') + '">' + (lk ? '' : esc(r)) + '</button>').join('');
  p.body.innerHTML = '<div class="bar"><div class="r1"><span class="pn" style="background:' + PCOLOR[p.seat] + ';color:' + PTEXT[p.seat] + '">' + (p.seat + 1) + 'P</span><b>' + C.n + '</b>' + (bot ? '<span class="tag">電腦</span>' : '') + '</div>'
    + '<div class="r2"><div class="hp"><i style="width:' + (p.hp / MAXHP * 100) + '%"></i></div><span class="num">' + p.hp + '</span>' + (p.shield ? '<span class="cap">盾</span>' : '') + '</div></div>'
    + '<div class="cards">' + card + '</div>'
    + '<div class="btns">' + btns + '</div>'
    + '<div class="sk"><span>大絕</span><span class="pips">' + '<i class="on"></i>'.repeat(p.en) + '<i></i>'.repeat(Math.max(0, ULT_EN - p.en)) + '</span><span>連對 <b class="num">' + p.streak + '</b></span></div>';
  if (p.who === 'me' && !dead) p.body.querySelectorAll('.btn').forEach((b, k) => b.onpointerdown = () => answer(p, p.opts[k], b));
}
const renderAll = () => P.forEach(render);

let tick = null, lastTick = 0;
function run() {
  lastTick = Date.now();
  tick = setInterval(() => {
    if (over) return clearInterval(tick);
    const now = Date.now(); if (!paused) elapsed += now - lastTick; lastTick = now;
    timeLeft = SECS - Math.floor(elapsed / 1000);
    const tm = $('tm'); if (tm) tm.textContent = Math.max(0, timeLeft);
    P.forEach(p => { p.el.classList.toggle('stun', now < p.stunUntil); p.el.classList.toggle('froz', now < p.frozeUntil); });
    $('game').classList.toggle('locked', now < lockUntil);
    if (timeLeft <= 0) { clearInterval(tick); end(); }
  }, 200);
}
function countdown(done) {
  const m = $('mid'); let n = 3;
  const t = setInterval(() => {
    if (n > 0) { m.innerHTML = '<span class="num" style="font-size:28px">' + n + '</span>'; beep(440, .1); n--; }
    else {
      clearInterval(t);
      m.innerHTML = '<span><span id="tm" class="num">' + SECS + '</span> 秒</span><button class="pause" aria-label="暫停">Ⅱ</button>';
      m.querySelector('.pause').onclick = pause;
      beep(880, .2); done();
    }
  }, 800);
}
// 暫停：時間和電腦都停下來，可以繼續、重來或回選人頁
function pause() { if (over) return; paused = true; hush(); $('pausebox').style.display = 'flex'; }
$('resume').onclick = () => { paused = false; $('pausebox').style.display = 'none'; };
$('again').onclick = () => { sessionStorage.setItem('kbAuto', '1'); location.reload(); };
$('back').onclick = () => location.reload();

let lockUntil = 0; // 大招動畫播放中，大家都先停
const me = { times: [], right: 0, total: 0 }; // 記玩家速度，電腦照這個調
function answer(p, r, btn) {
  if (over || !started || paused || p.hp <= 0 || Date.now() < lockUntil || Date.now() < p.stunUntil || Date.now() < p.frozeUntil) return;
  if (p.who === 'me') me.total++;
  if (r !== p.q.r) { // 答錯：只有自己停 1 秒
    p.stunUntil = Date.now() + 1000; p.streak = 0; beep(90, .3); render(p);
    p.el.classList.remove('shake'); void p.el.offsetWidth; p.el.classList.add('shake');
    p.el.classList.add('stun'); setTimeout(() => p.el.classList.remove('stun'), 1000);
    if (p.who === 'me') buzz([60, 40, 60]);
    return;
  }
  if (p.who === 'me') {
    me.right++; me.times.push(Date.now() - p.t0); if (me.times.length > 6) me.times.shift();
    const ok = document.createElement('div'); ok.className = 'ok-mark'; ok.textContent = '✓';
    const cd = p.body.querySelector('.cards'); if (cd) { ok.style.top = cd.offsetTop + 'px'; ok.style.height = cd.offsetHeight + 'px'; ok.style.bottom = 'auto'; }
    p.el.appendChild(ok); setTimeout(() => ok.remove(), 400); buzz(20);
  }
  const o = target(p); if (!o) return;
  p.streak++; p.best = Math.max(p.best, p.streak); p.en = Math.min(ULT_EN, p.en + 1); // 被打不集氣
  const ult = p.en >= ULT_EN, rush = !ult && p.streak % 2 === 0;
  const dmg = calcDamage({ ult, rush, buff: p.buff }); p.buff = 1;
  const V = VOICE[p.c];
  if (ult) {
    p.en = 0; clip(p.c, V.ult, 'ult', p.set);
    if (p.c === 'diavolo') o.frozeUntil = Date.now() + 1000;
    if (p.c === 'giorno' || p.c === 'trish') p.shield = true;
    if ((p.c === 'fugo' || p.c === 'risotto' || p.c === 'prosciutto') && o.hp > 0) o.stunUntil = Date.now() + 1500;
  } else if (rush) clip(p.c, V.rush, 'rush', p.set);
  else { const L = VOICE_L[p.set]; if (L && L[p.c]) say(L[p.c].stand, LANG[p.set]); else say(V.stand.split('・')[0]); }
  if (o.shield) o.shield = false;
  else {
    o.hp = Math.max(0, o.hp - dmg);
    o.el.classList.remove('hit'); void o.el.offsetWidth; o.el.classList.add('hit');
    beep(rush || ult ? 120 : 220, .25, 'sawtooth'); buzz(rush ? [80, 40, 80, 40, 80] : 80);
  }
  const big = ult || rush;
  if (big) { hitPic(p, o, ult ? V.ultZh : V.standZh + '・ラッシュ', ult ? 'ult' : 'atk'); lockUntil = Date.now() + 3000; renderAll(); setTimeout(renderAll, 3050); }
  if (o.hp > 0 && o.hp <= MAXHP / 2 && !o.abUsed) autoAbility(o);
  newQ(p); renderAll();
  if (o.hp <= 0) fx(o, '出局！', 'lose');
  if (alive().length <= 1) return setTimeout(end, big ? 3000 : 600);
}
// 能力：血第一次掉到一半以下自動發動，跳 2 秒膠囊提示
function autoAbility(p) {
  p.abUsed = true; const o = target(p);
  if (p.c === 'giorno') p.hp = Math.min(MAXHP, p.hp + 20);
  if (p.c === 'bucci' && o) o.stunUntil = Date.now() + 1000;
  if (p.c === 'mista' || p.c === 'narancia' || p.c === 'risotto') p.buff = 2;
  if (p.c === 'trish' || p.c === 'prosciutto') p.hp = Math.min(MAXHP, p.hp + 20);
  if ((p.c === 'fugo') && o) o.stunUntil = Date.now() + 1500;
  if (p.c === 'diavolo' || p.c === 'abba') { p.hintUntil = Date.now() + 5000; setTimeout(() => render(p), 5100); }
  const c = document.createElement('div'); c.className = 'capsule'; c.textContent = '能力：' + CHARS[p.c].ab;
  p.el.appendChild(c); setTimeout(() => c.remove(), 2000);
}
// 電腦：照玩家平均速度慢一點出手，答對率打 8 折；暫停時等
function botTurn(b) {
  if (over || b.hp <= 0) return;
  const q = b.q;
  const avg = me.times.length ? me.times.reduce((a, c) => a + c, 0) / me.times.length : 2200;
  const acc = (me.total >= 3 ? me.right / me.total : 0.8) * 0.8;
  setTimeout(() => {
    if (over || b.hp <= 0) return;
    if (paused) return setTimeout(() => botTurn(b), 500);
    const wait = Math.max(lockUntil, b.stunUntil, b.frozeUntil) - Date.now();
    if (wait > 0) return setTimeout(() => botTurn(b), wait + 300);
    if (b.q === q) answer(b, Math.random() < acc ? q.r : b.opts.find(x => x !== q.r));
    botTurn(b);
  }, Math.max(900, avg * (1.05 + Math.random() * 0.5)));
}

// ---------- 畫面效果 ----------
function fx(p, t, cls) { const d = document.createElement('div'); d.className = 'fx ' + (cls || ''); d.textContent = t; p.el.appendChild(d); setTimeout(() => d.remove(), 900); }
const IMG = (c, k) => 'img/' + c + '-' + k + '.img';
// 大招：出手方秀出招圖、被打方秀挨打圖，不蓋血條；字卡在「・」後換行，底下細進度條數 3 秒
function hitPic(a, t, label, kind) {
  const lbl = esc(label);
  const show = (pane, pic, txt, cls) => {
    const d = document.createElement('div'); d.className = 'hitpic ' + cls;
    const bar = pane.body.querySelector('.bar'); d.style.top = bar ? (bar.offsetTop + bar.offsetHeight + 8) + 'px' : '0';
    d.innerHTML = '<img src="' + pic + '" onerror="this.remove()"><div class="cap2">' + txt + '</div><div class="prog"></div>';
    pane.el.appendChild(d); setTimeout(() => d.remove(), 3000);
  };
  show(a, IMG(a.c, kind), (a.seat + 1) + 'P 出招！<br>' + lbl, 'atk');
  show(t, IMG(t.c, 'hurt'), '被 ' + (a.seat + 1) + 'P ' + CHARS[a.c].n + ' 打！<br>' + lbl, 'hurt');
}
// 勝負：全螢幕、整片換成贏家的 P 色、朝向贏家坐的那邊；底部大按鈕「再一場」、次要「換人／改題目」
function end() {
  if (over) return; over = true; hush();
  const m = Math.max(...P.map(p => p.hp)), ws = P.filter(p => p.hp === m), w = ws.length === 1 ? ws[0] : null;
  const ov = $('over'), secs = Math.round((stats.t0 ? Math.min(elapsed, SECS * 1000) : 0) / 1000);
  const why = alive().length > 1 ? '時間到！血剩最多的贏（' + P.map(p => (p.seat + 1) + 'P ' + p.hp).join('、') + '）' : '把對手打到 0 血';
  const best = Math.max(...P.map(p => p.best));
  ov.style.transform = w && w.seat % 2 ? 'rotate(180deg)' : '';
  ov.style.background = w ? 'linear-gradient(rgba(0,0,0,.25),rgba(0,0,0,.5)),' + PCOLOR[w.seat] : '#1c1c1e';
  if (w && w.seat === 3) ov.style.background = PCOLOR[3];
  ov.style.color = w ? PTEXT[w.seat] : '#fff';
  const L = w && VOICE_L[w.set], line = w ? (L && L[w.c] ? L[w.c].ult : VOICE[w.c].ult) : '';
  const acts = '<div class="acts"><button class="main" style="color:' + (w ? PCOLOR[w.seat] === '#fc0' ? '#000' : PCOLOR[w.seat] : '#000') + '" id="again2">再一場</button><button class="sub" id="change">換人／改題目</button></div>';
  ov.innerHTML = (w
    ? '<div class="who">' + (w.seat + 1) + 'P<small>' + CHARS[w.c].n + ' 勝利！' + (w.who === 'bot' ? '（電腦）' : '') + '</small></div><img src="' + IMG(w.c, 'ult') + '" onerror="this.remove()">'
      + '<div class="quote">「' + esc(line) + '」</div>'
    : '<div class="who">平手！</div>')
    + '<div class="sum num">' + why + '<br>費時 ' + secs + ' 秒・最高連對 ' + best + ' 題</div>' + acts;
  ov.style.display = 'flex';
  $('again2').onclick = () => { sessionStorage.setItem('kbAuto', '1'); location.reload(); };
  $('change').onclick = () => location.reload();
  if (!w) return;
  // 贏家的 P 色從自己的格子慢慢擴到全螢幕，再浮現角色、念經典台詞
  const r = w.el.getBoundingClientRect(), kids = [...ov.children];
  kids.forEach(k => { k.style.opacity = 0; k.style.transition = 'opacity .8s'; });
  Object.assign(ov.style, { transition: 'none', inset: 'auto', left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px' });
  ov.offsetWidth;
  ov.style.transition = 'left 1.2s ease, top 1.2s ease, width 1.2s ease, height 1.2s ease';
  Object.assign(ov.style, { left: '0px', top: '0px', width: '100vw', height: '100dvh' });
  setTimeout(() => { kids.forEach(k => k.style.opacity = 1); clip(w.c, VOICE[w.c].ult, 'ult', w.set); }, 1300);
}
// 「再一場」重新載入後直接開戰
if (sessionStorage.getItem('kbAuto')) { sessionStorage.removeItem('kbAuto'); if (cfg.seats.filter(s => s.who !== 'off').length >= 2) start(); }

// ---------- 聲音 ----------
let AC, curClip = null;
function beep(f, d, type) { try { AC = AC || new AudioContext(); const o = AC.createOscillator(), g = AC.createGain(); o.type = type || 'square'; o.frequency.value = f; g.gain.value = .15; g.gain.exponentialRampToValueAtTime(.001, AC.currentTime + d); o.connect(g).connect(AC.destination); o.start(); o.stop(AC.currentTime + d); } catch (e) {} }
function say(text, lang) { if (window.AndroidVoice) return AndroidVoice.say(text, lang || 'ja-JP'); try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = lang || 'ja-JP'; u.rate = 1.25; u.pitch = 1.1; speechSynthesis.speak(u); } catch (e) {} }
function hush() { try { if (window.AndroidVoice) AndroidVoice.stop(); else speechSynthesis.cancel(); } catch (e) {} }
function clip(c, fallback, kind, set) { const L = VOICE_L[set]; if (L && L[c]) { if (curClip) curClip.pause(); hush(); const a = new Audio('snd/' + c + '-' + kind + '-' + set + '.mp3'); curClip = a; a.play().catch(() => say(L[c][kind], LANG[set])); setTimeout(() => a.pause(), 3500); return; } try { hush(); if (curClip) curClip.pause(); const a = new Audio('snd/' + c + '-' + kind + '.mp3'); curClip = a; a.play().catch(() => say(fallback)); setTimeout(() => a.pause(), 3000); } catch (e) { say(fallback); } }

// ---------- 自動更新：有新版、而且不在對戰中就重新載入 ----------
let myVer = null;
setInterval(() => {
  fetch('ver.txt', { cache: 'no-store' }).then(r => r.text()).then(v => { v = v.trim(); if (myVer === null) myVer = v; else if (v !== myVer && (!started || over)) location.reload(); }).catch(() => {});
}, 5000);

// ---------- APK 自己更新：Android 外框查到 Mac 上有新版時呼叫（只在選人頁顯示，不打斷對戰） ----------
window.kbUpdate = v => {
  if (started && !over) return;
  let b = $('upd');
  if (!b) { b = document.createElement('button'); b.id = 'upd'; $('setup').insertBefore(b, $('seats')); }
  b.textContent = '有新版（第 ' + v + ' 版），按這裡更新'; b.disabled = false;
  b.onclick = () => { b.disabled = true; window.AndroidVoice && AndroidVoice.update(); };
};
window.kbUpdateMsg = t => { const b = $('upd'); if (b) b.textContent = t; };

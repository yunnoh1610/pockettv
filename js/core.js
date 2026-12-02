/* 포켓티비 — 상태, 저장, 공통 도우미 */
(function () {
  var KEY = 'pockettv.v1';
  var DAY = 86400000;

  /* 시계: 테스트용 오프셋(?debug=1 에서 조절) */
  PT.clockOffset = Number(localStorage.getItem(KEY + '.offset') || 0);
  PT.now = function () { return Date.now() + PT.clockOffset; };
  PT.setOffset = function (ms) { PT.clockOffset = ms; localStorage.setItem(KEY + '.offset', String(ms)); };
  PT.DAY = DAY;

  PT.p2 = function (n) { return (n < 10 ? '0' : '') + n; };
  PT.clamp = function (v, lo, hi) { return Math.max(lo == null ? 0 : lo, Math.min(hi == null ? 100 : hi, v)); };
  PT.fmt = function (s) { s = Math.max(0, Math.floor(s)); return Math.floor(s / 3600) + ':' + PT.p2(Math.floor(s / 60) % 60) + ':' + PT.p2(s % 60); };
  PT.fmtMS = function (s) { s = Math.max(0, Math.ceil(s)); return PT.p2(Math.floor(s / 60)) + ':' + PT.p2(s % 60); };
  PT.dateKey = function (t) { var d = new Date(t); return d.getFullYear() + '-' + PT.p2(d.getMonth() + 1) + '-' + PT.p2(d.getDate()); };
  PT.monthKey = function (t) { var d = new Date(t); return d.getFullYear() + '-' + PT.p2(d.getMonth() + 1); };
  PT.mdKey = function (t) { var d = new Date(t); return PT.p2(d.getMonth() + 1) + '-' + PT.p2(d.getDate()); };
  PT.hm = function (t) { var d = new Date(t); return d.getHours() * 60 + d.getMinutes(); };
  PT.parseHM = function (s) { if (!s) return null; var a = s.split(':'); return (+a[0]) * 60 + (+a[1]); };
  PT.pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  PT.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  /* 받침 유무에 따른 조사 */
  PT.josa = function (w, a, b) { var c = String(w).charCodeAt(String(w).length - 1); return c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28 ? a : b; };
  PT.uid = function () { return Math.random().toString(36).slice(2, 9); };

  function fresh() {
    var t = PT.now();
    return {
      v: 1, created: t, lastSeen: t, lastDay: '',
      coins: 120, stats: { full: 70, happy: 78, energy: 82 },
      intimacy: 0, petTotal: 0, careToday: { d: '', n: 0 },
      counts: {}, actCounts: {}, tapeDone: {}, monthly: {},
      owned: ['01', '02', '03', '04', '10'], custom: [], routines: [
        { id: 'r1', name: '퇴근 후 나만의 루틴', steps: [{ tape: '06', min: 20 }, { tape: '07', min: 60 }, { tape: '08', min: 30 }, { tape: '04', min: null }] }
      ],
      schedule: { enabled: true, policy: 'next', entries: PT.DEFAULT_SCHEDULE.map(function (e) { return Object.assign({ id: PT.uid(), on: true }, e); }) },
      life: { weekday: { wake: '07:00', work: '09:00', off: '18:00', sleep: '23:00' }, weekend: { wake: '09:30', work: null, off: null, sleep: '00:30' } },
      opts: { dots: true, intro: true, bc: true, radio: true, auto: true, beep: false, sound: false, notify: false, weather: false, bday: '' },
      vcr: { tape: '01', mode: 'play', source: 'auto', acc: 0, since: t, repeat: false, routine: null, scene: 0, resume: null, phase: 'focus', cyc: 0 },
      lastAutoKey: '', manualSince: 0,
      life2: { act: 'window', since: t, prev: [], focusRun: 0 },
      memories: [], letters: [], inventory: {}, furniture: [], outfits: ['none'], outfit: 'none', frame: 'pink', frames: ['pink'],
      recipes: [], milestones: {}, flags: {}, weather: null, sale: null,
      invite: null,
      character: null, bugs: [], lastBugAt: t, sick: false, sickSince: 0, lightsOff: false
    };
  }

  PT.load = function () {
    var raw = null;
    try { raw = JSON.parse(localStorage.getItem(KEY)); } catch (e) { raw = null; }
    var base = fresh();
    PT.isNew = !raw;
    PT.S = raw ? Object.assign(base, raw) : base;
    PT.S.opts = Object.assign(fresh().opts, PT.S.opts || {});
    return PT.S;
  };
  PT.save = function () {
    if (PT.resetting) return;
    PT.S.lastSeen = PT.now();
    try { localStorage.setItem(KEY, JSON.stringify(PT.S)); } catch (e) { /* 저장 공간 부족 */ }
  };
  PT.reset = function () { PT.resetting = true; localStorage.removeItem(KEY); localStorage.removeItem(KEY + '.offset'); location.reload(); };

  /* ── 함께한 날 · 성장 단계 · 친밀도 ── */
  PT.daysTogether = function () {
    var a = new Date(PT.S.created); a.setHours(0, 0, 0, 0);
    var b = new Date(PT.now()); b.setHours(0, 0, 0, 0);
    return Math.round((b - a) / DAY) + 1;
  };
  PT.stageIdx = function () {
    var d = PT.daysTogether(), i = 0;
    PT.STAGES.forEach(function (s, k) { if (d >= s.d) i = k; });
    return i;
  };
  PT.intimacyLv = function () {
    var p = PT.S.intimacy, lv = 1;
    PT.INTIMACY.forEach(function (th, k) { if (p >= th) lv = k + 1; });
    return lv;
  };
  PT.addIntimacy = function (n) {
    var before = PT.intimacyLv();
    PT.S.intimacy += n;
    if (PT.intimacyLv() > before) { PT.toast('친밀도 Lv.' + PT.intimacyLv() + ' 달성'); PT.checkUnlocks(); }
  };

  /* 성격: 가장 많이 한 활동 */
  PT.traitShares = function () {
    var c = PT.S.counts, tot = 0, k;
    for (k in PT.TRAITS) tot += c[k] || 0;
    var out = {};
    for (k in PT.TRAITS) out[k] = tot ? (c[k] || 0) / tot : 0;
    return out;
  };
  PT.topTraits = function (n) {
    var sh = PT.traitShares();
    return Object.keys(sh).filter(function (k) { return (PT.S.counts[k] || 0) >= 3; })
      .sort(function (a, b) { return sh[b] - sh[a]; }).slice(0, n || 2);
  };
  PT.bump = function (trait, n) {
    if (!trait) return;
    PT.S.counts[trait] = (PT.S.counts[trait] || 0) + (n || 1);
    var m = PT.month();
    m.traits[trait] = (m.traits[trait] || 0) + (n || 1);
  };
  PT.month = function () {
    var k = PT.monthKey(PT.now());
    if (!PT.S.monthly[k]) PT.S.monthly[k] = { traits: {}, tapes: {}, coins: 0, cares: 0, acts: {} };
    return PT.S.monthly[k];
  };

  /* ── 코인 ── */
  PT.earn = function (n, why) {
    if (!n) return;
    PT.S.coins += n;
    PT.month().coins += n;
    PT.toast((why ? why + ' ' : '') + '+' + n + ' 코인');
    PT.beep(880);
  };
  PT.spend = function (n) {
    if (PT.S.coins < n) { PT.toast('코인이 부족해요 (' + PT.S.coins + '/' + n + ')'); return false; }
    PT.S.coins -= n; return true;
  };

  /* ── 추억 ── */
  PT.addMemory = function (o) {
    var t = PT.now();
    var cur = PT.sceneNow ? PT.sceneNow() : { room: 'home', act: 'window' };
    var m = Object.assign({ id: PT.uid(), t: t, title: '오늘의 장면', how: '직접 녹화', auto: false, memo: '', fav: false,
      room: cur.room, act: cur.act, outfit: PT.S.outfit, tape: PT.S.vcr.tape, char: PT.charId(), state: PT.charState() }, o);
    m.no = PT.S.memories.length + 1;
    PT.S.memories.unshift(m);
    PT.earn(10, '새 추억');
    if (o && o.auto) PT.toast('자동 녹화: ' + m.title);
    PT.notify('추억 녹화', m.title);
    return m;
  };
  PT.milestone = function (key, mem) {
    if (PT.S.milestones[key]) return false;
    PT.S.milestones[key] = PT.now();
    if (mem && PT.S.opts.auto) PT.addMemory(Object.assign({ auto: true }, mem));
    return true;
  };

  /* ── 테이프 보유 · 해금 ── */
  PT.owns = function (id) { return PT.S.owned.indexOf(id) >= 0 || PT.S.custom.some(function (c) { return c.id === id; }); };
  PT.grantTape = function (id, quiet) {
    if (PT.owns(id)) return;
    PT.S.owned.push(id);
    var t = PT.tapeById(id);
    if (!quiet) PT.toast('새 테이프 · T-' + t.id + ' ' + t.name);
    if (t.gift && PT.S.outfits.indexOf(t.gift) < 0) PT.S.outfits.push(t.gift);
    PT.milestone('tape-' + id, { title: '새 테이프 「' + t.name + '」', how: '새 테이프 획득 자동 녹화', room: t.room || (t.scenes && t.scenes[0].room) || 'home', act: (t.acts || ['sight'])[0] });
  };
  PT.season = function () {
    var m = new Date(PT.now()).getMonth() + 1;
    return m === 12 || m <= 2 ? 'winter' : m <= 4 ? 'spring' : m >= 7 && m <= 8 ? 'summer' : m <= 6 ? 'early-summer' : 'autumn';
  };
  PT.unlockMet = function (t) {
    var u = t.unlock, S = PT.S;
    switch (u.t) {
      case 'basic': return true;
      case 'intimacy': return PT.intimacyLv() >= u.lv;
      case 'act': return (S.actCounts[u.act] || 0) >= u.n;
      case 'done': return (S.tapeDone[u.tape] || 0) >= u.n;
      case 'season': return PT.season() === u.key || (u.key === 'winter' && S.weather && S.weather.snow);
      case 'days': return PT.daysTogether() >= u.days;
      case 'secret': return !!S.flags.secret;
      default: return false;
    }
  };
  PT.checkUnlocks = function () {
    PT.TAPES.forEach(function (t) {
      if (t.unlock.t === 'coin' || PT.owns(t.id)) return;
      if (PT.unlockMet(t)) PT.grantTape(t.id);
    });
  };
  PT.unlockProgress = function (t) {
    var u = t.unlock, S = PT.S;
    if (u.t === 'act') return (S.actCounts[u.act] || 0) + '/' + u.n;
    if (u.t === 'done') return (S.tapeDone[u.tape] || 0) + '/' + u.n;
    if (u.t === 'days') return Math.max(0, u.days - PT.daysTogether()) + '일 남음';
    if (u.t === 'intimacy') return '현재 Lv.' + PT.intimacyLv();
    return '';
  };

  /* ── 토스트 · 효과음 · 알림 ── */
  PT.toast = function (msg) {
    var box = document.getElementById('toasts');
    if (!box) return;
    var el = document.createElement('div');
    el.className = 'toast';
    el.textContent = PT.nm ? PT.nm(msg) : msg;
    box.appendChild(el);
    while (box.children.length > 3) box.removeChild(box.firstChild);
    setTimeout(function () { el.remove(); }, 3200);
  };
  var actx = null;
  PT.audio = function () {
    if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } }
    if (actx.state === 'suspended') actx.resume();
    return actx;
  };
  PT.beep = function (f) {
    if (!PT.S || !PT.S.opts.beep) return;
    var a = PT.audio(); if (!a) return;
    var o = a.createOscillator(), g = a.createGain();
    o.type = 'square'; o.frequency.value = f || 660;
    g.gain.value = 0.04; o.connect(g); g.connect(a.destination);
    o.start(); o.stop(a.currentTime + 0.06);
  };
  PT.notify = function (title, body) {
    if (!PT.S.opts.notify || !('Notification' in window) || Notification.permission !== 'granted') return;
    if (document.visibilityState === 'visible') return;
    /* tag가 같으면 새 알림이 앞 알림을 바꿔서, 오래 두어도 알림 센터에 쌓이지 않음 */
    try { new Notification('포켓티비 · ' + PT.nm(title), { body: PT.nm(body), silent: true, tag: 'pockettv-' + title }); } catch (e) { /* 일부 브라우저 미지원 */ }
  };
})();

/* 포켓티비 — 자율 생활, 테이프 재생(VHS), 자동 재생, 이벤트 */
(function () {
  /* R: 저장하지 않는 실행 중 상태 */
  PT.R = { care: null, hide: null, invite: null, bc: null, nextActAt: 0, x: 140, b: 30, dir: 1, moving: false, line: null, lineUntil: 0, welcome: null };

  /* ── 생활 시간 ── */
  PT.isWeekend = function (t) { var d = new Date(t).getDay(); return d === 0 || d === 6; };
  PT.lifeTimes = function (t) {
    var L = PT.isWeekend(t) ? PT.S.life.weekend : PT.S.life.weekday;
    var sleep = PT.parseHM(L.sleep);
    var wake = PT.parseHM(L.wake);
    return { wake: wake, work: PT.parseHM(L.work), off: PT.parseHM(L.off), sleep: sleep };
  };
  PT.isSleepTime = function (t) {
    var L = PT.lifeTimes(t), m = PT.hm(t);
    if (L.sleep == null || L.wake == null) return false;
    return L.sleep > L.wake ? (m >= L.sleep || m < L.wake) : (m >= L.sleep && m < L.wake);
  };
  PT.isWorkTime = function (t) {
    var L = PT.lifeTimes(t), m = PT.hm(t);
    if (L.work == null || L.off == null) return false;
    return m >= L.work && m < L.off && !(m >= 720 && m < 780);
  };
  PT.isMealTime = function (t) {
    var m = PT.hm(t), L = PT.lifeTimes(t);
    var w = L.wake == null ? 420 : L.wake;
    return (m >= w + 20 && m < w + 60) || (m >= 720 && m < 780) || (m >= 1110 && m < 1170);
  };
  /* 다음 생활 시각(분)까지 남은 초 */
  PT.secsUntil = function (min) {
    if (min == null) return null;
    var t = PT.now(), d = new Date(t);
    var target = new Date(d.getFullYear(), d.getMonth(), d.getDate(), Math.floor(min / 60), min % 60, 0).getTime();
    if (target <= t) target += PT.DAY;
    return (target - t) / 1000;
  };

  /* ── 수치 변화: 실시간으로 계속 흐름 (테이프 일시정지와 무관) ── */
  PT.decay = function (sec, asleep, offline) {
    var s = PT.S.stats;
    if (offline) {
      /* 미접속 중에도 모모는 알아서 먹고 자요: 천천히 줄고, 바닥 아래로는 내려가지 않음 */
      var C0 = PT.CARE_CFG;
      s.full = Math.min(s.full, Math.max(C0.offlineFloor.full, s.full - sec / 60 * C0.fullDecayPerMin * 0.4));
      s.happy = Math.min(s.happy, Math.max(C0.offlineFloor.happy, s.happy - sec / 60 * C0.happyDecayPerMin * 0.5));
      s.energy = s.energy < 70 ? Math.min(70, s.energy + sec / 120) : Math.max(70, s.energy - sec / 600);
      return;
    }
    var C = PT.CARE_CFG, min = sec / 60;
    s.full = PT.clamp(s.full - min * C.fullDecayPerMin, 10);
    s.happy = PT.clamp(s.happy - min * C.happyDecayPerMin, 10);
    s.energy = asleep ? PT.clamp(s.energy + min * C.sleepEnergyPerMin, 0) : PT.clamp(s.energy - min * C.energyDecayPerMin, 5);
  };
  PT.isAsleep = function () {
    var a = PT.S.life2.act;
    return ((a === 'sleep' || a === 'nap') || PT.S.lightsOff) && !PT.R.care;
  };

  /* ── 노이즈 버그 · 아픔 (꺼져 있던 시간도 마지막 접속 기준으로 계산) ── */
  PT.bugTick = function () {
    var S = PT.S, C = PT.CARE_CFG, now = PT.now(), every = C.bugEveryMin * 60000;
    if (!S.bugs) S.bugs = [];
    if (!S.lastBugAt) S.lastBugAt = now;
    var due = Math.floor((now - S.lastBugAt) / every);
    if (due > 0) {
      var had = S.bugs.length;
      /* 먼저 생긴 버그는 치울 때까지 남아 있으므로, 빈자리는 앞쪽 시각부터 채운다 */
      for (var i = 0; i < due && S.bugs.length < C.bugMax; i++) {
        S.bugs.push({ id: PT.uid(), t: S.lastBugAt + (i + 1) * every, x: 16 + Math.floor(Math.random() * 280) });
      }
      S.lastBugAt += due * every;
      if (S.bugs.length > had) PT.ev('bug', { n: S.bugs.length });
    }
    if (!S.sick && S.bugs.length && now - S.bugs[0].t >= C.sickAfterMin * 60000) {
      S.sick = true; S.sickSince = now;
      PT.R.line = '지지직… 몸이 이상해. 버그가 너무 오래 있었나 봐.'; PT.R.lineUntil = now + 6000;
      PT.ev('sick', { line: PT.R.line });
      PT.notify('수리가 필요해요', '노이즈 버그를 오래 두었더니 아파요');
    }
  };

  /* ── VHS 재생 ── */
  /* 하루 테이프(생활형)는 잠자는 시간엔 새소리 대신 풀벌레 소리 */
  PT.tapeSound = function () {
    var t = PT.curTape();
    return t.life && PT.isSleepTime(PT.now()) ? 'night' : t.sound;
  };
  PT.curTape = function () { return PT.tapeById(PT.S.vcr.tape) || PT.tapeById('01'); };
  PT.elapsed = function () {
    var v = PT.S.vcr;
    return (v.acc + (v.mode === 'play' ? PT.now() - v.since : 0)) / 1000;
  };
  PT.tapeDuration = function () {
    var v = PT.S.vcr, t = PT.curTape();
    if (v.mode === 'stop') return null;
    if (v.stepMin != null) return v.stepMin * 60;
    if (t.mode === 'timed') return (t.dur || 30) * 60;
    if (t.mode === 'story') return t.scenes.reduce(function (a, s) { return a + s.sec; }, 0);
    return null;
  };
  PT.remaining = function () {
    var d = PT.tapeDuration();
    if (d != null) return d - PT.elapsed();
    var t = PT.curTape();
    if (t.mode === 'schedule' && PT.S.vcr.mode !== 'stop') {
      var L = PT.lifeTimes(PT.now());
      return PT.secsUntil(L[t.until]);
    }
    return null;
  };
  PT.storyScene = function () {
    var t = PT.curTape();
    if (t.mode !== 'story') return null;
    var e = PT.elapsed(), acc = 0;
    for (var i = 0; i < t.scenes.length; i++) { acc += t.scenes[i].sec; if (e < acc) return { i: i, s: t.scenes[i], left: acc - e }; }
    return { i: t.scenes.length - 1, s: t.scenes[t.scenes.length - 1], left: 0 };
  };
  PT.pomo = function () {
    var t = PT.curTape();
    if (t.mode !== 'pomodoro') return null;
    var cyc = (t.dur + t.brk) * 60, e = PT.elapsed() % cyc;
    return e < t.dur * 60 ? { phase: 'focus', left: t.dur * 60 - e, n: Math.floor(PT.elapsed() / cyc) } : { phase: 'break', left: cyc - e, n: Math.floor(PT.elapsed() / cyc) };
  };

  PT.playTape = function (id, source, o) {
    o = o || {};
    var t = PT.tapeById(id);
    if (!t) return;
    if (!PT.owns(id)) {
      /* 아직 없는 테이프(루틴·일정에 들어 있는 경우)는 모모의 하루로 대신 */
      PT.toast('「' + t.name + '」 테이프가 아직 없어서 모모의 하루로 대신해요');
      id = '01'; t = PT.tapeById('01');
    }
    var v = PT.S.vcr;
    /* 중단한 시간 설정형 테이프는 RESUME용으로 기억 */
    var cur = PT.curTape();
    if (v.mode !== 'stop' && PT.tapeDuration() && PT.remaining() > 30 && v.tape !== id) v.resume = { tape: v.tape, acc: PT.elapsed() * 1000, stepMin: v.stepMin };
    PT.S.vcr = { tape: id, mode: 'play', source: source || 'manual', acc: o.acc || 0, since: PT.now(), repeat: o.repeat != null ? o.repeat : v.repeat && v.tape === id,
      routine: o.routine || null, stepMin: o.min != null ? o.min : null, resume: v.resume, lastPomo: 0 };
    if (source === 'manual' || source === 'routine') PT.S.manualSince = PT.now();
    PT.R.nextActAt = 0;
    PT.R.care = null;
    PT.S.life2.forced = null;
    PT.say(t.start || ('T-' + t.id + ' ' + t.name + ' 재생!'), 4);
    PT.month().tapes[id] = (PT.month().tapes[id] || 0) + 1;
    if (id === '02') PT.milestone('firstWork', { title: '우리의 첫 출근', how: '첫 출근 자동 녹화', room: 'office', act: 'work' });
    if (t.trait === 'knit' || (t.custom && t.acts.indexOf('knit') >= 0)) PT.milestone('firstHobby', { title: '새로운 취미, 뜨개질', how: '새 취미 자동 녹화', room: 'living', act: 'knit' });
    if (t.notify || PT.S.opts.notify) PT.notify('테이프 재생', 'T-' + t.id + ' ' + t.name);
    PT.ambient();
    PT.beep(520);
  };
  PT.vhs = {
    play: function () {
      var v = PT.S.vcr;
      if (v.mode === 'pause') { v.since = PT.now(); v.mode = 'play'; PT.say('다시 시작!', 2); }
      else if (v.mode === 'stop') PT.playTape(v.tape || '01', 'manual');
      PT.ambient();
    },
    pause: function () {
      var v = PT.S.vcr;
      if (v.mode !== 'play') return;
      v.acc = PT.elapsed() * 1000; v.mode = 'pause';
      PT.say('잠깐 멈췄어. 타이머만 쉬는 거야.', 3);
      PT.ambient();
    },
    stop: function () {
      var v = PT.S.vcr;
      if (v.mode !== 'stop' && PT.tapeDuration() && PT.remaining() > 30) v.resume = { tape: v.tape, acc: PT.elapsed() * 1000, stepMin: v.stepMin };
      v.mode = 'stop'; v.acc = 0; v.routine = null; v.source = 'manual'; v.stepMin = null;
      PT.S.manualSince = PT.now();
      PT.R.nextActAt = 0;
      PT.say('테이프 없이도 잘 지내고 있을게.', 3);
      PT.ambient();
    },
    resume: function () {
      var r = PT.S.vcr.resume;
      if (!r || !PT.owns(r.tape)) { PT.toast('이어서 볼 테이프가 없어요'); return; }
      PT.S.vcr.resume = null;
      PT.playTape(r.tape, 'manual', { acc: r.acc, min: r.stepMin });
      PT.say('아까 하던 거 이어서 하자!', 3);
    },
    repeat: function () {
      var v = PT.S.vcr; v.repeat = !v.repeat;
      PT.toast(v.repeat ? 'REPEAT ON · 끝나면 다시 재생' : 'REPEAT OFF');
    },
    ff: function () {
      var t = PT.curTape(), v = PT.S.vcr;
      if (t.mode !== 'story' || v.mode === 'stop') { PT.toast('FF는 스토리형 테이프에서 다음 장면으로 넘어가요'); return; }
      var sc = PT.storyScene();
      var acc = 0; for (var i = 0; i <= sc.i; i++) acc += t.scenes[i].sec;
      v.acc = acc * 1000 + 50; v.since = PT.now();
      PT.R.nextActAt = 0;
      PT.beep(1200);
    }
  };

  function afterEnd(t, v) {
    /* 재생 목록(루틴) 다음 단계 */
    if (v.routine) {
      var r = PT.S.routines.filter(function (x) { return x.id === v.routine.id; })[0];
      var nx = r && r.steps[v.routine.idx + 1];
      if (nx) { PT.playTape(nx.tape, v.source === 'auto' ? 'auto' : 'routine', { routine: { id: r.id, idx: v.routine.idx + 1 }, min: nx.min }); return; }
      PT.toast('루틴 「' + r.name + '」 끝');
    }
    if (v.repeat) { PT.playTape(t.id, v.source, { repeat: true, min: v.stepMin }); return; }
    if (t.custom && t.after && t.after !== 'default' && PT.owns(t.after)) { PT.playTape(t.after, v.source); return; }
    PT.playTape('01', v.source === 'manual' ? 'manual' : 'auto');
  }
  PT.completeTape = function () {
    var v = PT.S.vcr, t = PT.curTape();
    PT.S.tapeDone[t.id] = (PT.S.tapeDone[t.id] || 0) + 1;
    PT.bump(t.trait, 5);
    if (t.coins) PT.earn(t.coins, t.name + ' 완료');
    PT.addIntimacy(3);
    PT.say(t.end || '테이프 끝! 재밌었다.', 5);
    PT.notify('테이프 종료', 'T-' + t.id + ' ' + t.name + ' 끝!');
    if (t.custom && t.record) PT.addMemory({ title: t.name + ' 완료', how: '커스텀 테이프 자동 녹화', auto: true, room: t.room, act: t.acts[0] });
    if (t.id === '13') PT.milestone('trip', { title: '함께 다녀온 여행', how: '스토리 테이프 자동 녹화', room: 'beach', act: 'swim' });
    PT.checkUnlocks();
    afterEnd(t, v);
  };
  PT.vcrTick = function () {
    var v = PT.S.vcr, t = PT.curTape();
    if (v.mode !== 'play') return;
    if (t.mode === 'pomodoro') {
      var p = PT.pomo();
      var focusDone = Math.floor((PT.elapsed() + t.brk * 60) / ((t.dur + t.brk) * 60));
      if (focusDone > (v.lastPomo || 0)) { v.lastPomo = focusDone; PT.S.tapeDone[t.id] = (PT.S.tapeDone[t.id] || 0) + 1; PT.bump('work', 3); PT.earn(t.coins, '25분 집중 완료'); PT.say('집중 끝! 5분 쉬자.', 4); PT.notify('집중 완료', '5분 휴식 시간이에요'); }
      if (v.stepMin != null && PT.elapsed() >= v.stepMin * 60) PT.completeTape();
      return;
    }
    if (t.mode === 'schedule') {
      /* 일정 연동형: 생활 시간이 되면 끝남 (예: 퇴근 시각, 기상 시각) */
      var L = PT.lifeTimes(PT.now()), m = PT.hm(PT.now());
      var startM = PT.hm(v.since - v.acc);
      var end = L[t.until];
      if (end != null && v.stepMin == null) {
        var crossed = startM <= end ? (m >= end || m < startM) : (m >= end && m < startM);
        if (crossed && PT.elapsed() > 60) PT.completeTape();
      } else if (v.stepMin != null && PT.elapsed() >= v.stepMin * 60) PT.completeTape();
      return;
    }
    var d = PT.tapeDuration();
    if (d != null && PT.elapsed() >= d) PT.completeTape();
  };

  /* ── 자율 행동 ── */
  function roomActs(room) {
    var extra = [];
    if (room === 'home') PT.SHOP.furniture.forEach(function (f) { if (f.act && PT.S.furniture.indexOf(f.id) >= 0) extra.push(f.act); });
    return extra;
  }
  PT.sceneNow = function () {
    var v = PT.S.vcr, t = PT.curTape();
    var room = v.mode === 'stop' ? 'home' : (t.room || 'home');
    var sc = v.mode !== 'stop' && PT.storyScene();
    if (sc) room = sc.s.room;
    if (PT.isAsleep() && v.mode === 'stop') room = 'night';
    if (t.life && v.mode !== 'stop' && PT.isSleepTime(PT.now())) room = 'night';
    if (room === 'home' && PT.S.weather && PT.S.weather.rain && PT.S.opts.weather) room = 'rainy';
    return { room: room, act: PT.S.life2.act };
  };
  function lifePool() {
    var t = PT.now(), st = PT.S.stats;
    if (PT.isSleepTime(t)) return ['sleep'];
    var L = PT.lifeTimes(t), m = PT.hm(t);
    if (L.wake != null && m >= L.wake && m < L.wake + 20) return ['wake', 'stretch', 'window'];
    if (st.energy < 25) return ['nap'];
    if (st.full < 25 || PT.isMealTime(t)) return ['eat', 'eat', 'tea'];
    if (PT.isWorkTime(t) && !PT.isWeekend(t)) return ['work', 'coffee', 'stretch', 'work'];
    return ['read', 'knit', 'window', 'water', 'tea', 'roll', 'stretch'].concat(roomActs('home'));
  }
  function tapePool() {
    var v = PT.S.vcr, t = PT.curTape();
    if (v.mode === 'stop' || t.life) return lifePool();
    var sc = PT.storyScene();
    if (sc) return [sc.s.act];
    var p = PT.pomo();
    if (p) return p.phase === 'focus' ? t.acts : t.breakActs;
    if (PT.S.stats.energy < 15 && t.mode !== 'schedule') return ['nap'];
    return t.acts.concat(t.room === 'home' ? roomActs('home') : []);
  }
  PT.chooseAct = function () {
    var L2 = PT.S.life2, pool = tapePool().slice();
    var focus = ['work', 'study', 'read'];
    if (L2.focusRun >= 3 && pool.length > 1 && pool.indexOf('sleep') < 0) pool = ['stretch'];
    /* 같은 행동 연속 반복 방지 */
    if (pool.length > 1) { var f = pool.filter(function (a) { return a !== L2.act; }); if (f.length) pool = f; }
    /* 성격에 따라 가중치 */
    var sh = PT.traitShares(), weights = pool.map(function (a) { var tr = PT.ACTS[a] && PT.ACTS[a].trait; return 1 + (tr ? sh[tr] * 3 : 0); });
    var sum = weights.reduce(function (x, y) { return x + y; }, 0), r = Math.random() * sum, act = pool[0];
    for (var i = 0; i < pool.length; i++) { r -= weights[i]; if (r <= 0) { act = pool[i]; break; } }
    /* 아주 가끔 특별한 행동 */
    if (Math.random() < 0.015 && pool.indexOf('sleep') < 0 && PT.S.vcr.mode !== 'stop' && PT.stageIdx() >= 0) act = 'handstand';
    return act;
  };
  PT.setAct = function (act) {
    var L2 = PT.S.life2, prevAct = L2.act;
    L2.act = act; L2.since = PT.now();
    L2.focusRun = ['work', 'study', 'read'].indexOf(act) >= 0 ? (L2.focusRun || 0) + 1 : 0;
    PT.S.actCounts[act] = (PT.S.actCounts[act] || 0) + 1;
    var a = PT.ACTS[act] || {};
    PT.bump(a.trait);
    var mm = PT.month(); mm.acts[act] = (mm.acts[act] || 0) + 1;
    if (act === 'handstand') PT.milestone('handstand', { title: '모모의 비밀 특기', how: '특별한 행동 자동 녹화', act: 'handstand' });
    if (prevAct === 'sleep' && act !== 'sleep') PT.say('으음… 잘 잤다!', 4);
    /* 이동 */
    var sc = PT.sceneNow(), room = PT.ROOMS[sc.room] || PT.ROOMS.home;
    var spot = (a.spot && room.spots[a.spot]) || { x: 20 + Math.floor(Math.random() * 240), b: 24 + Math.floor(Math.random() * 10) };
    if (a.anim === 'walk') spot = { x: 20 + Math.floor(Math.random() * 250), b: 26 };
    PT.R.dir = spot.x < PT.R.x ? -1 : 1;
    PT.R.moving = Math.abs(spot.x - PT.R.x) > 6;
    PT.R.x = spot.x; PT.R.b = spot.b;
    setTimeout(function () { PT.R.moving = false; }, 2200);
    PT.checkUnlocks();
  };
  PT.actTick = function () {
    var R = PT.R, now = PT.now();
    if (R.care && now > R.care.until) R.care = null;
    if (R.hide && now > R.hide.until) { R.hide = null; PT.say('여기 있었지롱! 못 찾았지?', 3); }
    if (R.care || R.hide) return;
    if (PT.S.life2.forced) { if (PT.S.life2.act !== PT.S.life2.forced) PT.setAct(PT.S.life2.forced); return; }
    var paused = PT.S.vcr.mode === 'pause';
    if (paused) return;
    /* 수면 시간·스토리 장면 변화는 즉시 반영 */
    var pool = tapePool();
    var mustChange = pool.indexOf(PT.S.life2.act) < 0 && !(pool.length === 1 && pool[0] === PT.S.life2.act);
    if (now >= R.nextActAt || mustChange) {
      PT.setAct(mustChange && pool.length === 1 ? pool[0] : PT.chooseAct());
      R.nextActAt = now + (9 + Math.random() * 9) * 1000;
    }
  };

  /* ── 대사 ── */
  /* 화면 쪽 이벤트 훅: app.js가 PT.onEvent를 정하면 팝업으로 보여 줌 */
  PT.ev = function (type, data) { if (PT.onEvent) { try { PT.onEvent(type, data || {}); } catch (e) { /* 화면 오류가 생활 시뮬레이션을 멈추지 않게 */ } } };
  PT.say = function (line, sec) { PT.R.line = line; PT.R.lineUntil = PT.now() + (sec || 4) * 1000; PT.ev('say', { line: line, sec: sec || 4 }); };
  PT.currentLine = function () {
    var R = PT.R, now = PT.now();
    if (R.hide) return '숨었어~ 화면을 눌러서 찾아봐!';
    if (R.invite) return R.invite.line;
    if (R.line && now < R.lineUntil) return R.line;
    if (R.care) return R.care.line;
    if (R.bc) return R.bc.line;
    return PT.ambientLine();
  };
  /* 혼잣말: 심야 라디오 시간이면 라디오 멘트, 아니면 지금 행동에 맞는 말 (행동이 바뀔 때만 새로 고름) */
  PT.ambientLine = function () {
    var R = PT.R;
    if (PT.isRadio()) return R.radioLine || (R.radioLine = PT.pick(PT.RADIO_LINES));
    var a = PT.ACTS[PT.S.life2.act] || PT.ACTS.window;
    if (!R.actLine || R.actLineFor !== PT.S.life2.since) {
      R.actLineFor = PT.S.life2.since;
      var tr = PT.topTraits(1)[0];
      if (tr && Math.random() < 0.25 && PT.S.life2.act !== 'sleep') R.actLine = PT.pick(PT.TRAIT_LINES[tr]);
      else if (Math.random() < 0.15 && PT.S.life2.act !== 'sleep') R.actLine = PT.pick(PT.STAGE_LINES[PT.stageIdx()]);
      else R.actLine = PT.pick(a.lines);
    }
    return R.actLine;
  };
  PT.isRadio = function () {
    if (!PT.S.opts.radio) return false;
    var h = new Date(PT.now()).getHours();
    return (h >= 23 || h < 2) && !PT.isAsleep();
  };

  /* ── 상호작용 ── */
  function careCoin() {
    var d = PT.dateKey(PT.now()), c = PT.S.careToday;
    if (c.d !== d) { c.d = d; c.n = 0; }
    c.n++;
    PT.month().cares++;
    PT.addIntimacy(1);
    PT.earn(5, '돌봄'); /* 지금은 횟수 제한 없음 */
  }
  function careAnim(kind, line, o) {
    PT.R.care = Object.assign({ kind: kind, line: line, until: PT.now() + 3500 }, o || {});
    PT.R.invite = null;
    PT.ev('say', { line: line, sec: 3.5, care: true });
    var base = Math.max(PT.now(), PT.R.eatUntil || 0);
    PT.R.happyUntil = base + PT.CARE_CFG.happySec * 1000;
  }
  PT.doCare = function (key) {
    var S = PT.S, st = S.stats, sleeping = PT.isAsleep();
    if (sleeping && ['sleep', 'pet', 'rec', 'look', 'dress', 'clean', 'repair'].indexOf(key) < 0) { PT.say('쿨쿨… (모모가 자고 있어요. 불 켜기를 누르면 깨어나요)', 3); return; }
    var C = PT.CARE_CFG;
    PT.beep(700);
    switch (key) {
      case 'feed':
        st.full = PT.clamp(st.full + C.feedFull);
        PT.R.eatUntil = PT.now() + C.eatSec * 1000;
        careAnim('eat', PT.isMealTime(PT.now()) ? '같이 먹으니까 더 맛있어!' : '냠냠, 데이터 쿠키 최고야!', { until: PT.R.eatUntil + C.happySec * 1000 });
        PT.bump('cook'); careCoin(); break;
      case 'ball':
        st.happy = PT.clamp(st.happy + 10); st.energy = PT.clamp(st.energy - 8);
        careAnim('play', '한 번 더 놀자!', { prop: 'ball', anim: 'hop' }); PT.bump('play'); careCoin(); break;
      case 'pet':
        st.happy = PT.clamp(st.happy + 5); S.petTotal++;
        careAnim('pet', sleeping ? '(잠결에 웃어요) 헤헤…' : '헤헤, 간지러워.', { prop: 'heart' }); PT.bump('pet'); careCoin();
        if (S.petTotal >= 50 && !S.flags.secret) { S.flags.secret = true; PT.say('있잖아… 너한테만 알려 줄 비밀 장소가 있어.', 5); PT.checkUnlocks(); }
        break;
      case 'sleep':
        if (sleeping) {
          /* 자는 중에 깨우면 행복이 조금 줄어요 */
          S.lightsOff = false; S.life2.forced = null; st.happy = PT.clamp(st.happy - C.wakeHappyPenalty);
          PT.setAct('stretch'); PT.R.nextActAt = PT.now() + 8000;
          PT.say(PT.isSleepTime(PT.now()) ? '아직 밤인데… 조금만 놀다 잘게.' : '잘 잤어! 오늘도 같이 보내자.', 4);
          if (PT.isSleepTime(PT.now())) S.life2.forced = 'stretch', setTimeout(function () { S.life2.forced = null; }, 60000);
        } else { S.lightsOff = true; S.life2.forced = 'nap'; PT.setAct('nap'); PT.say('불 껐어. 잘 자, 모모.', 3); }
        break;
      case 'rec': PT.record(); break;
      case 'snack': {
        var food = Object.keys(S.inventory).filter(function (k) { return S.inventory[k] > 0 && PT.itemDef(k) && PT.itemDef(k).cat === 'food'; })[0];
        if (!food) { PT.toast('가방에 간식이 없어요. 상점에서 사 올까요?'); PT.go('shop', { cat: 'food' }); return; }
        PT.useItem(food); break;
      }
      case 'hug':
        st.happy = PT.clamp(st.happy + 8);
        careAnim('pet', PT.stageIdx() >= 1 ? '따뜻해… 꼭 안아 줘서 고마워.' : '어, 어? 헤헤.', { prop: 'heart', anim: 'hop' }); PT.bump('pet'); careCoin(); break;
      case 'talk': PT.say(PT.talkLine(), 6); PT.addIntimacy(1); break;
      case 'hide': {
        var where = ['커튼 뒤', '침대 밑', '책장 옆', '화분 뒤'];
        PT.R.hide = { until: PT.now() + 20000, where: PT.pick(where) }; PT.R.care = null; PT.bump('play'); break;
      }
      case 'look': {
        var a = PT.ACTS[S.life2.act] || {}, tr = PT.topTraits(2).map(function (k) { return PT.TRAITS[k].name; });
        var mood = st.happy > 70 ? '기분 좋음' : st.happy > 40 ? '평온함' : '조금 심심함';
        PT.say('지금: ' + (a.label || '쉬는 중') + ' · 기분: ' + mood + ' · 성격: ' + (tr.length ? tr.join(', ') : '아직 형성 중') + ' · 함께한 지 ' + PT.daysTogether() + '일', 6);
        break;
      }
      case 'wash': st.happy = PT.clamp(st.happy + 4); careAnim('wash', '보글보글~ 깨끗해졌다!', { prop: 'bubbles' }); careCoin(); break;
      case 'dress': {
        var list = S.outfits, i = list.indexOf(S.outfit);
        S.outfit = list[(i + 1) % list.length];
        PT.say(S.outfit === 'none' ? '역시 원래 모습이 편해.' : PT.OUTFITS[S.outfit].name + ' 어때? 어울려?', 3);
        if (list.length === 1) PT.toast('상점에서 옷을 사면 갈아입을 수 있어요');
        break;
      }
      case 'clean': {
        var n = (S.bugs || []).length;
        S.bugs = []; S.lastBugAt = PT.now();
        st.happy = PT.clamp(st.happy + C.cleanHappy);
        careAnim('clean', n ? '노이즈 버그 ' + n + '마리 싹 치웠다! 화면이 깨끗해.' : '같이 치우니까 금방이다!', { prop: 'broom' }); careCoin(); break;
      }
      case 'repair':
        if (!S.sick) { PT.say('지금은 고칠 데가 없어. 튼튼해!', 3); return; }
        S.sick = false; S.sickSince = 0;
        st.happy = PT.clamp(st.happy + C.repairHappy);
        careAnim('pet', '지지직… 다 나았다! 고쳐 줘서 고마워.', { prop: 'heart', anim: 'hop' });
        PT.milestone('firstRepair', { title: '처음 고쳐 준 날', how: '특별한 순간 자동 녹화' });
        careCoin(); break;
      case 'music': st.energy = PT.clamp(st.energy + 3); careAnim('music', '이 노래 좋다~ 흥얼흥얼♪', { prop: 'note' }); PT.bump('rest'); careCoin(); break;
      /* 같이 책 읽기: 친구가 바로 책을 펴고 '책 읽기' 횟수가 올라감 (독서 시간 테이프 열기) */
      case 'book': PT.setAct('read'); PT.R.nextActAt = PT.now() + 60000; careAnim('read', '같이 읽자! 이 책 재밌어.', { prop: 'book' }); careCoin(); PT.checkUnlocks(); break;
      case 'tea': st.energy = PT.clamp(st.energy + 5); careAnim('tea', '후후, 따뜻한 차 고마워.', { prop: 'cup' }); PT.bump('rest'); careCoin(); break;
    }
  };
  PT.findHidden = function () {
    if (!PT.R.hide) return;
    var w = PT.R.hide.where; PT.R.hide = null;
    PT.S.stats.happy = PT.clamp(PT.S.stats.happy + 10);
    careAnim('play', '들켰다! ' + w + '에 숨어 있었어.', { prop: 'heart', anim: 'hop' });
    PT.bump('play'); careCoin();
  };
  PT.talkLine = function () {
    var S = PT.S, opts = [];
    var h = new Date(PT.now()).getHours();
    opts.push(h < 11 ? '오늘 아침은 뭐 먹었어?' : h < 17 ? '오후엔 졸리지 않아?' : h < 22 ? '오늘 하루 어땠어?' : '늦었는데 아직 안 자?');
    opts = opts.concat(PT.STAGE_LINES[PT.stageIdx()]);
    PT.topTraits(2).forEach(function (k) { opts = opts.concat(PT.TRAIT_LINES[k]); });
    if (S.memories.length) { var m = PT.pick(S.memories); var d = new Date(m.t); opts.push('기억나? ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일에 「' + m.title + '」. 그때 좋았는데.'); }
    if (S.weather && S.opts.weather) opts.push('지금 밖은 ' + S.weather.desc + ', ' + Math.round(S.weather.temp) + '도래.');
    var nx = PT.nextSchedule();
    if (nx) opts.push(nx.timeTxt + '엔 「' + nx.name + '」 하기로 했지?');
    return PT.pick(opts);
  };
  PT.record = function () {
    var a = PT.ACTS[PT.S.life2.act] || {};
    PT.R.recUntil = PT.now() + 3000;
    PT.addMemory({ title: a.label || '오늘의 장면', how: '직접 녹화' });
  };

  /* ── 아이템 ── */
  PT.itemDef = function (id) {
    var cats = ['furniture', 'food', 'outfit', 'toy', 'frame'];
    for (var i = 0; i < cats.length; i++) { var f = PT.SHOP[cats[i]].filter(function (x) { return x.id === id; })[0]; if (f) return Object.assign({ cat: cats[i] }, f); }
    var r = PT.RECIPES.filter(function (x) { return x.id === id; })[0];
    if (r) return Object.assign({ cat: 'food', price: 0 }, r);
    return null;
  };
  PT.useItem = function (id) {
    var S = PT.S, it = PT.itemDef(id);
    if (!it || !(S.inventory[id] > 0)) return;
    S.inventory[id]--;
    var fx = it.fx || {};
    Object.keys(fx).forEach(function (k) { S.stats[k] = PT.clamp(S.stats[k] + fx[k]); });
    careAnim(it.cat === 'food' ? 'eat' : 'play', it.cat === 'food' ? it.name + '! 고마워, 진짜 맛있어!' : it.name + ' 선물' + '이야? 너무 좋아!', { prop: it.cat === 'food' ? 'cake' : 'heart', anim: 'hop' });
    PT.bump(it.cat === 'food' ? 'cook' : 'play', 2);
    PT.addIntimacy(3);
  };

  /* ── 자동 재생 일정 ── */
  function entryTarget(e) {
    if (e.target.indexOf('R:') === 0) { var r = PT.S.routines.filter(function (x) { return 'R:' + x.id === e.target; })[0]; return r ? { name: r.name, routine: r } : null; }
    var t = PT.tapeById(e.target); return t ? { name: t.name, tape: t } : null;
  }
  PT.entryName = function (e) { var x = entryTarget(e); return x ? x.name : '(없는 테이프)'; };
  /* 기준 시각 t에서 가장 최근에 시작된 일정 */
  PT.currentEntry = function (t) {
    var list = PT.S.schedule.entries.filter(function (e) { return e.on; });
    for (var back = 0; back < 8; back++) {
      var day = new Date(t - back * PT.DAY), dow = day.getDay(), best = null;
      list.forEach(function (e) {
        if (e.days.indexOf(dow) < 0) return;
        var m = PT.parseHM(e.time);
        if (back === 0 && m > PT.hm(t)) return;
        if (!best || m > PT.parseHM(best.time)) best = e;
      });
      if (best) return { e: best, key: PT.dateKey(day.getTime()) + ' ' + best.time + ' ' + best.id };
    }
    return null;
  };
  PT.nextSchedule = function () {
    var t = PT.now(), list = PT.S.schedule.entries.filter(function (e) { return e.on; });
    if (!PT.S.schedule.enabled || !list.length) return null;
    for (var fwd = 0; fwd < 8; fwd++) {
      var day = new Date(t + fwd * PT.DAY), dow = day.getDay(), best = null;
      list.forEach(function (e) {
        if (e.days.indexOf(dow) < 0) return;
        var m = PT.parseHM(e.time);
        if (fwd === 0 && m <= PT.hm(t)) return;
        if (!best || m < PT.parseHM(best.time)) best = e;
      });
      if (best) return { e: best, name: PT.entryName(best), timeTxt: (fwd === 0 ? '' : fwd === 1 ? '내일 ' : ['일', '월', '화', '수', '목', '금', '토'][dow] + '요일 ') + best.time };
    }
    return null;
  };
  PT.runEntry = function (e, source) {
    var x = entryTarget(e);
    if (!x) return;
    if (x.routine) { PT.playRoutine(x.routine.id, source); return; }
    if (!PT.owns(x.tape.id)) { PT.toast('「' + x.tape.name + '」 테이프가 없어서 모모의 하루를 재생해요'); PT.playTape('01', source); return; }
    PT.playTape(x.tape.id, source);
  };
  PT.schedTick = function (boot) {
    var S = PT.S, cur = PT.currentEntry(PT.now());
    if (!cur || cur.key === S.lastAutoKey) return;
    S.lastAutoKey = cur.key;
    if (!S.schedule.enabled) return;
    var v = S.vcr;
    var manual = v.source === 'manual' || v.source === 'routine';
    if (manual && v.mode !== 'stop' && S.schedule.policy === 'keep') {
      PT.toast('자동 재생(' + PT.entryName(cur.e) + ')은 건너뛰고 지금 테이프를 계속 볼게요');
      return;
    }
    if (manual && v.mode === 'stop' && S.schedule.policy === 'keep') return;
    PT.runEntry(cur.e, 'auto');
    if (!boot) PT.toast('자동 재생 · ' + cur.e.time + ' ' + PT.entryName(cur.e));
  };
  PT.backToSchedule = function () { PT.S.lastAutoKey = ''; PT.S.vcr.source = 'auto'; PT.schedTick(); };
  PT.playRoutine = function (id, source) {
    var r = PT.S.routines.filter(function (x) { return x.id === id; })[0];
    if (!r || !r.steps.length) return;
    var st = r.steps[0];
    PT.playTape(st.tape, source || 'routine', { routine: { id: r.id, idx: 0 }, min: st.min });
    PT.toast('루틴 「' + r.name + '」 시작 · ' + r.steps.length + '개 테이프');
  };

  /* ── 날씨 (조건 연동형 테이프) ── */
  PT.fetchWeather = function () {
    if (!PT.S.opts.weather || !navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(function (pos) {
      var u = 'https://api.open-meteo.com/v1/forecast?latitude=' + pos.coords.latitude.toFixed(2) + '&longitude=' + pos.coords.longitude.toFixed(2) + '&current=temperature_2m,weather_code';
      fetch(u).then(function (r) { return r.json(); }).then(function (j) {
        var c = j.current.weather_code;
        var rain = (c >= 51 && c <= 67) || (c >= 80 && c <= 82) || c >= 95;
        var snow = (c >= 71 && c <= 77) || c === 85 || c === 86;
        PT.S.weather = { code: c, temp: j.current.temperature_2m, rain: rain, snow: snow, at: PT.now(), desc: snow ? '눈' : rain ? '비' : c <= 1 ? '맑음' : c <= 3 ? '구름 조금' : c <= 48 ? '안개' : '흐림' };
        PT.weatherTick();
      }).catch(function () { PT.toast('날씨를 불러오지 못했어요'); });
    }, function () { PT.toast('위치 권한이 없어서 날씨 연동을 쓸 수 없어요'); PT.S.opts.weather = false; });
  };
  PT.weatherTick = function () {
    var S = PT.S, w = S.weather, v = S.vcr;
    if (!S.opts.weather || !w) return;
    if (w.snow) { PT.checkUnlocks(); PT.milestone('firstSnow', { title: '처음 눈이 내린 날', how: '첫눈 자동 녹화', room: 'snow', act: 'snowman' }); }
    if (w.rain && v.source === 'auto' && v.tape !== '03' && !PT.curTape().mode.match(/timed|story|pomodoro/)) { PT.playTape('03', 'cond'); PT.toast('비가 와요 · 비 오는 날 테이프 자동 재생'); }
    if (!w.rain && v.tape === '03' && v.source === 'cond') PT.backToSchedule();
  };

  /* ── 이벤트 ── */
  PT.dailyTick = function () {
    var S = PT.S, today = PT.dateKey(PT.now());
    if (S.lastDay === today) return;
    var first = !S.lastDay;
    S.lastDay = today;
    if (!first) PT.earn(10, '오늘 첫 접속');
    S.sale = null;
    var days = PT.daysTogether();
    PT.milestone('met', { title: '처음 만난 날', how: '처음 만난 날 자동 녹화', room: 'home', act: 'wake', t: S.created });
    [[7, '함께한 지 일주일'], [30, '함께한 지 30일'], [100, '함께한 지 100일'], [365, '우리의 일 년']].forEach(function (x) {
      if (days >= x[0] && PT.milestone('d' + x[0], { title: x[1], how: '기념일 자동 녹화', room: 'party', act: 'party' })) {
        PT.say(x[1] + '! 앞으로도 잘 부탁해.', 6);
        if (x[0] >= 100) { PT.earn(x[0] >= 365 ? 300 : 100, x[1] + ' 선물'); }
      }
    });
    /* 모모의 편지: 7일마다 */
    var n = Math.floor(days / 7);
    if (n >= 1 && !S.milestones['letter' + n]) { S.milestones['letter' + n] = PT.now(); S.letters.unshift(PT.writeLetter(n)); PT.toast('모모가 편지를 썼어요'); }
    /* 계절·기념일 */
    var md = PT.mdKey(PT.now());
    if (md === '12-25') PT.milestone('xmas' + today.slice(0, 4), { title: '모모와 크리스마스', how: '계절 이벤트 자동 녹화', room: 'snow', act: 'snowman' }), PT.say('메리 크리스마스! 선물은… 나야!', 6);
    if (S.opts.bday && md === S.opts.bday) { PT.milestone('bday' + today.slice(0, 4), { title: '네 생일', how: '생일 자동 녹화', room: 'party', act: 'party' }); PT.say('생일 축하해! 오늘은 네가 주인공이야.', 8); PT.earn(50, '생일 선물'); }
    if (PT.mdKey(S.created) === md && days > 300) PT.milestone('mbday' + today.slice(0, 4), { title: '모모의 생일', how: '생일 자동 녹화', room: 'party', act: 'party' });
    /* 오늘의 추억: 지난 해 같은 날 */
    var past = S.memories.filter(function (m) { return PT.mdKey(m.t) === md && PT.dateKey(m.t) !== today; });
    if (past.length) PT.R.recall = past[0];
    PT.checkUnlocks();
  };
  PT.writeLetter = function (n) {
    var S = PT.S, tr = PT.topTraits(1)[0], m = PT.month();
    var fav = Object.keys(m.acts).sort(function (a, b) { return m.acts[b] - m.acts[a]; })[0];
    var body = [
      '안녕! 나 모모이야.',
      '우리가 함께한 지 벌써 ' + PT.daysTogether() + '일이 됐어.',
      fav ? '요즘 나는 ' + (PT.ACTS[fav] ? PT.ACTS[fav].label : '이것저것') + '에 푹 빠져 있어.' : '',
      tr ? '다들 나보고 ' + PT.TRAITS[tr].name + ' 성격이래. 너랑 지내서 그런가 봐.' : '',
      S.memories[0] ? '「' + S.memories[0].title + '」 그날 기억나? 나는 자꾸 생각나.' : '',
      '내일도 TV 켜 줄 거지? 기다릴게.'
    ].filter(Boolean).join('\n');
    return { id: PT.uid(), t: PT.now(), title: n + '번째 편지', body: body, read: false };
  };
  PT.eventTick = function () {
    var S = PT.S, R = PT.R, now = PT.now();
    if (R.invite && now > R.invite.until) R.invite = null;
    if (R.bc && now > R.bc.until) R.bc = null;
    var h = new Date(now).getHours();
    if (h === 3 && !S.flags.secret && S.vcr.mode !== 'stop') { S.flags.secret = true; PT.say('쉿… 이 시간에 깨어 있는 건 우리 둘뿐이네. 비밀 장소 알려 줄게.', 6); PT.checkUnlocks(); }
    if (PT.isAsleep() || R.care || R.hide || R.invite || R.bc) return;
    /* 모모가 먼저 놀자고 하기 / 선물 주기 */
    if (Math.random() < 1 / 240) {
      var giftToday = S.flags.giftDay === PT.dateKey(now);
      if (!giftToday && Math.random() < 0.4) R.invite = { kind: 'gift', line: '저기… 너 주려고 뭘 준비했어. 받아 줄래?', until: now + 30000 };
      else R.invite = { kind: 'play', line: PT.pick(['심심해! 나랑 놀자!', '공놀이 할래?', '잠깐 나 좀 봐 줘!']), until: now + 30000 };
      PT.ev('invite', R.invite);
    }
    /* 특별 방송 */
    if (S.opts.bc && Math.random() < 1 / 600) PT.startBroadcast();
  };
  PT.answerInvite = function (yes) {
    var R = PT.R, inv = R.invite, S = PT.S;
    R.invite = null;
    if (!inv) return;
    if (!yes) { PT.say('알았어… 나중에 꼭 놀아 줘.', 3); return; }
    if (inv.kind === 'play') PT.doCare('ball');
    else {
      S.flags.giftDay = PT.dateKey(PT.now());
      var pool = PT.SHOP.food.concat(PT.SHOP.toy), it = PT.pick(pool);
      S.inventory[it.id] = (S.inventory[it.id] || 0) + 1;
      careAnim('pet', '짜잔! ' + it.name + PT.josa(it.name, '이야', '야') + '. 가방에 넣어 뒀어!', { prop: 'heart', anim: 'hop' });
      PT.milestone('firstGift', { title: '모모의 깜짝 선물', how: '특별한 순간 자동 녹화', act: 'party' });
    }
  };
  PT.startBroadcast = function (k) {
    var S = PT.S, b = k ? PT.BROADCASTS.filter(function (x) { return x.k === k; })[0] : PT.pick(PT.BROADCASTS), line;
    if (b.k === 'weather') line = S.weather && S.opts.weather ? '모모 기상 캐스터입니다! 지금 바깥은 ' + S.weather.desc + ', ' + Math.round(S.weather.temp) + '도예요.' : '모모 기상 캐스터입니다! 오늘도 마음은 맑음이에요.';
    else if (b.k === 'cooking') {
      var r = PT.RECIPES.filter(function (x) { return S.recipes.indexOf(x.id) < 0; })[0] || PT.pick(PT.RECIPES);
      if (S.recipes.indexOf(r.id) < 0) S.recipes.push(r.id);
      S.inventory[r.id] = (S.inventory[r.id] || 0) + 1;
      line = '모모의 요리 교실! 오늘은 「' + r.name + '」 만들기. 하나 가방에 넣어 줄게!';
    } else {
      var it = PT.pick(PT.SHOP.furniture.concat(PT.SHOP.outfit).filter(function (x) { return S.furniture.indexOf(x.id) < 0 && S.outfits.indexOf(x.id) < 0; }));
      if (it) { S.sale = { id: it.id, day: PT.dateKey(PT.now()) }; line = '모모 홈쇼핑! 오늘만 「' + it.name + '」 30% 할인!'; }
      else line = '모모 홈쇼핑! 오늘은 다 팔렸어요~';
    }
    PT.R.bc = { title: b.title, line: line, until: PT.now() + 25000 };
    PT.ev('bc', PT.R.bc);
  };
  PT.price = function (it) {
    var s = PT.S.sale;
    return s && s.id === it.id && s.day === PT.dateKey(PT.now()) ? Math.round(it.price * 0.7) : it.price;
  };

  /* ── 오랜만에 접속 ── */
  PT.catchUp = function () {
    var S = PT.S, away = (PT.now() - S.lastSeen) / 1000;
    if (away < 5) return;
    PT.decay(Math.min(away, 7 * 86400), false, true);
    PT.bugTick();
    if (away > 3 * 3600) {
      var acts = ['책 읽기', '창밖 구경', '뜨개질', '낮잠', '화분 돌보기', '뒹굴기'];
      var a1 = PT.pick(acts), a2 = PT.pick(acts.filter(function (x) { return x !== a1; }));
      var d = Math.floor(away / 86400);
      PT.R.welcome = PT.now() + 6000;
      S.stats.happy = PT.clamp(S.stats.happy + 15);
      PT.say(d >= 2 ? '왔구나! ' + d + '일 동안 ' + a1 + '랑 ' + a2 + ' 하면서 기다렸어. 보고 싶었어!' : '왔구나! 반가워! 없는 동안 ' + a1 + '하고 ' + a2 + '도 했어.', 7);
      PT.R.care = { kind: 'pet', line: '', prop: 'heart', anim: 'hop', until: PT.now() + 4000 };
    }
  };

  PT.tick = function (dt) {
    PT.decay(dt, PT.isAsleep());
    PT.vcrTick();
    PT.schedTick();
    PT.actTick();
    PT.eventTick();
    PT.dailyTick();
    if (PT.S.life2.act === 'nap' && PT.S.stats.energy >= 98 && PT.S.life2.forced === 'nap') { PT.S.life2.forced = null; PT.S.lightsOff = false; PT.R.nextActAt = 0; }
    PT.bugTick();
  };
})();

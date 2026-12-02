/* 포켓티비 — 라우터, 버튼 동작, 배경 소리, 메인 루프 */
(function () {
  var app, cur = '';
  var MINI = /mini=1/.test(location.search);

  PT.go = function (name, params) {
    if (!PT.screens[name]) name = 'tv';
    /* 친구를 아직 안 골랐으면 TV 대신 고르기 화면 */
    if (!PT.S.character && ['tv', 'profile', 'shop'].indexOf(name) >= 0) name = 'charselect';
    if (name !== 'tv') { PT.screens.tv.careOpen = false; PT.screens.tv.chatOpen = false; PT.screens.tv.decor = false; PT.screens.tv.decorSel = null; }
    if (name !== cur) { PT.screens.library.propsOpen = false; PT.screens.memories.playOpen = false; PT.screens.shop.preview = null; if (name === 'charselect') { PT.screens.charselect.sel = null; PT.screens.charselect.draft = null; } }
    if (name === 'shop' && params && params.cat) PT.screens.shop.cat = params.cat;
    cur = name;
    if (location.hash.slice(1) !== name) history.replaceState(null, '', location.pathname + location.search + '#' + name);
    PT.rerender(true);
    if (name === 'tv' && popQueue.length && !document.querySelector('#popwin.show')) setTimeout(function () { var nx = !document.querySelector('#popwin.show') && nextPop(); if (nx) showPop(nx); }, heldPop ? 1200 : 500);
    if (name === 'tv' && heldPop) {
      var hp = heldPop; heldPop = null;
      setTimeout(function () {
        if (hp[0] === 'say') { PT.R.line = hp[1].line; PT.R.lineUntil = PT.now() + Math.max(4, hp[1].sec || 4) * 1000; PT.screens.tv.update(); }
        else PT.onEvent(hp[0], hp[1]);
      }, 400);
    }
  };
  var heldPop = null;
  /* 대화 창을 열거나 보낸 뒤 입력 칸에 바로 커서 */
  function focusTalk() { setTimeout(function () { var f = document.getElementById('talk-in'); if (f) f.focus({ preventScroll: true }); }, 60); }
  PT.rerender = function (fresh) {
    var sc = PT.screens[cur];
    var scroller = app.querySelector('.scroll'), top = scroller && !fresh ? scroller.scrollTop : 0;
    app.innerHTML = PT.nm(sc.render());
    var s2 = app.querySelector('.scroll'); if (s2) s2.scrollTop = top;
    if (sc.mount) sc.mount();
    PT.updateStatbar();
    document.querySelectorAll('#mem-screen, .screen[data-fit]').forEach(function (el) { PT.fitStage(el); });
    applyTheme();
  };
  /* 토스트 상자는 다시 그릴 때 사라지지 않도록 바깥에 둔다 */
  /* 상점에서 산 '창 색'은 활성 타이틀 바 색을 바꾼다 */
  function applyTheme() {
    var S = PT.S, f = PT.SHOP.frame.filter(function (x) { return x.id === S.frame; })[0] || PT.SHOP.frame[0];
    document.documentElement.style.setProperty('--tb1', f.colors[0]);
    document.documentElement.style.setProperty('--tb2', f.colors[1]);
    document.body.classList.toggle('nostars', !S.opts.dots);
  }
  /* ── 드롭다운 · 시작 메뉴 ── */
  function closePops() { document.querySelectorAll('.pop').forEach(function (p) { p.remove(); }); document.querySelectorAll('.mitem.open').forEach(function (m) { m.classList.remove('open'); }); }
  PT.closePops = closePops;

  /* ── 버튼 동작 ── */
  var A = {
    care: function (el) {
      var k = el.dataset.k, t = PT.screens.tv;
      if (k === 'decor') { A.decorOpen(); return; }
      if (k === 'talk') { t.chatOpen = true; t.careOpen = false; t.drawCare(); t.drawCmds(); PT.talk.warm(); focusTalk(); return; }
      if (k === 'music' && PT.music.playing) { PT.music.stop(); t.drawCmds(); return; }
      PT.doCare(k);
      if (k === 'music') { var title = PT.music.play(); if (title) PT.say('♪ ' + title + ' 틀어 줄게!', 4); }
      t.update(); t.drawCmds();
    },
    decorOpen: function () { var t = PT.screens.tv; PT.decor(); t.decor = true; t.decorSel = null; t.careOpen = false; t.chatOpen = false; t.room = null; t.drawCare(); t.drawCmds(); t.update(); },
    decorSlot: function (el) { var t = PT.screens.tv; t.decorSel = el.dataset.slot; t.drawCare(); t.drawSlots(); },
    decorPut: function (el) {
      var t = PT.screens.tv, dec = PT.decor(), id = el.dataset.id, slot = t.decorSel;
      if (!slot) return;
      Object.keys(dec).forEach(function (k) { if (id && dec[k] === id) delete dec[k]; });
      if (id) dec[slot] = id; else delete dec[slot];
      t.room = null; t.update(); t.drawCare(); t.drawSlots();
    },
    decorDone: function () { var t = PT.screens.tv; t.decor = false; t.decorSel = null; t.room = null; t.drawCare(); t.drawSlots(); t.drawCmds(); t.update(); PT.say('방이 새로워졌어!', 3); },
    talkSend: function () { var f = document.getElementById('talk-in'); if (!f) return; PT.talk.send(f.value); f.value = ''; focusTalk(); },
    talkClose: function () { var t = PT.screens.tv; t.chatOpen = false; t.drawCare(); t.drawCmds(); },
    letters: function () { PT.screens.memories.tab = 'letters'; PT.go('memories'); },
    tour: function () { A.closeModal && document.querySelector('.modal') && A.closeModal(); PT.startTour(); },
    tourNext: function () { tourStep(1); },
    tourPrev: function () { tourStep(-1); },
    tourEnd: function () { endTour(); },
    careMore: function () { var t = PT.screens.tv; t.more = !t.more; t.drawCmds(); },
    menu: function (el) {
      var open = el.classList.contains('open');
      closePops();
      if (open) return;
      var pop = document.createElement('div');
      pop.className = 'pop'; pop.setAttribute('role', 'menu');
      pop.style.left = el.offsetLeft + 'px'; pop.style.top = '20px';
      pop.innerHTML = PT.nm(PT.menuHTML(el.dataset.v));
      el.classList.add('open'); el.parentNode.appendChild(pop);
      var first = pop.querySelector('.pitem:not([disabled])'); if (first) first.focus();
    },
    start: function (el) {
      var open = document.querySelector('.startmenu');
      closePops();
      if (open) return;
      var pop = document.createElement('div');
      pop.className = 'pop startmenu'; pop.setAttribute('role', 'menu');
      pop.innerHTML = '<span class="banner" aria-hidden="true">포켓티비 98</span><div class="items">' + PT.nm(PT.menuHTML('start')) + '</div>';
      el.parentNode.appendChild(pop);
      var first = pop.querySelector('.pitem'); if (first) first.focus();
    },
    about: function () {
      modal(PT.ui.win({ title: '포켓티비 정보', btns: 'close', body: '<div class="wbody"><div style="display:flex;gap:12px;align-items:center"><span class="portrait-sm">' + PT.charSprite({ state: 'happy', scale: 2, label: false }) + '</span><div class="stack"><b>포켓티비 VHS 에디션</b><span class="small">버전 2.0 · 함께한 지 ' + PT.daysTogether() + '일</span><span class="small muted">' + PT.esc(PT.charName()) + PT.josa(PT.charName(), '과', '와') + ' 함께 테이프를 넣고, 녹화하고, 추억을 모아요.</span></div></div><div class="btnrow"><button class="btn95" data-act="tour">사용 방법 보기</button><button class="btn95 focus" data-act="closeModal">확인</button></div></div>' }));
    },
    apply: function () { PT.save(); PT.toast('설정을 적용했어요'); },
    setTab: function (el) { PT.screens.settings.tab = el.dataset.v; PT.rerender(true); },
    vhs: function (el) {
      var k = el.dataset.k;
      if (k === 'rec') { PT.record(); PT.screens.tv.update(); return; }
      if (k === 'rew') { PT.screens.memories.filterTape = PT.S.vcr.mode === 'stop' ? null : PT.S.vcr.tape; PT.screens.memories.tab = 'list'; PT.screens.memories.sel = null; PT.go('memories'); return; }
      if (k === 'eject') { PT.vhs.stop(); if (PT.S.opts.intro) PT.go('intro'); else PT.go('library'); return; }
      if (k === 'shop') { PT.go('shop'); return; }
      if (k === 'me') { PT.go('profile'); return; }
      PT.vhs[k](); PT.screens.tv.drawCmds(); PT.screens.tv.update();
    },
    /* 화면을 누르면 숨바꼭질 중엔 찾기, 평소엔 관찰 */
    screenTap: function () { if (PT.screens.tv.decor) return; if (PT.R.hide) { PT.findHidden(); PT.screens.tv.update(); } else A.careOpen(); },
    /* 상단 상태 줄을 누르면 TV로 가서 돌보기 창을 연다 */
    statCare: function () { if (cur !== 'tv') PT.go('tv'); var t = PT.screens.tv; t.chatOpen = false; t.careOpen = true; closePop(); t.drawCare(); t.drawCmds(); },
    careOpen: function () { var t = PT.screens.tv; t.chatOpen = false; t.careOpen = !t.careOpen; closePop(); t.drawCare(); t.drawCmds(); },
    popClose: function () { closePop(); },
    popCloseAll: function () { popQueue = []; closePop(); },
    /* 친구 고르기: 카드를 누르면 고르기만, [확인]에서 이름과 함께 정함 */
    pickChar: function (el) {
      var c = PT.screens.charselect;
      if (c.sel !== el.dataset.id) { c.sel = el.dataset.id; c.draft = null; }
      PT.rerender();
      var f = document.getElementById('csname'); if (f && matchMedia('(pointer:fine)').matches) f.focus();
    },
    csReset: function () { var c = PT.screens.charselect; c.draft = ''; PT.rerender(); },
    charOk: function () {
      var S = PT.S, c = PT.screens.charselect, first = !S.character, id = c.sel || 'vidi', changed = S.character !== id;
      if (c.draft != null) PT.setName(id, c.draft);
      S.character = id; PT.screens.tv.spriteSig = null;
      var n = PT.charName();
      c.sel = null; c.draft = null;
      PT.go('tv');
      if (first && !S.flags.tour) setTimeout(PT.startTour, 2200);
      PT.say(first || changed ? '안녕! 나는 ' + n + PT.josa(n, '이야', '야') + '. ' + (first ? '앞으로 잘 부탁해.' : '이제 내가 같이 지낼게.') : n + PT.josa(n, '이', '') + '라고 불러 줘서 고마워!', 6);
    },
    charCancel: function () { var c = PT.screens.charselect; c.sel = null; c.draft = null; PT.go('settings'); },
    dbgState: function (el) { PT.R.forceState = el.dataset.v; PT.screens.tv.spriteSig = null; PT.rerender(); },
    invite: function (el) { PT.answerInvite(el.dataset.v === '1'); PT.screens.tv.update(); },
    libTab: function (el) { PT.screens.library.tab = el.dataset.v; PT.screens.library.propsOpen = false; PT.rerender(true); },
    pickTape: function (el) { var L = PT.screens.library; if (!L.propsOpen) PT.ui.animNext = true; L.sel = el.dataset.id; L.propsOpen = true; PT.rerender(); },
    shopPreview: function (el) { var s = PT.screens.shop; if (!s.preview) PT.ui.animNext = true; s.preview = { id: el.dataset.id, cat: el.dataset.cat }; PT.rerender(); },
    shopPreviewClose: function () { PT.screens.shop.preview = null; PT.rerender(); },
    libProps: function () { var L = PT.screens.library; L.propsOpen = !L.propsOpen; if (L.propsOpen) PT.ui.animNext = true; if (L.tab !== 'shelf') { L.tab = 'shelf'; L.propsOpen = true; } PT.rerender(); },
    playTape: function (el) { var id = el.dataset.id; if (!(PT.S.vcr.tape === id && PT.S.vcr.mode !== 'stop')) PT.playTape(id, 'manual'); PT.go('tv'); },
    buyTape: function (el) {
      var t = PT.tapeById(el.dataset.id), pr = PT.price(t.unlock);
      if (PT.owns(t.id) || !PT.spend(pr)) return;
      PT.grantTape(t.id); PT.rerender();
    },
    editTape: function (el) { PT.screens.newtape.open(el.dataset.id); },
    playRoutine: function (el) {
      var v = PT.S.vcr;
      if (v.routine && v.routine.id === el.dataset.id && v.mode !== 'stop') { PT.vhs.stop(); PT.rerender(); return; }
      PT.playRoutine(el.dataset.id, 'routine'); PT.go('tv');
    },
    editRoutine: function (el) { PT.screens.routine.open(el.dataset.id); },
    /* 자동 재생 */
    schedEnable: function (el) { PT.S.schedule.enabled = el.dataset.v === '1'; if (PT.S.schedule.enabled) PT.backToSchedule(); PT.rerender(); },
    schedPolicy: function (el) { PT.S.schedule.policy = el.dataset.v; PT.rerender(); },
    schedView: function (el) { PT.screens.library.schedDay = +el.dataset.v; PT.rerender(); },
    schedOn: function (el) { var e = entry(el.dataset.id); e.on = !e.on; PT.rerender(); },
    schedDay: function (el) { var e = entry(el.dataset.id), dd = +el.dataset.d, i = e.days.indexOf(dd); if (i >= 0) e.days.splice(i, 1); else e.days.push(dd); PT.rerender(); },
    schedDel: function (el) { PT.S.schedule.entries = PT.S.schedule.entries.filter(function (e) { return e.id !== el.dataset.id; }); PT.rerender(); },
    schedAdd: function (el) { PT.S.schedule.entries.push({ id: PT.uid(), on: true, time: '21:00', target: '01', days: [+el.dataset.d], note: '' }); PT.rerender(); },
    schedReset: function () { if (!confirm('자동 재생 일정을 기본값으로 되돌릴까요?')) return; PT.S.schedule.entries = PT.DEFAULT_SCHEDULE.map(function (e) { return Object.assign({ id: PT.uid(), on: true }, e); }); PT.rerender(); },
    backToSchedule: function () { PT.backToSchedule(); PT.go('tv'); },
    /* 나만의 테이프 */
    ntAct: function (el) { var x = PT.screens.newtape.draft, i = x.acts.indexOf(el.dataset.v); if (i >= 0) { if (x.acts.length > 1) x.acts.splice(i, 1); } else x.acts.push(el.dataset.v); PT.rerender(); },
    ntRoom: function (el) { PT.screens.newtape.draft.room = el.dataset.v; PT.rerender(); },
    ntDur: function (el) { var x = PT.screens.newtape.draft; if (el.dataset.v === 'inf') x.inf = true; else { x.inf = false; x.dur = +el.dataset.v; } PT.rerender(); },
    ntDays: function (el) { var x = PT.screens.newtape.draft, v = el.dataset.v.split(',').map(Number); var same = v.length === x.days.length && v.every(function (n) { return x.days.indexOf(n) >= 0; }); x.days = same ? [] : v; PT.rerender(); },
    ntDay: function (el) { var x = PT.screens.newtape.draft, dd = +el.dataset.v, i = x.days.indexOf(dd); if (i >= 0) x.days.splice(i, 1); else x.days.push(dd); PT.rerender(); },
    ntColor: function (el) { PT.screens.newtape.draft.color = el.dataset.v; PT.rerender(); },
    ntOpt: function (el) { PT.screens.newtape.draft[el.dataset.k] = el.dataset.v === '1'; if (el.dataset.k === 'notify' && el.dataset.v === '1') askNotify(); PT.rerender(); },
    ntSave: function () { saveCustom(); },
    ntDelete: function () {
      var x = PT.screens.newtape.draft;
      if (!confirm('「' + x.name + '」 테이프를 버릴까요? 되돌릴 수 없어요.')) return;
      PT.S.custom = PT.S.custom.filter(function (c) { return c.id !== x.id; });
      PT.S.schedule.entries = PT.S.schedule.entries.filter(function (e) { return e.target !== x.id; });
      if (PT.S.vcr.tape === x.id) PT.playTape('01', 'manual');
      PT.screens.library.sel = '01'; PT.go('library');
    },
    /* 루틴 */
    reAdd: function () { var r = PT.screens.routine.draft; r.steps.push({ tape: '01', min: 30 }); PT.rerender(); },
    reDel: function (el) { var r = PT.screens.routine.draft; r.steps.splice(+el.dataset.i, 1); PT.rerender(); },
    reMove: function (el) { var r = PT.screens.routine.draft, i = +el.dataset.i, j = i + (+el.dataset.v); if (j < 0 || j >= r.steps.length) return; var t = r.steps[i]; r.steps[i] = r.steps[j]; r.steps[j] = t; PT.rerender(); },
    reSave: function () {
      var r = PT.screens.routine.draft;
      if (!r.steps.length) { PT.toast('테이프를 하나 이상 넣어 주세요'); return; }
      if (!r.id) { r.id = PT.uid(); PT.S.routines.push(r); }
      else PT.S.routines = PT.S.routines.map(function (x) { return x.id === r.id ? r : x; });
      PT.toast('루틴 「' + r.name + '」 저장'); PT.screens.library.tab = 'routine'; PT.go('library');
    },
    reDelete: function () {
      var r = PT.screens.routine.draft;
      if (!confirm('「' + r.name + '」 루틴을 지울까요?')) return;
      PT.S.routines = PT.S.routines.filter(function (x) { return x.id !== r.id; });
      PT.S.schedule.entries = PT.S.schedule.entries.filter(function (e) { return e.target !== 'R:' + r.id; });
      PT.screens.library.tab = 'routine'; PT.go('library');
    },
    /* 추억 */
    memTab: function (el) { var m = PT.screens.memories; m.tab = el.dataset.v; m.edit = false; m.playOpen = false; PT.rerender(true); },
    memClose: function () { var m = PT.screens.memories; m.playOpen = false; m.edit = false; PT.rerender(); },
    memPick: function (el) { var m = PT.screens.memories; if (!el.dataset.id) return; if (!m.playOpen || m.sel !== el.dataset.id) PT.ui.animNext = true; m.sel = el.dataset.id; m.pos = 0; m.playing = true; m.edit = false; m.playOpen = true; if (m.tab !== 'list' && m.tab !== 'fav') m.tab = 'list'; PT.rerender(); },
    memOpen: function (el) { var m = PT.screens.memories; m.tab = 'list'; m.filterTape = null; m.sel = el.dataset.id; m.pos = 0; m.playing = true; m.playOpen = true; PT.rerender(true); },
    memRew: function () { PT.screens.memories.pos = 0; PT.rerender(); },
    memPlay: function () { PT.screens.memories.playing = true; PT.rerender(); },
    memPause: function () { PT.screens.memories.playing = false; PT.rerender(); },
    memFav: function (el) { var m = memById(el.dataset.id); m.fav = !m.fav; PT.rerender(); },
    memEdit: function () { var m = PT.screens.memories; m.edit = !m.edit; PT.rerender(); },
    memClearFilter: function () { PT.screens.memories.filterTape = null; PT.rerender(); },
    memMonth: function (el) {
      var m = PT.screens.memories, k = m.month || PT.monthKey(PT.now()), y = +k.slice(0, 4), mo = +k.slice(5) - 1 + (+el.dataset.v);
      var dd = new Date(y, mo, 1); m.month = PT.monthKey(dd.getTime()); PT.rerender();
    },
    memShare: function (el) { shareImage(memById(el.dataset.id)); },
    openLetter: function (el) {
      var l = PT.S.letters.filter(function (x) { return x.id === el.dataset.id; })[0];
      l.read = true;
      modal(PT.ui.win({ title: PT.esc(l.title) + '.txt - 메모장', btns: 'close', body: '<div class="wbody"><div class="notepad">' + PT.esc(PT.nm(l.body)) + '\n\n— ' + PT.esc(PT.charName()) + '</div><div class="btnrow"><button class="btn95 focus" data-act="closeModal">확인</button></div></div>' }));
    },
    closeModal: function () { var m = document.querySelector('.modal'); if (m) m.remove(); if (!MINI) PT.rerender(); },
    /* 설정 */
    lifeMode: function (el) { PT.screens.settings.mode = el.dataset.v; PT.rerender(); },
    lifeOff: function (el) { var L = PT.S.life[PT.screens.settings.mode]; L.work = null; L.off = null; PT.rerender(); },
    lifeOn: function (el) { var L = PT.S.life[PT.screens.settings.mode]; if (el.dataset.k === 'work' || el.dataset.k === 'off') { L.work = '09:00'; L.off = '18:00'; } else L[el.dataset.k] = el.dataset.k === 'wake' ? '08:00' : '23:00'; PT.rerender(); },
    opt: function (el) {
      var k = el.dataset.k, on = el.dataset.v === '1';
      PT.S.opts[k] = on;
      if (k === 'notify' && on) askNotify();
      if (k === 'weather') { if (on) PT.fetchWeather(); else { PT.S.weather = null; if (PT.S.vcr.source === 'cond') PT.backToSchedule(); } }
      if (k === 'sound' || k === 'beep') PT.audio();
      PT.ambient();
      PT.rerender();
    },
    miniTV: function () {
      var w = window.open(location.pathname + '?mini=1#tv', 'pockettv-mini', 'width=380,height=330,menubar=no,toolbar=no,location=no,status=no');
      if (!w) PT.toast('팝업이 막혔어요. 브라우저에서 팝업을 허용해 주세요');
    },
    export: function () {
      var blob = new Blob([JSON.stringify(PT.S)], { type: 'application/json' });
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'pockettv-backup-' + PT.dateKey(PT.now()) + '.json'; a.click();
    },
    import: function () {
      var inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'application/json';
      inp.onchange = function () {
        var f = inp.files[0]; if (!f) return;
        f.text().then(function (txt) {
          try { var o = JSON.parse(txt); if (!o.created || !o.vcr) throw 0; PT.resetting = true; localStorage.setItem('pockettv.v1', txt); location.reload(); } catch (e) { PT.toast('포켓티비 백업 파일이 아니에요'); }
        });
      };
      inp.click();
    },
    cloudLogin: function () { PT.cloud.login(); },
    cloudLogout: function () { PT.cloud.logout(); PT.toast('로그아웃했어요. 이제 이 기기에만 저장돼요'); PT.rerender(); },
    cloudSync: function () { PT.cloud.syncNow(); },
    cloudUse: function (el) { PT.cloud.choose(el.dataset.k); },
    cloudCancel: function () { PT.cloud.logout(); PT.rerender(); },
    resetAll: function () { if (confirm('모모와의 모든 기록이 지워져요. 정말 처음부터 시작할까요?')) PT.reset(); },
    dbg: function (el) {
      var v = el.dataset.v, S = PT.S;
      if (v === 'h1') PT.setOffset(PT.clockOffset + 3600000);
      if (v === 'm10') PT.setOffset(PT.clockOffset + 600000);
      if (v === 'd1') PT.setOffset(PT.clockOffset + PT.DAY);
      if (v === 'd7') PT.setOffset(PT.clockOffset + 7 * PT.DAY);
      if (v === 'reset') PT.setOffset(0);
      if (v === 'coin') S.coins += 500;
      if (v === 'bc') PT.startBroadcast();
      if (v === 'invite') PT.R.invite = { kind: Math.random() < 0.5 ? 'gift' : 'play', line: '저기… 나랑 놀자! 줄 것도 있어.', until: PT.now() + 30000 };
      if (v === 'rain') { S.opts.weather = true; S.weather = S.weather && S.weather.rain ? { rain: false, snow: false, desc: '맑음', temp: 12 } : { rain: true, snow: false, desc: '비', temp: 9 }; PT.weatherTick(); }
      if (v === 'bug') { S.bugs.push({ id: PT.uid(), t: PT.now(), x: 16 + Math.floor(Math.random() * 280) }); }
      if (v === 'sick') { S.sick = true; S.sickSince = PT.now(); }
      if (v === 'bugs-age') { if (!S.bugs.length) S.bugs.push({ id: PT.uid(), t: PT.now(), x: 120 }); S.bugs[0].t = PT.now() - (PT.CARE_CFG.sickAfterMin + 1) * 60000; }
      if (v === 'away') { S.lastSeen = PT.now() - 3 * PT.DAY; PT.catchUp(); }
      PT.tick(0); PT.rerender();
    },
    /* 상점 */
    shopCat: function (el) { PT.screens.shop.cat = el.dataset.v; PT.screens.shop.preview = null; PT.rerender(true); },
    buy: function (el) {
      var S = PT.S, cat = el.dataset.cat, it = PT.itemDef(el.dataset.id), pr = PT.price(it);
      if (!PT.spend(pr)) return;
      if (cat === 'furniture') {
        S.furniture.push(it.id); PT.decor();
        if (PT.autoPlace(it.id)) PT.say('우와, ' + it.name + '! 집이 더 좋아졌어.', 4);
        else PT.toast('놓을 빈 칸이 없어서 ' + it.name + PT.josa(it.name, '은', '는') + ' 보관함에 넣었어요. TV → 더 보기 → 꾸미기에서 바꿀 수 있어요');
        PT.screens.tv.room = null;
      }
      else if (cat === 'outfit') { S.outfits.push(it.id); S.outfit = it.id; PT.say(it.name + ' 입어 볼게!', 4); }
      else if (cat === 'frame') { S.frames.push(it.id); S.frame = it.id; }
      else S.inventory[it.id] = (S.inventory[it.id] || 0) + 1;
      PT.toast(it.name + ' 샀어요');
      PT.rerender();
    },
    useFrame: function (el) { PT.S.frame = el.dataset.id; PT.rerender(); },
    useItem: function (el) { PT.useItem(el.dataset.id); PT.go('tv'); }
  };
  function entry(id) { return PT.S.schedule.entries.filter(function (e) { return e.id === id; })[0]; }
  function memById(id) { return PT.S.memories.filter(function (m) { return m.id === id; })[0]; }
  function askNotify() { if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission(); }
  function modal(html) {
    var m = document.createElement('div'); m.className = 'modal'; m.innerHTML = PT.nm(html);
    /* 창의 × 단추도 모달을 닫게 */
    var x = m.querySelector('.wbtns .wbtn'); if (x && x.tagName === 'SPAN') x.outerHTML = '<button class="wbtn" data-act="closeModal" aria-label="닫기">×</button>';
    document.getElementById('device').appendChild(m);
  }

  function saveCustom() {
    var x = PT.screens.newtape.draft, S = PT.S;
    if (!x.name.trim()) { PT.toast('테이프 이름을 적어 주세요'); return; }
    var isNew = !x.id;
    var id = x.id || ('C' + (S.custom.length + 1 + Object.keys(S.flags).length % 7));
    while (isNew && PT.tapeById(id)) id = 'C' + Math.floor(Math.random() * 90 + 10);
    var trait = PT.ACTS[x.acts[0]] && PT.ACTS[x.acts[0]].trait;
    var t = { id: id, custom: true, name: x.name.trim(), kind: '커스텀', mode: x.inf ? 'infinite' : 'timed', dur: x.inf ? null : Math.max(1, +x.dur || 25), room: x.room, acts: x.acts.slice(), sound: x.sound,
      desc: '내가 만든 ' + (x.inf ? '' : x.dur + '분 ') + x.acts.map(function (a) { return PT.ACTS[a].label.split(' ').pop(); }).join('·') + ' 테이프', place: PT.PLACES[x.room], reward: x.inf ? '-' : '10코인', coins: x.inf ? 0 : 10, trait: trait,
      link: x.inf ? '자유' : '타이머', start: x.start.trim() || null, end: x.end.trim() || null, after: x.after, notify: x.notify, record: x.record, days: x.days.slice(), autoTime: x.autoTime, unlock: { t: 'custom' },
      label: { cls: 'l-cream', font: 'Kirang Haerang', size: 22, color: x.color, sleeve: '#1A1A2A', code: 'MY TAPE', bar: true } };
    if (isNew) S.custom.push(t); else S.custom = S.custom.map(function (c) { return c.id === id ? t : c; });
    /* 자동 재생 연결 */
    S.schedule.entries = S.schedule.entries.filter(function (e) { return e.from !== id; });
    if (x.autoTime) S.schedule.entries.push({ id: PT.uid(), on: true, time: x.autoTime, target: id, days: x.days.length ? x.days.slice() : [0, 1, 2, 3, 4, 5, 6], note: '나만의 테이프', from: id });
    PT.toast((isNew ? '새 테이프 ' : '') + '「' + t.name + '」 선반에 꽂았어요' + (x.autoTime ? ' · ' + x.autoTime + ' 자동 재생' : ''));
    if (isNew) PT.milestone('tape-' + id, { title: '새 테이프 「' + t.name + '」', how: '새 테이프 획득 자동 녹화', room: t.room, act: t.acts[0] });
    PT.screens.library.sel = id; PT.screens.library.tab = 'shelf'; PT.screens.newtape.draft = null;
    PT.go('library');
  }

  /* 입력 · 선택 변경 */
  var CH = {
    nt: function (el) {
      var x = PT.screens.newtape.draft, k = el.dataset.k;
      x[k] = k === 'dur' ? (+el.value || 25) : el.value;
      if (k === 'dur') x.inf = false;
      if (k === 'name') { var n = document.getElementById('nt-name'); if (n) n.textContent = el.value || '이름 없는 테이프'; return false; }
      return k !== 'start' && k !== 'end';
    },
    schedTime: function (el) { entry(el.dataset.id).time = el.value; PT.S.lastAutoKey = PT.currentEntry(PT.now()) ? PT.currentEntry(PT.now()).key : ''; return true; },
    schedTarget: function (el) { entry(el.dataset.id).target = el.value; return true; },
    reName: function (el) { PT.screens.routine.draft.name = el.value; return false; },
    reTape: function (el) { PT.screens.routine.draft.steps[+el.dataset.i].tape = el.value; return false; },
    reMin: function (el) { var v = parseInt(el.value, 10); PT.screens.routine.draft.steps[+el.dataset.i].min = v > 0 ? v : null; return false; },
    memTitle: function (el) { memById(el.dataset.id).title = el.value || '제목 없는 추억'; return false; },
    memMemo: function (el) { memById(el.dataset.id).memo = el.value; return false; },
    lifeTime: function (el) { PT.S.life[PT.screens.settings.mode][el.dataset.k] = el.value; PT.R.nextActAt = 0; return false; },
    csName: function (el) { PT.screens.charselect.draft = el.value; return false; },
    myName: function (el, e) {
      if (e && e.type === 'input') return false; /* 다 쓰고 나서(change) 저장 */
      var n = PT.setName(PT.charId(), el.value); PT.screens.tv.spriteSig = null; PT.toast('이제 ' + n + PT.josa(n, '이', '') + '라고 불러요'); return true;
    },
    bday: function (el) { var v = el.value.trim(); if (!v || /^\d{2}-\d{2}$/.test(v)) { PT.S.opts.bday = v; if (v) PT.toast('생일을 기억할게요: ' + v); } else PT.toast('MM-DD 형식으로 적어 주세요 (예: 03-14)'); return false; }
  };

  function onClick(e) {
    var a = e.target.closest('[data-act]'), g = e.target.closest('[data-go]');
    var toggler = a && (a.dataset.act === 'menu' || a.dataset.act === 'start');
    if (!toggler) closePops();
    /* 알림 팝업 안의 단추: 먼저 알림을 닫고 동작 → 그 동작의 대답이 새 알림으로 뜸 */
    var inPop = (a || g) && (a || g).closest('#popwin');
    if (inPop && !(a && a.disabled)) { if (a && a.dataset.act === 'popCloseAll') popQueue = []; closePop(); if (a && /^popClose/.test(a.dataset.act)) return; }
    if (g) { e.preventDefault(); PT.beep(440); PT.go(g.dataset.go); return; }
    if (a && A[a.dataset.act] && !a.disabled) { PT.audio && PT.S.opts.sound && PT.audio(); A[a.dataset.act](a); PT.save(); }
  }

  /* ── 알림 팝업: 대사·초대·방송·버그·아픔 같은 일이 생기면 바탕화면 아래쪽에 창으로 뜸 ── */
  var popTimer = null, popSerial = 0, popLevel = 0, popQueue = [], popLine = '', popKind = '';
  var POP_LEVEL = { say: 1, info: 2, bc: 2, bug: 3, invite: 3, sick: 4 };
  /* 알림을 닫으면 기다리던 다음 알림이 이어서 뜸 */
  function closePop() {
    clearTimeout(popTimer); popLevel = 0; popLine = ''; popKind = '';
    var box = document.getElementById('popwin'); if (box) { box.classList.remove('show'); box.innerHTML = ''; }
    var nx = nextPop(); if (nx) setTimeout(function () { showPop(nx); }, 160);
  }
  /* 기다리는 알림 줄: 오래 켜 두어도 끝없이 쌓이지 않게
     - 같은 종류는 가장 새 것 하나만 (버그 1마리, 2마리, 3마리… → 마지막 것만)
     - 5분 넘게 기다린 알림은 버림 (아픔 경고만 남김)
     - 최대 3개, 넘치면 덜 중요한 것부터 버림 */
  var QUEUE_MAX = 3, QUEUE_AGE = 5 * 60 * 1000;
  function queuePop(o) {
    o.at = Date.now();
    popQueue = popQueue.filter(function (q) { return q.line !== o.line && (o.kind === 'info' || q.kind !== o.kind); });
    popQueue.push(o);
    setTimeout(allBtn, 0);
    while (popQueue.length > QUEUE_MAX) {
      var low = 0;
      popQueue.forEach(function (q, i) { if ((POP_LEVEL[q.kind] || 1) < (POP_LEVEL[popQueue[low].kind] || 1)) low = i; });
      popQueue.splice(low, 1);
    }
  }
  /* 기다리는 알림이 있으면 [모두 닫기 (N)] 단추를 함께 보여 줌 */
  function allBtn() {
    var box = document.getElementById('popwin'); if (!box || !box.classList.contains('show')) return;
    var b = box.querySelector('[data-act="popCloseAll"]'), n = popQueue.length;
    if (!n) { if (b) b.remove(); return; }
    if (!b) {
      var row = box.querySelector('.btnrow');
      if (!row) { row = document.createElement('div'); row.className = 'btnrow'; box.querySelector('.popbody').appendChild(row); }
      b = document.createElement('button'); b.className = 'btn95'; b.dataset.act = 'popCloseAll'; row.appendChild(b);
    }
    b.textContent = '모두 닫기 (' + (n + 1) + ')';
  }
  function nextPop() {
    var now = Date.now();
    popQueue = popQueue.filter(function (q) { return q.kind === 'sick' || now - (q.at || now) < QUEUE_AGE; });
    /* 이미 고친 문제는 띄우지 않음 */
    popQueue = popQueue.filter(function (q) { return !(q.kind === 'bug' && !(PT.S.bugs && PT.S.bugs.length)) && !(q.kind === 'sick' && !PT.S.sick); });
    return popQueue.shift() || null;
  }
  PT.closePop = closePop;
  PT.showTip = function (line) { showPop({ kind: 'say', title: '알림', off: true, ico: PT.ui.info, line: line, sec: 5 }); };
  function showPop(o) {
    var box = document.getElementById('popwin');
    if (!box || MINI) return;
    var lv = POP_LEVEL[o.kind] || 1, showing = box.classList.contains('show');
    /* 같은 내용이 이미 떠 있거나 기다리는 중이면 겹쳐 띄우지 않음 */
    if (showing && popLine === o.line) return;
    if (popQueue.some(function (q) { return q.line === o.line; })) return;
    if (showing) {
      if (lv < popLevel) { if (o.kind !== 'say') queuePop(o); return; } /* 더 중요한 알림이 떠 있으면 줄 서서 기다림 */
      if (lv === popLevel && o.kind !== 'say' && popLevel >= 2) { if (popKind === o.kind && o.kind !== 'info') { /* 같은 종류면 새 내용으로 바꿔 띄움 */ } else { queuePop(o); return; } }
    }
    popSerial++; popLevel = lv; popLine = o.line; popKind = o.kind;
    var btns = (o.buttons || []).map(function (b, i) {
      var attr = b[1] === 'go' ? ' data-go="' + b[2] + '"' : ' data-act="' + b[1] + '"' + (b[2] ? ' data-k="' + b[2] + '"' : '') + (b[3] != null ? ' data-v="' + b[3] + '"' : '');
      return '<button class="btn95' + (i === 0 ? ' focus' : '') + '"' + attr + '>' + b[0] + '</button>';
    }).join('');
    if (!btns && o.kind === 'info') btns = '<button class="btn95 focus" data-act="popClose">확인</button>';
    box.innerHTML = PT.nm(PT.ui.win({ title: PT.esc(o.title), icon: o.icon || '#E83A7A', off: o.off, btns: 'close', cls: 'popwin', label: o.title, body:
      '<div class="wbody popbody" role="' + (lv >= 3 ? 'alertdialog' : 'status') + '"><div class="say">' + (o.ico || PT.ui.heart) + '<span>' + PT.esc(PT.nm(o.line)) + '</span></div>' + (btns ? '<div class="btnrow">' + btns + '</div>' : '') + '</div>' }))
      .replace('<span class="wbtn" aria-hidden="true">×</span>', '<button class="wbtn" data-act="popClose" aria-label="알림 닫기">×</button>');
    box.classList.remove('show'); void box.offsetWidth; box.classList.add('show');
    allBtn();
    clearTimeout(popTimer);
    if (o.sec) popTimer = setTimeout(closePop, o.sec * 1000);
  }
  /* ── 모든 안내 문구(전에는 위쪽 풍선 도움말)를 화면 가운데 알림 창으로.
        코인 획득처럼 자주 생기는 것만 작업 표시줄 코인 옆에 작은 글자로 ── */
  var WARN_RE = /부족|막혔|아니에요|못했|못 |쓸 수 없|없어요|없어서|적어 주세요|넣어 주세요|형식으로/;
  function alertTitle(msg) {
    if (/새 테이프/.test(msg)) return '새 테이프';
    if (/자동 녹화|추억 이미지/.test(msg)) return '추억';
    if (/친밀도/.test(msg)) return '축하해요';
    if (/편지/.test(msg)) return '새 편지';
    if (/자동 재생|루틴|REPEAT|FF는|테이프가 (아직 )?없어서|이어서 볼|비가 와요|선반에 꽂/.test(msg)) return '테이프';
    if (/샀어요|상점|간식|옷을/.test(msg)) return '상점';
    if (/설정|생일|불러요|날씨|팝업|백업/.test(msg)) return '설정';
    return '알림';
  }
  function coinFloat(text) {
    var dev = document.getElementById('device'); if (!dev) return;
    var el = document.createElement('div');
    el.className = 'coinfloat'; el.textContent = text;
    dev.appendChild(el);
    setTimeout(function () { el.remove(); }, 1800);
    var cc = document.querySelector('.sb-coin'), cn = document.getElementById('coins');
    if (cn) cn.textContent = PT.S.coins;
    if (cc) { cc.classList.remove('bump'); void cc.offsetWidth; cc.classList.add('bump'); }
  }
  PT.toast = function (msg) {
    msg = PT.nm(String(msg));
    var coin = msg.match(/^(.*?)\s*\+(\d+) 코인$/);
    if (coin) { coinFloat('+' + coin[2] + (coin[1] ? ' · ' + coin[1] : '')); PT.beep(880); return; }
    if (MINI) return;
    var warn = WARN_RE.test(msg);
    var o = { kind: 'info', title: warn ? '경고' : alertTitle(msg), off: false, icon: warn ? '#E8B93C' : '#A6CAF0', ico: warn ? PT.ui.warn : PT.ui.info, line: msg, sec: warn ? 4 : 3 };
    if (/편지/.test(msg)) { o.buttons = [['편지 보기', 'letters'], ['나중에', 'popClose']]; o.sec = 8; }
    /* 시작 마법사·친구 고르기 중엔 기다렸다가 TV에서 */
    if (cur === 'intro' || cur === 'charselect' || !cur) { queuePop(o); return; }
    showPop(o);
  };
  /* ── 사용 안내: 화면의 한 곳을 비추고 무엇을 하는 곳인지 설명 ── */
  var TOUR = [
    ['.tvplayer .screen-row', 'TV 속 친구', '모모는 이 TV 안에서 스스로 하루를 보내요. 앱을 꺼 둬도 시간은 계속 흘러요.'],
    ['.statbar', '상태 보기', '포만감·행복·에너지가 30 아래로 내려가면 막대가 빨갛게 변해요.'],
    ['#tv-icons', '돌보기', '먹이기, 청소하기, 불 끄기, 놀아주기를 바로 누를 수 있어요. 지금 필요한 돌봄은 아이콘이 깜빡여요. 수리하기는 아플 때만 써요.'],
    ['#tv-icons [data-k="rec"]', '녹화', '마음에 드는 순간에 누르면 추억으로 남아요. 아래 [추억]에서 다시 볼 수 있어요.'],
    ['#tv-icons [data-go="library"]', '테이프', '테이프를 바꾸면 모모가 그 테이프 속 하루를 보내요. 재생·멈춤·되감기는 TV 창 위쪽 [테이프] 메뉴에 있어요.'],
    ['#tv-icons [data-k="care"]', '더 보기', '쓰다듬기, 안아 주기, 간식, 씻기 같은 다른 돌봄과 자세한 상태가 있어요. TV 화면을 눌러도 열려요.'],
    ['.statbar .sb-coin', '코인', '돌봐 주기, 테이프 끝까지 보기, 매일 들르기로 코인이 모여요. 누르면 상점으로 가요.'],
    ['.taskbar [data-go="settings"]', '내 생활에 맞추기', '설정 → 생활 시간에 기상·출근·취침 시간을 넣으면 모모도 그 시간에 맞춰 움직여요.']
  ];
  var tourI = -1;
  PT.startTour = function () {
    closePops(); closePop();
    PT.screens.tv.careOpen = false;
    if (cur !== 'tv') PT.go('tv'); else PT.screens.tv.drawCare();
    tourI = 0;
    setTimeout(drawTour, 250);
  };
  function tourStep(d) { tourI = Math.max(0, tourI + d); if (tourI >= TOUR.length) endTour(); else drawTour(); }
  function endTour() {
    tourI = -1; PT.S.flags.tour = true; PT.save();
    var o = document.getElementById('tour'); if (o) o.remove();
  }
  function drawTour() {
    var old = document.getElementById('tour'); if (old) old.remove();
    if (tourI < 0) return;
    var step = TOUR[tourI], dev = document.getElementById('device'), el = document.querySelector(step[0]);
    if (!el) return tourStep(1);
    var dr = dev.getBoundingClientRect(), r = el.getBoundingClientRect(), pad = 4;
    var hole = { x: r.left - dr.left - pad, y: r.top - dr.top - pad, w: r.width + pad * 2, h: r.height + pad * 2 };
    var last = tourI === TOUR.length - 1;
    var box = document.createElement('div');
    box.id = 'tour';
    box.innerHTML = '<div class="tour-hole" style="left:' + hole.x + 'px;top:' + hole.y + 'px;width:' + hole.w + 'px;height:' + hole.h + 'px"></div>' +
      PT.ui.win({ title: '사용 방법 (' + (tourI + 1) + '/' + TOUR.length + ') - ' + step[1], icon: '#FFE45A', btns: 'close', cls: 'tour-tip', body:
        '<div class="wbody"><p class="para">' + PT.esc(PT.nm(step[2])) + '</p><div class="btnrow">' +
        (tourI > 0 ? '<button class="btn95" data-act="tourPrev">&lt; 이전</button>' : '') +
        '<button class="btn95 focus" data-act="tourNext">' + (last ? '시작하기' : '다음 &gt;') + '</button>' +
        (last ? '' : '<button class="btn95" data-act="tourEnd">건너뛰기</button>') + '</div></div>'  }).replace('<span class="wbtn" aria-hidden="true">×</span>', '<button class="wbtn" data-act="tourEnd" aria-label="안내 닫기">×</button>');
    dev.appendChild(box);
    /* 설명 창은 비춘 곳 아래에, 자리가 모자라면 위에 */
    var tip = box.querySelector('.tour-tip'), W = dr.width, tw = Math.min(320, W - 24);
    tip.style.width = tw + 'px';
    var th = tip.offsetHeight, below = hole.y + hole.h + 10, y = below + th <= dr.height - 8 ? below : Math.max(8, hole.y - th - 10);
    tip.style.left = Math.round(Math.min(Math.max(12, hole.x + hole.w / 2 - tw / 2), W - tw - 12)) + 'px';
    tip.style.top = Math.round(y) + 'px';
    var f = tip.querySelector('.focus'); if (f) f.focus();
  }
  window.addEventListener('resize', function () { if (tourI >= 0) drawTour(); });
  PT.onEvent = function (type, d) {
    var tvs = PT.screens.tv, name = PT.charName();
    /* 시작 화면을 먼저 보여 주고, 알림은 TV 화면에 들어간 다음에 띄움 (더 중요한 것 하나만 기억) */
    if (cur === 'intro' || cur === 'charselect' || !cur) {
      if (!heldPop || (POP_LEVEL[type] || 1) >= (POP_LEVEL[heldPop[0]] || 1)) heldPop = [type, d];
      return;
    }
    /* 돌보기 창이 열려 있으면 대사는 그 창 안에 보이므로 따로 띄우지 않음 */
    if (tvs.careOpen && cur === 'tv' && type !== 'sick') return;
    if (type === 'say') {
      if (cur === 'tv') { PT.screens.tv.update(); return; }
      showPop({ kind: 'say', title: name, line: d.line, sec: 3 });
    }
    else if (type === 'invite') {
      if (cur === 'tv') PT.screens.tv.update();
      showPop({ kind: 'invite', title: name, line: cur === 'tv' ? name + PT.josa(name, '이', '가') + ' 같이 놀고 싶어 해요.' : d.line, sec: 30, buttons: [['좋아', 'invite', '', 1], ['나중에', 'invite', '', 0]] });
    }
    else if (type === 'bc') showPop({ kind: 'bc', title: 'ON AIR · ' + d.title, icon: '#7A3FC8', line: d.line, sec: 12 });
    else if (type === 'bug') showPop({ kind: 'bug', title: '알림', off: true, ico: PT.ui.info, line: '노이즈 버그가 ' + d.n + '마리 생겼어요. 오래 두면 ' + name + PT.josa(name, '이', '가') + ' 아플 수 있어요.', sec: 12, buttons: [['청소하기', 'care', 'clean'], ['나중에', 'popClose']] });
    else if (type === 'sick') showPop({ kind: 'sick', title: '경고', ico: PT.ui.warn, line: d.line, sec: 0, buttons: [['수리하기', 'care', 'repair'], ['나중에', 'popClose']] });
  };
  function onChange(e) {
    var el = e.target.closest('[data-ch]');
    if (!el || !CH[el.dataset.ch]) return;
    var re = CH[el.dataset.ch](el, e);
    PT.save();
    if (re && e.type === 'change') PT.rerender();
  }

  /* ── 공유 이미지 (PNG) ── */
  function shareImage(m) {
    var c = document.createElement('canvas'), W = 360, H = 300; c.width = W * 2; c.height = H * 2;
    var x = c.getContext('2d'); x.scale(2, 2); x.imageSmoothingEnabled = false;
    var room = PT.ROOMS[m.room] || PT.ROOMS.home;
    x.fillStyle = '#F25AA3'; x.fillRect(0, 0, W, H);
    x.fillStyle = room.wall; x.fillRect(10, 10, W - 20, 200);
    x.fillStyle = room.floor; x.fillRect(10, 140, W - 20, 70);
    /* 캐릭터는 JSON 스프라이트를 칸 단위로 그대로 찍는다 (smoothing 끔) */
    var px = 4, rows = PT.SPR.characters[m.char || PT.charId()].happy, pal = PT.SPR.palette;
    var ox = Math.round(W / 2 - rows[0].length * px / 2), oy = 210 - rows.length * px;
    rows.forEach(function (row, r) { row.split('').forEach(function (k, ci) { if (k !== '.' && pal[k]) { x.fillStyle = pal[k]; x.fillRect(ox + ci * px, oy + r * px, px, px); } }); });
    x.fillStyle = '#1A2A6C'; x.fillRect(10, 218, W - 20, 72);
    x.fillStyle = '#FFFFFF'; x.font = '18px DotGothic16, sans-serif'; x.fillText(m.title, 22, 246);
    x.fillStyle = '#F5D300'; x.font = '12px DotGothic16, sans-serif'; x.fillText('POCKET TV · ' + PT.dateKey(m.t).replace(/-/g, '.') + ' · ' + m.how, 22, 270);
    x.fillStyle = '#FF9A3C'; x.font = '14px DotGothic16, monospace'; x.fillText('▶ PLAY', 22, 32);
    c.toBlob(function (b) {
      var file = new File([b], 'pockettv-' + m.no + '.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) navigator.share({ files: [file], title: m.title }).catch(function () {});
      else { var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = file.name; a.click(); PT.toast('추억 이미지를 저장했어요'); }
    });
  }

  /* ── 배경 소리 (Web Audio로 만든 환경음) ── */
  var amb = null;
  PT.ambient = function () {
    var S = PT.S, v = S.vcr, want = S.opts.sound && v.mode === 'play' ? (PT.tapeSound() || 'none') : 'none';
    if (amb && amb.key === want) return;
    if (amb) { amb.stop(); amb = null; }
    if (want === 'none') return;
    var ctx = PT.audio(); if (!ctx) return;
    var len = ctx.sampleRate * 2, buf = ctx.createBuffer(1, len, ctx.sampleRate), data = buf.getChannelData(0), last = 0;
    for (var i = 0; i < len; i++) { var w = Math.random() * 2 - 1; last = want === 'wind' || want === 'wave' || want === 'fire' ? (last + 0.02 * w) / 1.02 : w; data[i] = last * (want === 'wind' || want === 'wave' ? 3.5 : 1); }
    var src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
    var f = ctx.createBiquadFilter(), g = ctx.createGain();
    var cfg = { rain: ['highpass', 1200, 0.05], keys: ['bandpass', 2400, 0.012], cafe: ['bandpass', 600, 0.03], fire: ['lowpass', 900, 0.12], wind: ['lowpass', 500, 0.12], wave: ['lowpass', 700, 0.14], kitchen: ['bandpass', 1500, 0.02], night: ['highpass', 4000, 0.012], birds: ['highpass', 3000, 0.006], lullaby: ['lowpass', 300, 0.04], party: ['bandpass', 800, 0.02] }[want] || ['lowpass', 800, 0.03];
    f.type = cfg[0]; f.frequency.value = cfg[1]; g.gain.value = cfg[2];
    src.connect(f); f.connect(g); g.connect(ctx.destination); src.start();
    var timer = null;
    if (want === 'birds' || want === 'lullaby' || want === 'night') {
      timer = setInterval(function () {
        if (Math.random() < (want === 'birds' ? 0.4 : 0.6)) {
          var o = ctx.createOscillator(), og = ctx.createGain(), t0 = ctx.currentTime;
          var base = want === 'birds' ? 2400 + Math.random() * 1200 : want === 'night' ? 4200 : [392, 440, 494, 523, 587][Math.floor(Math.random() * 5)];
          o.type = want === 'lullaby' ? 'triangle' : 'sine'; o.frequency.setValueAtTime(base, t0);
          if (want === 'birds') o.frequency.exponentialRampToValueAtTime(base * 1.4, t0 + 0.12);
          og.gain.setValueAtTime(0.0001, t0); og.gain.exponentialRampToValueAtTime(want === 'lullaby' ? 0.05 : 0.02, t0 + 0.02); og.gain.exponentialRampToValueAtTime(0.0001, t0 + (want === 'lullaby' ? 0.8 : 0.15));
          o.connect(og); og.connect(ctx.destination); o.start(t0); o.stop(t0 + 1);
        }
      }, want === 'lullaby' ? 700 : 900);
    }
    amb = { key: want, stop: function () { try { src.stop(); } catch (e) { /* 이미 멈춤 */ } clearInterval(timer); } };
  };

  /* ── 미니 TV ── */
  function renderMini() {
    app.innerHTML = '<div class="desk">' + PT.ui.win({ titleId: 'tv-wtitle', title: '', icon: '#FFE45A', cls: 'mini', label: '미니 TV',
      body: PT.tvScreenHTML() + '<div class="statusbar"><span class="grow" id="tv-line"></span></div>' }) + '</div>' +
      '<div style="display:none"><span id="tv-invite"></span><div id="tv-cmds"></div><div id="tv-more"></div></div>';
    PT.screens.tv.room = null; PT.screens.tv.spriteSig = null;
  }

  /* ── 시작 ── */
  function boot() {
    app = document.getElementById('app');
    /* 스프라이트 JSON을 먼저 받고 시작한다 */
    PT.loadSprites().then(start).catch(function (e) {
      app.innerHTML = '<p class="raised note">캐릭터 그림(data/pockettv-sprites.json)을 불러오지 못했어요. serve.py로 실행했는지 확인해 주세요</p>';
      console.error(e);
    });
  }
  function start() {
    PT.load();
    if (MINI) document.body.classList.add('mini');
    PT.catchUp();
    PT.dailyTick();
    PT.schedTick(true);
    PT.checkUnlocks();
    if (PT.S.opts.weather) PT.fetchWeather();
    PT.setAct(PT.chooseAct());
    /* 브라우저가 저장 공간이 부족할 때 이 앱 데이터를 지우지 않게 요청 */
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {});
    if (!MINI) {
      PT.cloud.onChange = function () { if (cur === 'settings') PT.rerender(); };
      PT.cloud.onApply = function () { PT.setAct(PT.chooseAct()); PT.rerender(true); };
      PT.cloud.onAsk = function () { PT.ui.animNext = true; PT.screens.settings.tab = 'etc'; if (cur === 'settings') PT.rerender(); else PT.go('settings'); };
      PT.cloud.init();
      PT.talk.onChange = function () { PT.screens.tv.drawTalk(); };
      PT.music.onEnd = function () { if (cur === 'tv') PT.screens.tv.drawCmds(); };
    }
    PT.R.nextActAt = PT.now() + 8000;
    document.addEventListener('click', onClick);
    document.addEventListener('change', onChange);
    document.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.id === 'talk-in' && !e.isComposing) { e.preventDefault(); A.talkSend(); return; } if (e.key === 'Escape') { closePops(); closePop(); if (document.querySelector('.modal')) A.closeModal(); } });
    document.addEventListener('input', function (e) { var el = e.target.closest('[data-ch]'); if (el && el.tagName !== 'SELECT' && el.type !== 'time') onChange(e); });
    if (MINI) { renderMini(); applyTheme(); }
    else {
      var h = location.hash.slice(1);
      /* 앱을 열 때마다 시작 마법사가 첫 화면 (설정에서 끌 수 있음) */
      PT.go(PT.S.opts.intro || !PT.S.character ? 'intro' : (PT.screens[h] ? h : 'tv'));
    }
    var last = Date.now(), n = 0;
    setInterval(function () {
      var nowR = Date.now(), dt = Math.min(120, (nowR - last) / 1000); last = nowR;
      PT.tick(dt);
      n++;
      if (MINI || cur === 'tv') PT.screens.tv.update();
      else if (cur === 'memories') PT.screens.memories.tick();
      var c = document.getElementById('coins'); if (c) c.textContent = PT.S.coins;
      PT.updateStatbar();
      var c2 = document.getElementById('coins2'); if (c2) c2.textContent = PT.S.coins;
      var ck = document.getElementById('tray-clock'); if (ck) { var d = new Date(PT.now()); ck.textContent = PT.p2(d.getHours()) + ':' + PT.p2(d.getMinutes()); }
      if (n % 5 === 0) PT.save();
      if (n % 10 === 0) PT.ambient(); /* 밤낮이 바뀌면 배경 소리도 바뀜 */
      if (n % 1800 === 0 && PT.S.opts.weather) PT.fetchWeather();
    }, 1000);
    /* 다른 창(미니 TV)과 상태 공유 */
    window.addEventListener('storage', function (e) {
      if (e.key !== 'pockettv.v1' || !e.newValue) return;
      try { var o = JSON.parse(e.newValue); if (o.lastSeen > PT.S.lastSeen) { PT.S = o; } } catch (x) { /* 무시 */ }
    });
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') PT.save(); else { PT.load(); PT.catchUp(); } });
    window.addEventListener('beforeunload', PT.save);
    window.addEventListener('hashchange', function () { var h = location.hash.slice(1); if (PT.screens[h] && h !== cur) PT.go(h); });
    PT.save();
  }
  document.addEventListener('DOMContentLoaded', boot);
})();

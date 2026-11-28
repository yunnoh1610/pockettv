/* 포켓티비 — 클라우드 저장 (Firebase 구글 로그인 + Firestore)
   한 사람의 데이터는 saves/{uid} 문서 하나. 화면을 켜 둔 기기가 1분마다 올리고,
   다른 기기는 화면이 켜질 때 더 새 기록이 있으면 받아 온다. */
(function () {
  /* Firebase 콘솔 → 프로젝트 설정 → 내 앱(웹)의 설정값. 비어 있으면 클라우드 저장을 숨긴다 */
  PT.FIREBASE = {
    apiKey: 'AIzaSyA9gqayryrYrqfjUki6s95e9HQzw-6IcgI',
    authDomain: 'pockettv-d34e7.firebaseapp.com',
    projectId: 'pockettv-d34e7',
    storageBucket: 'pockettv-d34e7.firebasestorage.app',
    messagingSenderId: '561187749753',
    appId: '1:561187749753:web:6093a64e072e187dfbb9a8'
  };

  var SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';
  var META = 'pockettv.cloud';
  var C = PT.cloud = { status: 'off', email: '', lastSync: 0, busy: false, ask: null, err: '' };
  var auth = null, db = null, loading = null;

  function meta() { try { return JSON.parse(localStorage.getItem(META)) || {}; } catch (e) { return {}; } }
  function setMeta(m) { localStorage.setItem(META, JSON.stringify(m)); }
  function changed() { if (C.onChange) C.onChange(); }
  function script(src) {
    return new Promise(function (ok, no) { var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  }
  var ERRORS = [
    [/unauthorized-domain/, '이 주소가 Firebase 로그인 허용 목록에 없어요'],
    [/permission-denied/, '클라우드 보안 규칙이 저장을 막았어요'],
    [/unavailable|network/, '인터넷에 연결되면 다시 맞춰요'],
    [/popup|redirect/, '로그인 창을 열지 못했어요. 다시 눌러 주세요']
  ];
  function fail(e) {
    console.warn('cloud', e);
    var code = (e && (e.code || e.message)) || '';
    var hit = ERRORS.filter(function (x) { return x[0].test(code); })[0];
    C.busy = false; C.err = hit ? hit[1] : '클라우드 저장 중에 문제가 생겼어요';
    changed();
  }

  function loadSDK() {
    if (loading) return loading;
    loading = script(SDK + 'firebase-app-compat.js')
      .then(function () { return Promise.all([script(SDK + 'firebase-auth-compat.js'), script(SDK + 'firebase-firestore-compat.js')]); })
      .then(function () {
        firebase.initializeApp(PT.FIREBASE);
        auth = firebase.auth(); db = firebase.firestore();
        auth.onAuthStateChanged(onUser);
        return auth.getRedirectResult().catch(fail);
      });
    loading.catch(function () {
      loading = null; C.status = 'out';
      C.err = '클라우드에 연결하지 못했어요. 인터넷 연결을 확인해 주세요'; changed();
    });
    return loading;
  }

  /* 비교 창에 보여 줄 요약 */
  C.summary = function (S) {
    var m = PT.charMeta(S.character), names = S.names || {};
    var a = new Date(S.created); a.setHours(0, 0, 0, 0);
    var b = new Date(PT.now()); b.setHours(0, 0, 0, 0);
    return { name: S.character ? (names[m.id] || m.name) : '(아직 없음)', days: Math.round((b - a) / PT.DAY) + 1, mem: (S.memories || []).length, coins: S.coins || 0, at: S.lastSeen || 0 };
  };
  /* 막 시작해서 잃을 게 없는 기록이면 묻지 않고 클라우드 기록을 받는다 */
  function isFresh(S) { return !S.character || ((S.memories || []).length === 0 && C.summary(S).days <= 1); }

  function onUser(u) {
    if (!u) { C.status = 'out'; C.email = ''; C.busy = false; changed(); return; }
    C.status = 'in'; C.email = u.email || ''; C.err = '';
    var m = meta();
    if (m.uid !== u.uid) { m = { uid: u.uid, dev: m.dev }; setMeta(m); } /* 다른 계정이면 처음 로그인처럼 */
    pull();
  }
  function ref() { return db.collection('saves').doc(auth.currentUser.uid); }

  function pull() {
    if (!auth || !auth.currentUser || C.ask) return Promise.resolve();
    C.busy = true; changed();
    return ref().get().then(function (d) {
      C.busy = false;
      if (!d.exists) return push(true);
      var doc = d.data(), m = meta(), incoming;
      if (doc.at === m.rev) { C.lastSync = doc.at; C.err = ''; changed(); return; }
      try { incoming = JSON.parse(doc.data); } catch (e) { return fail(e); }
      if (m.rev == null && !isFresh(PT.S)) {
        C.ask = { cloud: C.summary(incoming), local: C.summary(PT.S), doc: doc };
        changed(); if (C.onAsk) C.onAsk();
        return;
      }
      apply(doc);
      PT.toast('다른 기기의 기록을 불러왔어요');
    }).catch(fail);
  }
  function apply(doc) {
    localStorage.setItem('pockettv.v1', doc.data);
    var m = meta(); m.rev = doc.at; setMeta(m);
    C.lastSync = doc.at; C.ask = null; C.err = '';
    PT.load(); PT.catchUp();
    if (C.onApply) C.onApply();
    changed();
  }
  /* 다른 기기가 그사이 올렸으면 덮어쓰지 않고 그 기록을 받아 온다 (force: 이 기기 기록으로 덮어쓰기) */
  function push(force) {
    if (!auth || !auth.currentUser || C.ask) return Promise.resolve();
    PT.save();
    var m = meta(), r = ref(), at = Date.now(), data = JSON.stringify(PT.S);
    return db.runTransaction(function (tx) {
      return tx.get(r).then(function (d) {
        if (d.exists && d.data().at !== m.rev && !force) throw { stale: true };
        tx.set(r, { data: data, at: at, dev: m.dev || '', v: 1 });
      });
    }).then(function () {
      var m2 = meta(); m2.rev = at; setMeta(m2);
      C.lastSync = at; C.err = ''; changed();
    }).catch(function (e) { if (e && e.stale) return pull(); fail(e); });
  }

  C.login = function () {
    if (!auth) { loadSDK(); C.err = '연결 준비 중이에요. 잠시 후 다시 눌러 주세요'; changed(); return; }
    C.err = '';
    var p = new firebase.auth.GoogleAuthProvider();
    p.setCustomParameters({ prompt: 'select_account' });
    /* 팝업이 막히는 환경(일부 설치형 앱)에서는 페이지 이동 방식으로 */
    auth.signInWithPopup(p).catch(function (e) {
      var code = e.code || '';
      if (/popup-closed-by-user|cancelled-popup/.test(code)) return;
      if (/popup-blocked|operation-not-supported|web-storage-unsupported/.test(code)) return auth.signInWithRedirect(p).catch(fail);
      fail(e);
    });
  };
  C.logout = function () {
    var m = meta(); setMeta({ dev: m.dev });
    C.ask = null; C.lastSync = 0; C.err = '';
    if (auth) auth.signOut();
  };
  C.choose = function (which) {
    var a = C.ask; if (!a) return;
    C.ask = null;
    if (which === 'cloud') { apply(a.doc); PT.toast('클라우드 기록으로 바꿨어요'); }
    else push(true);
    changed();
  };
  C.syncNow = function () { if (C.status === 'in') pull().then(function () { return push(); }); };

  C.init = function () {
    if (!PT.FIREBASE || !PT.FIREBASE.apiKey) return;
    C.status = 'loading';
    var m = meta(); if (!m.dev) { m.dev = PT.uid(); setMeta(m); }
    setTimeout(loadSDK, m.uid ? 0 : 2500); /* 로그인한 적 없으면 앱이 다 뜬 뒤에 천천히 */
    setInterval(function () { if (document.visibilityState === 'visible' && C.status === 'in' && !C.busy) push(); }, 60000);
    document.addEventListener('visibilitychange', function () {
      if (C.status !== 'in') return;
      if (document.visibilityState === 'hidden') push(); else pull();
    });
  };
})();

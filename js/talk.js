/* 포켓티비 — 말걸기: 친구와 진짜로 대화 (Firebase AI Logic의 Gemini)
   AI가 꺼져 있거나 인터넷이 없으면 정해 둔 혼잣말로 대신 대답한다. */
(function () {
  var BASE = 'https://www.gstatic.com/firebasejs/13.4.0/';
  /* 앞에서부터 써 보고, 없는 모델이면 다음 것으로 */
  var MODELS = ['gemini-3.5-flash-lite', 'gemini-3-flash', 'gemini-2.5-flash-lite', 'gemini-2.5-flash'];
  var RECAPTCHA = '6LeCvzcuAAAAAO_2xUzXJyfmNIxsz9IXXD1INLyG'; /* reCAPTCHA Enterprise 키 ID (공개 값) */
  var DAILY = 60; /* 하루 대화 수 제한 (무료 한도 보호) */
  var T = PT.talk = { busy: false, err: '' };
  var ai = null, mi = 0, loading = null;

  function load() {
    if (ai) return Promise.resolve();
    if (loading) return loading;
    loading = Promise.all([import(BASE + 'firebase-app.js'), import(BASE + 'firebase-ai.js'), import(BASE + 'firebase-app-check.js')]).then(function (m) {
      var app = m[0].initializeApp(PT.FIREBASE, 'pt-talk');
      /* App Check: 이 앱에서 온 요청만 AI를 쓸 수 있게 (reCAPTCHA Enterprise, 등록 도메인 yunnoh1610.github.io) */
      m[2].initializeAppCheck(app, { provider: new m[2].ReCaptchaEnterpriseProvider(RECAPTCHA), isTokenAutoRefreshEnabled: true });
      ai = { mod: m[1], inst: m[1].getAI(app, { backend: new m[1].GoogleAIBackend() }) };
    });
    loading.catch(function () { loading = null; });
    return loading;
  }
  T.log = function () { var S = PT.S; if (!S.talkLog) S.talkLog = []; return S.talkLog; };

  function persona() {
    var S = PT.S, st = S.stats, meta = PT.charMeta(), name = PT.charName(), d = new Date(PT.now());
    var act = (PT.ACTS[S.life2.act] || {}).label || '쉬는 중';
    var mood = PT.stateLabel(PT.charState()).split(' - ')[1] || '';
    return '너는 \'포켓티비\'라는 앱의 작은 TV 화면 속에서 사는 캐릭터 \'' + name + '\'야. ' +
      '정체: ' + meta.motif + '. 특징: ' + meta.desc + '. ' +
      '대화 상대는 너를 돌봐 주는 친구야. ' +
      '규칙: 한국어 반말로, 다정하고 귀엽게, 1~2문장(60자 안쪽)으로 짧게 대답해. 이모지는 쓰지 말고 ~ … ♪ 정도만 써. ' +
      'TV 속 캐릭터로서 대답하고, 위험하거나 어른스러운 이야기는 부드럽게 다른 이야기로 돌려. ' +
      '지금 상태 — 시각 ' + PT.p2(d.getHours()) + ':' + PT.p2(d.getMinutes()) + ', 하는 일: ' + act + ', 기분: ' + mood +
      ', 배: ' + (st.full < 25 ? '많이 배고픔' : st.full < 45 ? '조금 배고픔' : '든든함') +
      ', 기운: ' + (st.energy < 25 ? '많이 졸림' : st.energy < 45 ? '조금 피곤함' : '쌩쌩함') +
      ', 마음: ' + (st.happy < 30 ? '외롭고 심심함' : st.happy < 55 ? '조금 심심함' : '즐거움') +
      (S.sick ? ', 몸이 아파서 수리가 필요함' : '') + (S.bugs && S.bugs.length ? ', 몸에 노이즈 버그가 붙어 찝찝함' : '') +
      ', 함께한 지 ' + PT.daysTogether() + '일. 이 상태를 대답에 자연스럽게 드러내.';
  }
  /* 지난 대화: user로 시작하고 번갈아 나와야 함 */
  function history() {
    var h = [];
    T.log().slice(-13, -1).forEach(function (m) {
      var role = m.me ? 'user' : 'model';
      if (!h.length && role !== 'user') return;
      if (h.length && h[h.length - 1].role === role) return;
      h.push({ role: role, parts: [{ text: m.me || m.it }] });
    });
    if (h.length && h[h.length - 1].role === 'user') h.pop();
    return h;
  }
  function ask(text) {
    var model = ai.mod.getGenerativeModel(ai.inst, { model: MODELS[mi], systemInstruction: persona(), generationConfig: { maxOutputTokens: 160, temperature: 0.9 } });
    return model.startChat({ history: history() }).sendMessage(text).then(function (r) { return r.response.text(); })
      .catch(function (e) {
        if (/not.?found|404|is not supported|unsupported model/i.test(String(e && e.message)) && mi < MODELS.length - 1) { mi++; return ask(text); }
        throw e;
      });
  }
  function why(e) {
    var s = String((e && (e.code || '')) + ' ' + (e && e.message || ''));
    if (/api-not-enabled|has not been used|is disabled|SERVICE_DISABLED|PERMISSION_DENIED|403/i.test(s)) return 'AI 대화가 아직 켜지지 않았어요 (Firebase AI Logic)';
    if (/app.?check/i.test(s)) return 'AI 대화가 보안 설정(App Check) 때문에 막혔어요'
    if (/quota|429|RESOURCE_EXHAUSTED/i.test(s)) return '오늘 AI 대화 한도를 다 썼어요. 잠시 뒤에 다시 해 보세요';
    if (/fetch|network|Failed to/i.test(s) || !navigator.onLine) return '인터넷이 연결되지 않아서 혼잣말로 대답해요';
    return 'AI 대답을 받지 못했어요';
  }
  function reply(text) {
    var line = String(text || '').replace(/\s+/g, ' ').trim().slice(0, 140) || '음… 뭐라고 할지 모르겠어.';
    var log = T.log();
    log.push({ it: line, t: Date.now() });
    while (log.length > 30) log.shift();
    T.busy = false;
    PT.say(line, 7);
    if (T.onChange) T.onChange();
  }

  T.send = function (text) {
    text = String(text || '').replace(/\s+/g, ' ').trim().slice(0, 100);
    if (!text || T.busy) return;
    var S = PT.S, today = PT.dateKey(PT.now());
    if (!S.talkDay || S.talkDay.d !== today) S.talkDay = { d: today, n: 0 };
    T.log().push({ me: text, t: Date.now() });
    T.busy = true; T.err = '';
    if (T.onChange) T.onChange();
    if (S.talkDay.n === 0 || S.talkDay.n % 5 === 0) PT.addIntimacy(1);
    if (S.talkDay.n >= DAILY) { setTimeout(function () { reply('오늘은 이야기를 많이 해서 목이 아파… 내일 또 얘기하자.'); }, 600); return; }
    S.talkDay.n++;
    if (!PT.FIREBASE) { setTimeout(function () { reply(PT.nm(PT.talkLine())); }, 600); return; }
    load().then(function () { return ask(text); }).then(reply).catch(function (e) {
      console.warn('talk', e);
      /* 원인을 알 수 있게 짧은 오류 코드도 함께 */
      var code = String((e && (e.code || e.name)) || '') + ' ' + String((e && e.message) || e || '').replace(/^.*?\(([^)]+)\)\.?\s*$/, '$1').slice(0, 60);
      T.err = why(e) + ' [' + code.trim() + ']';
      reply(PT.nm(PT.talkLine()));
    });
  };
  T.warm = function () { if (PT.FIREBASE) load().catch(function () {}); };
})();

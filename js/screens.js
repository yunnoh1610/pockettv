/* 포켓티비 — 화면들 (윈도우 98 데스크톱 디자인) */
(function () {
  PT.screens = PT.screens || {};
  var esc = PT.esc;
  var DOW = ['일', '월', '화', '수', '목', '금', '토'];

  /* ── 픽셀 아이콘 ─────────────────────────── */
  function svg(w, h, vw, vh, rects, label) {
    return '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + vw + ' ' + vh + '" shape-rendering="crispEdges"' + (label ? ' role="img" aria-label="' + label + '"' : ' aria-hidden="true"') + '>' +
      rects.map(function (r) { return '<rect x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + r[3] + '" fill="' + (r[4] || 'currentColor') + '"/>'; }).join('') + '</svg>';
  }
  function pix(rects, label) { return svg(14, 14, 7, 7, rects, label).replace('<svg', '<svg class="pix"'); }
  PT.PIX = {
    lock: pix([[2, 0, 3, 1], [1, 1, 1, 2], [5, 1, 1, 2], [0, 3, 7, 4]]),
    star: pix([[3, 0, 1, 2], [0, 2, 7, 1], [1, 3, 5, 1], [2, 4, 3, 1], [1, 5, 2, 1], [4, 5, 2, 1], [1, 6, 1, 1], [5, 6, 1, 1]], '즐겨찾기'),
    starO: pix([[3, 0, 1, 2], [0, 2, 3, 1], [4, 2, 3, 1], [1, 3, 1, 1], [5, 3, 1, 1], [2, 4, 1, 1], [4, 4, 1, 1], [1, 5, 2, 1], [4, 5, 2, 1], [1, 6, 1, 1], [5, 6, 1, 1]]),
    mail: pix([[0, 1, 7, 1], [0, 2, 1, 4], [6, 2, 1, 4], [0, 5, 7, 1], [1, 2, 1, 1], [5, 2, 1, 1], [2, 3, 1, 1], [4, 3, 1, 1], [3, 4, 1, 1]]),
    tv: pix([[1, 0, 1, 1], [5, 0, 1, 1], [2, 1, 1, 1], [4, 1, 1, 1], [0, 2, 7, 1], [0, 3, 1, 3], [6, 3, 1, 3], [0, 6, 7, 1], [2, 4, 3, 1]]),
    check: pix([[6, 1, 1, 1], [5, 2, 1, 1], [4, 3, 1, 1], [0, 3, 1, 1], [1, 4, 1, 1], [3, 4, 1, 1], [2, 5, 1, 1]], '완료')
  };
  var X = PT.PIX;
  var TAPEICO = svg(14, 12, 7, 6, [[0, 0, 7, 6, '#1A1A2A'], [1, 1, 5, 2, '#F7EED6'], [1, 4, 1, 1, '#CFCFDA'], [5, 4, 1, 1, '#CFCFDA']]);
  var HEART = function (c) { return svg(20, 18, 7, 6, [[1, 0, 2, 1, c], [4, 0, 2, 1, c], [0, 1, 7, 2, c], [1, 3, 5, 1, c], [2, 4, 3, 1, c], [3, 5, 1, 1, c], [1, 1, 1, 1, '#FFB8F0']]); };
  var INFO = svg(28, 28, 7, 7, [[2, 0, 3, 1, '#0A246A'], [1, 1, 5, 5, '#0A246A'], [0, 2, 7, 3, '#0A246A'], [2, 6, 3, 1, '#0A246A'], [3, 1, 1, 1, '#FFFFFF'], [3, 3, 1, 3, '#FFFFFF']]);
  var WARN = svg(16, 16, 7, 7, [[3, 0, 1, 1, '#000'], [2, 1, 3, 2, '#000'], [1, 3, 5, 2, '#000'], [0, 5, 7, 2, '#000'], [3, 1, 1, 1, '#FFE45A'], [2, 2, 3, 1, '#FFE45A'], [1, 4, 5, 1, '#FFE45A'], [1, 5, 5, 1, '#FFE45A'], [3, 2, 1, 2, '#000'], [3, 5, 1, 1, '#000']]);
  /* 바탕화면 아이콘 (9x9, 분홍 바탕) */
  function dico(rects) { return svg(34, 34, 9, 9, [[0, 0, 9, 9, '#FFB8F0'], [0, 0, 9, 1, '#FFFFFF']].concat(rects)); }
  var V = '#7A3FC8', RD = '#E83A7A';
  PT.DICON = {
    feed: dico([[3, 2, 3, 1, '#FFFFFF'], [2, 3, 5, 1, '#FFFFFF'], [4, 2, 1, 1, '#E0E0E0'], [1, 4, 7, 1, '#C0602A'], [2, 5, 5, 1, '#C0602A'], [3, 6, 3, 1, '#8A3E14']]),
    clean: dico([[4, 1, 1, 4, '#8A5A2B'], [3, 5, 3, 1, '#C0602A'], [2, 6, 5, 2, '#E8B93C'], [3, 7, 1, 1, '#C08A1C'], [5, 7, 1, 1, '#C08A1C']]),
    sleep: dico([[3, 1, 3, 1, '#E8B93C'], [2, 2, 2, 1, '#E8B93C'], [1, 3, 2, 3, '#E8B93C'], [2, 6, 2, 1, '#E8B93C'], [3, 7, 3, 1, '#E8B93C'], [6, 2, 1, 1, V], [7, 4, 1, 1, V]]),
    repair: dico([[5, 1, 1, 3, '#5A5A6A'], [7, 1, 1, 3, '#5A5A6A'], [6, 3, 1, 1, '#5A5A6A'], [5, 4, 2, 1, '#5A5A6A'], [4, 5, 2, 1, '#5A5A6A'], [3, 6, 2, 1, '#5A5A6A'], [2, 7, 2, 1, '#5A5A6A']]),
    ball: dico([[3, 1, 3, 1, RD], [2, 2, 5, 1, RD], [1, 3, 7, 1, RD], [1, 4, 7, 1, '#1A1A2A'], [1, 5, 7, 1, '#FFFFFF'], [2, 6, 5, 1, '#FFFFFF'], [3, 7, 3, 1, '#FFFFFF'], [4, 4, 1, 1, '#FFFFFF']]),
    more: dico([[1, 4, 1, 1, V], [4, 4, 1, 1, V], [7, 4, 1, 1, V]]),
    rew: dico([[1, 4, 1, 1, V], [2, 3, 1, 3, V], [3, 2, 1, 5, V], [4, 4, 1, 1, V], [5, 3, 1, 3, V], [6, 2, 1, 5, V]]),
    play: dico([[3, 2, 1, 5, V], [4, 3, 1, 3, V], [5, 4, 1, 1, V]]),
    pause: dico([[2, 2, 2, 5, V], [5, 2, 2, 5, V]]),
    stop: dico([[2, 2, 5, 5, V]]),
    rec: dico([[3, 2, 3, 5, RD], [2, 3, 5, 3, RD], [3, 3, 1, 1, '#FFFFFF']]),
    tape: dico([[1, 3, 7, 4, '#1A1A2A'], [2, 4, 5, 1, '#F7EED6'], [2, 6, 1, 1, '#CFCFDA'], [6, 6, 1, 1, '#CFCFDA']]),
    list: dico([[2, 2, 1, 1, RD], [4, 2, 3, 1, V], [2, 4, 1, 1, RD], [4, 4, 3, 1, V], [2, 6, 1, 1, RD], [4, 6, 3, 1, V]]),
    clock: dico([[3, 1, 3, 1, V], [2, 2, 1, 1, V], [6, 2, 1, 1, V], [1, 3, 1, 3, V], [7, 3, 1, 3, V], [2, 6, 1, 1, V], [6, 6, 1, 1, V], [3, 7, 3, 1, V], [4, 3, 1, 2, V], [5, 4, 1, 1, V]]),
    plus: dico([[4, 2, 1, 5, V], [2, 4, 5, 1, V]]),
    info: dico([[4, 2, 1, 1, '#0A246A'], [4, 4, 1, 3, '#0A246A'], [3, 6, 3, 1, '#0A246A']]),
    bag: dico([[3, 1, 3, 1, V], [3, 2, 1, 1, V], [5, 2, 1, 1, V], [2, 3, 5, 4, RD], [3, 4, 3, 1, '#FFFFFF']]),
    star: dico([[4, 1, 1, 2, '#E8B93C'], [1, 3, 7, 1, '#E8B93C'], [2, 4, 5, 1, '#E8B93C'], [3, 5, 3, 1, '#E8B93C'], [2, 6, 2, 1, '#E8B93C'], [5, 6, 2, 1, '#E8B93C']]),
    cal: dico([[1, 2, 7, 6, '#FFFFFF'], [1, 2, 7, 2, RD], [2, 1, 1, 2, V], [6, 1, 1, 2, V], [2, 5, 1, 1, V], [4, 5, 1, 1, V], [6, 5, 1, 1, V], [2, 6, 1, 1, V]]),
    chart: dico([[2, 5, 1, 2, V], [4, 3, 1, 4, V], [6, 2, 1, 5, RD], [1, 7, 7, 1, V]]),
    mail: dico([[1, 2, 7, 5, '#FFFFFF'], [1, 2, 1, 1, V], [2, 3, 1, 1, V], [3, 4, 3, 1, V], [6, 3, 1, 1, V], [7, 2, 1, 1, V], [1, 6, 7, 1, V]]),
    pic: dico([[1, 2, 7, 5, '#A6CAF0'], [2, 5, 2, 2, '#2EA84A'], [4, 4, 3, 3, '#2EA84A'], [5, 3, 1, 1, '#FFE45A']]),
    monitor: dico([[1, 1, 7, 5, V], [2, 2, 5, 3, '#A6CAF0'], [4, 6, 1, 1, V], [2, 7, 5, 1, V]]),
    antenna: dico([[2, 1, 1, 1, V], [6, 1, 1, 1, V], [3, 2, 1, 1, V], [5, 2, 1, 1, V], [4, 3, 1, 1, V], [2, 4, 5, 4, V], [3, 5, 3, 2, '#A6CAF0']]),
    face: dico([[2, 2, 5, 5, '#FFFFFF'], [3, 3, 1, 1, V], [5, 3, 1, 1, V], [3, 5, 3, 1, RD]]),
    gear: dico([[3, 1, 3, 1, V], [1, 3, 1, 3, V], [7, 3, 1, 3, V], [3, 7, 3, 1, V], [2, 2, 5, 5, V], [3, 3, 3, 3, '#FFB8F0'], [4, 4, 1, 1, V]]),
    tv: dico([[2, 1, 1, 1, V], [6, 1, 1, 1, V], [1, 2, 7, 5, V], [2, 3, 5, 3, '#A6CAF0'], [2, 7, 1, 1, V], [6, 7, 1, 1, V]]),
    disk: dico([[1, 1, 7, 7, '#2F6BFF'], [3, 1, 3, 2, '#FFFFFF'], [2, 5, 5, 2, '#FFFFFF']]),
    start: dico([[1, 1, 3, 3, RD], [5, 1, 3, 3, '#2EA84A'], [1, 5, 3, 3, '#2F6BFF'], [5, 5, 3, 3, '#E8B93C']]),
    care: dico([[2, 2, 2, 1, RD], [5, 2, 2, 1, RD], [1, 3, 7, 2, RD], [2, 5, 5, 1, RD], [3, 6, 3, 1, RD], [4, 7, 1, 1, RD], [2, 3, 1, 1, '#FFFFFF']]),
    eject: dico([[4, 2, 1, 1, V], [3, 3, 3, 1, V], [2, 4, 5, 1, V], [2, 6, 5, 1, V]])
  };
  var STARTICO = svg(16, 14, 8, 7, [[0, 1, 8, 5, '#7A3FC8'], [1, 2, 6, 3, '#A6CAF0'], [2, 0, 1, 1, '#000'], [5, 0, 1, 1, '#000'], [2, 6, 4, 1, '#000']]);
  var TRAYHEART = svg(10, 9, 7, 6, [[1, 0, 2, 1, RD], [4, 0, 2, 1, RD], [0, 1, 7, 2, RD], [1, 3, 5, 1, RD], [2, 4, 3, 1, RD], [3, 5, 1, 1, RD]]);

  /* ── 창 · 바탕화면 · 작업 표시줄 ───────────── */
  var STARS = [[18, 40, 10, 2.2], [350, 28, 8, 1.6], [300, 120, 12, 2.8], [40, 370, 8, 1.9], [356, 400, 10, 2.4], [12, 520, 12, 3], [364, 560, 8, 1.7], [200, 8, 8, 2.1], [120, 590, 10, 2.6], [330, 700, 12, 2.2], [24, 690, 8, 1.8], [250, 760, 10, 2.9], [160, 350, 6, 2], [90, 12, 6, 1.5]];
  PT.starsHTML = function () { return '<div class="stars" aria-hidden="true">' + STARS.map(function (s) { return '<span style="left:' + s[0] + 'px;top:' + s[1] + 'px;width:' + s[2] + 'px;height:' + s[2] + 'px;animation-duration:' + s[3] + 's"></span>'; }).join('') + '</div>'; };

  /* o: { title, icon(색), off, btns:'min'|'help'|'close', close(이동할 화면), menu:[[키,라벨]], status:[..], cls, body, label } */
  function win(o) {
    var b = o.btns === 'help' ? ['?', '×'] : o.btns === 'close' ? ['×'] : ['_', '□', '×'];
    var btns = b.map(function (c) { return c === '×' && o.close ? '<button class="wbtn" data-go="' + o.close + '" aria-label="닫기">×</button>' : '<span class="wbtn" aria-hidden="true">' + c + '</span>'; }).join('');
    var menu = o.menu ? '<div class="menubar" role="menubar">' + o.menu.map(function (m) { return '<button class="mitem" role="menuitem" aria-haspopup="true" data-act="menu" data-v="' + m[0] + '"><u>' + m[1].charAt(0) + '</u>' + m[1].slice(1) + '</button>'; }).join('') + '</div>' : '';
    var status = o.status ? '<div class="statusbar">' + o.status.map(function (s, i) { return '<span class="' + (i === 0 ? 'grow' : '') + '"' + (s.id ? ' id="' + s.id + '"' : '') + (s.w ? ' style="width:' + s.w + 'px"' : '') + '>' + s.html + '</span>'; }).join('') + '</div>' : '';
    return '<section class="win' + (o.cls ? ' ' + o.cls : '') + '" aria-label="' + esc(o.label || o.title) + '">' +
      '<div class="tbar' + (o.off ? ' off' : '') + '"><span class="ttl">' + (o.icon ? '<span class="tico" style="background:' + o.icon + '" aria-hidden="true"></span>' : '') + '<span' + (o.titleId ? ' id="' + o.titleId + '"' : '') + '>' + o.title + '</span></span><span class="wbtns">' + btns + '</span></div>' +
      menu + o.body + status + '</section>';
  }
  function taskbar(cur) {
    var items = [['tv', 'TV'], ['library', '테이프'], ['memories', '추억'], ['settings', '설정']];
    var d = new Date(PT.now());
    return '<nav class="taskbar" aria-label="주요 메뉴">' +
      '<button class="btn95 startbtn" data-act="start" aria-haspopup="true" aria-label="시작 메뉴">' + STARTICO + '시작</button><span class="tsep" aria-hidden="true"></span>' +
      items.map(function (it) {
        var on = it[0] === cur;
        return '<a href="#' + it[0] + '" data-go="' + it[0] + '" class="btn95' + (on ? ' down' : '') + '"' + (on ? ' aria-current="page"' : '') + '>' + (it[0] === 'tv' ? '<span class="tvdot" aria-hidden="true"></span>' : '') + it[1] + '</a>';
      }).join('') +
      '<span class="tray" aria-label="시계"><span id="tray-clock" class="num">' + PT.p2(d.getHours()) + ':' + PT.p2(d.getMinutes()) + '</span></span></nav>';
  }
  /* 맨 위에 늘 떠 있는 상태 줄: 포만감 · 행복 · 에너지 · 코인 */
  var GAUGES = [['full', '포만감'], ['happy', '행복'], ['energy', '에너지']];
  function statbar() {
    if (!PT.S.character) return '';
    return '<div class="statbar" role="status" aria-label="' + esc(PT.charName()) + ' 상태">' + GAUGES.map(function (g) {
      var v = Math.round(PT.clamp(PT.S.stats[g[0]]));
      return '<button class="sb-cell" data-act="statCare" aria-label="' + g[1] + '"><span class="sb-top"><span>' + g[1] + '</span><b class="num" id="sbv-' + g[0] + '">' + v + '</b></span><span class="sb-track"><i id="sb-' + g[0] + '" style="width:' + v + '%"' + (v < 30 ? ' class="low"' : '') + '></i></span></button>';
    }).join('') + '<button class="sb-cell sb-coin" data-go="shop" aria-label="코인, 상점 열기"><span class="sb-top"><span>코인</span></span><span class="sb-coinrow"><span class="coinico" aria-hidden="true"></span><b id="coins" class="num">' + PT.S.coins + '</b></span></button></div>';
  }
  PT.updateStatbar = function () {
    var s = PT.S.stats;
    GAUGES.forEach(function (g) {
      var v = Math.round(PT.clamp(s[g[0]])), bar = document.getElementById('sb-' + g[0]), num = document.getElementById('sbv-' + g[0]);
      if (!bar) return;
      bar.style.width = v + '%'; bar.className = v < 30 ? 'low' : '';
      num.textContent = v;
    });
  };
  function page(cur, windows, center) { return PT.starsHTML() + statbar() + '<div class="desk' + (center ? ' center' : '') + '">' + windows + '</div>' + taskbar(cur); }
  function tabstrip(list, cur, act) {
    return '<div class="tabstrip" role="tablist">' + list.map(function (t) { return '<button role="tab" aria-selected="' + (t[0] === cur) + '" class="tab' + (t[0] === cur ? ' on' : '') + '" data-act="' + act + '" data-v="' + t[0] + '">' + t[1] + '</button>'; }).join('') + '</div>';
  }
  function chk(label, hint, on, act, key) {
    return '<label class="opt"><input class="chk" type="checkbox"' + (on ? ' checked' : '') + ' data-act="' + act + '" data-k="' + key + '" data-v="' + (on ? 0 : 1) + '"><span>' + label + (hint ? '<span class="hint">' + hint + '</span>' : '') + '</span></label>';
  }
  function rad(name, label, on, act, v, extra) {
    return '<label class="opt"><input class="rad" type="radio" name="' + name + '"' + (on ? ' checked' : '') + ' data-act="' + act + '" data-v="' + v + '"' + (extra || '') + '><span>' + label + '</span></label>';
  }
  function grp(legend, body, cls) { return '<fieldset class="grp' + (cls ? ' ' + cls : '') + '"><legend class="lg">' + legend + '</legend>' + body + '</fieldset>'; }
  function tile(x) { return '<div class="tile"><div class="k">' + x[0] + '</div><div class="v num">' + x[1] + '</div></div>'; }
  /* 바탕화면 아이콘 줄: 모든 탭에서 같은 높이라 메인 창 크기가 TV와 같게 유지됨
     it: { g(그림), label, act|go, k, v, id, on, dis } */
  function iconRow(items, label) {
    return '<section class="iconrow" aria-label="' + label + '">' + items.map(function (it) {
      var attr = it.go ? ' data-go="' + it.go + '"' : ' data-act="' + it.act + '"' + (it.k != null ? ' data-k="' + it.k + '"' : '') + (it.v != null ? ' data-v="' + it.v + '"' : '') + (it.id != null ? ' data-id="' + it.id + '"' : '');
      return '<button class="dicon' + (it.on ? ' on' : '') + '"' + attr + ' aria-label="' + it.label + '"' + (it.on ? ' aria-pressed="true"' : '') + (it.dis ? ' disabled' : '') + '><span class="ico">' + PT.DICON[it.g] + '</span>' + it.label + '</button>';
    }).join('') + '</section>';
  }
  /* 바로 가기 아이콘 (상점·성장 기록·새 테이프 같은 화면에서 공통) */
  var SHORTCUTS = function () {
    return [{ g: 'tv', label: 'TV', go: 'tv' }, { g: 'tape', label: '테이프', go: 'library' }, { g: 'list', label: '추억', go: 'memories' }, { g: 'gear', label: '설정', go: 'settings' }, { g: 'bag', label: '상점', go: 'shop' }, { g: 'chart', label: '성장', go: 'profile' }, { g: 'face', label: '친구', go: 'charselect' }, { g: 'info', label: '정보', act: 'about' }];
  };
  /* 보조 창은 위에서 내려오는 팝업 (TV의 돌보기 창과 같은 자리) */
  function dlgPop(o) {
    var anim = PT.ui.animNext; PT.ui.animNext = false;
    return '<div class="dlgslot">' + win(Object.assign({}, o, { cls: 'popwin dlgpop' + (anim ? ' opening' : ''), btns: o.btns || 'close' }))
      .replace(/<span class="wbtn" aria-hidden="true">×<\/span>/, '<button class="wbtn" data-act="' + o.closeAct + '" aria-label="닫기">×</button>') + '</div>';
  }
  PT.ui = { win: win, page: page, taskbar: taskbar, heart: HEART('#E83A7A'), warn: WARN, info: INFO, animNext: false };

  /* 드롭다운 메뉴 · 시작 메뉴 항목: [라벨, 동작, 값, 체크 여부, 비활성] */
  PT.MENUS = {
    file: function () { return [['녹화', 'vhs', 'rec'], ['추억 보기', 'vhs', 'rew'], ['-'], ['꺼내기', 'vhs', 'eject']]; },
    tape: function () {
      var v = PT.S.vcr;
      return [['재생', 'vhs', 'play', v.mode === 'play'], ['멈춤', 'vhs', 'pause', v.mode === 'pause'], ['정지', 'vhs', 'stop', v.mode === 'stop'], ['-'],
        ['빨리감기 (다음 장면)', 'vhs', 'ff', false, PT.curTape().mode !== 'story'], ['반복 재생', 'vhs', 'repeat', v.repeat], ['이어보기', 'vhs', 'resume', false, !v.resume], ['-'], ['되감기 (추억 보기)', 'vhs', 'rew'], ['꺼내기', 'vhs', 'eject'], ['테이프 선반...', 'go', 'library']];
    },
    view: function () { return [['관찰하기', 'care', 'look'], ['성장 기록...', 'go', 'profile'], ['상점...', 'go', 'shop'], ['-'], ['미니 TV 창', 'miniTV', '']]; },
    help: function () { return [['사용 방법 보기', 'tour', ''], ['포켓티비 정보', 'about', '']]; },
    start: function () {
      return [['상점', 'go', 'shop'], ['성장 기록', 'go', 'profile'], ['친구 바꾸기', 'go', 'charselect'], ['새 테이프 만들기', 'go', 'newtape'], ['-'], ['미니 TV 창', 'miniTV', ''], ['시작 마법사', 'go', 'intro'], ['사용 방법 보기', 'tour', ''], ['-'], ['설정', 'go', 'settings']];
    }
  };
  PT.menuHTML = function (key) {
    return (PT.MENUS[key] ? PT.MENUS[key]() : []).map(function (m) {
      if (m[0] === '-') return '<div class="psep" role="separator"></div>';
      var attr = m[1] === 'go' ? ' data-go="' + m[2] + '"' : ' data-act="' + m[1] + '" data-k="' + m[2] + '"';
      return '<button class="pitem" role="menuitem"' + attr + (m[4] ? ' disabled' : '') + '>' + (m[3] ? '<span class="chkmark">✓</span>' : '') + m[0] + '</button>';
    }).join('');
  };

  /* ════════ 시작 마법사 ════════ */
  PT.screens.intro = {
    render: function () {
      var has = !!PT.S.character;
      return page('tv',
        win({ title: '포켓티비 시작 마법사', icon: '#FFE45A', btns: 'help', close: has ? 'tv' : null, cls: 'fill wizard', body:
          '<div class="wizard-main">' +
          '<div class="wizard-art">' +
          '<div class="osd" style="position:absolute;left:8px;top:6px;font-size:13px">VIDEO 1</div>' +
          '<div class="osd" style="position:absolute;left:0;right:0;top:44px;text-align:center;font-size:12px;letter-spacing:.2em">POCKET TV</div>' +
          '<div style="position:absolute;left:0;right:0;top:76px;display:flex;justify-content:center"><div style="animation:bob 1s steps(2) infinite">' + PT.charSprite({ state: 'happy', scale: 3, label: false }) + '</div></div>' +
          '<div class="osd" style="position:absolute;left:0;right:0;bottom:30px;text-align:center;font-size:12px;animation:blink 1.2s steps(1) infinite">PUSH START</div>' +
          '<div class="osd" style="position:absolute;left:8px;bottom:6px;font-size:12px">SP 0:00:00</div>' +
          '<div aria-hidden="true" style="position:absolute;left:0;right:0;height:10px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.2) 0 2px,transparent 2px 7px);animation:track 7s linear infinite"></div></div>' +
          '<div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:10px;font-size:13px;line-height:1.55">' +
          '<h1 style="font-size:17px;line-height:1.35">' + (has ? '포켓티비에 오신 것을 환영합니다' : '어서 오세요') + '</h1>' +
          (has ? '<p class="para">테이프를 넣으면 모모의 새로운 하루가 시작돼요.</p><p class="para">함께 보낸 순간은 녹화되고, 테이프 선반은 하나씩 채워져요.</p><p class="para muted">계속하려면 [시작 &gt;]을 누르세요.</p>'
            : '<p class="para">TV 속 작은 친구를 키우는 앱이에요.</p><ol class="steps"><li>친구를 고르고 이름 짓기</li><li>친구는 TV 안에서 혼자 지내요</li><li>배고프거나 지저분하면 돌봐 주기</li></ol>') +
          '</div></div><div class="sep" style="margin:0 4px"></div>' +
          '<div class="btnrow" style="padding:10px 6px 6px">' + (has ? '<button class="btn95" data-go="library">&lt; 테이프</button>' : '') + '<button class="btn95 focus" data-go="' + (has ? 'tv' : 'charselect') + '">' + (has ? '시작 &gt;' : '다음 &gt;') + '</button><button class="btn95" data-go="settings" style="min-width:64px">설정</button></div>' }) +
        (has ? iconRow([{ g: 'start', label: '시작', go: 'tv' }].concat(SHORTCUTS().slice(1)), '바로 가기') : ''));
    },
    /* 안내 문구는 화면을 먼저 보여 준 뒤 알림 팝업으로 */
    mount: function () { setTimeout(function () { if (PT.showTip && location.hash === '#intro' && PT.S.character) PT.showTip('앱을 열 때와 테이프를 꺼냈을 때 이 화면이 나와요. 설정 → 화면에서 끌 수 있어요.'); }, 700); }
  };

  /* ════════ TV ════════ */
  var tv = PT.screens.tv = { more: false, room: null };
  PT.tvStageHTML = function () {
    return '<div class="stage" id="tv-stage"><div class="room" id="tv-room" style="position:absolute;inset:0"></div>' +
      '<div class="night-veil" id="tv-dark"></div><div id="tv-moon" class="moon-item"></div><div id="tv-bugs"></div>' +
      '<div class="momo" id="tv-momo"><div id="tv-body" style="position:relative"><div id="tv-sprite"></div><div id="tv-prop"></div><div id="tv-fx"></div></div></div>' +
      '<div class="bubble" id="tv-bubble" role="status" aria-live="polite"></div></div>';
  };
  PT.tvScreenHTML = function () {
    return '<div class="screen" id="tv-screen" data-act="screenTap"><div class="ceiling" aria-hidden="true"></div>' + PT.tvStageHTML() +
      '<div id="tv-track" style="position:absolute;left:0;right:0;height:12px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.16) 0 2px,transparent 2px 8px);opacity:.35;animation:track 8s linear infinite;pointer-events:none"></div>' +
      '<div class="osd" id="tv-badges" style="position:absolute;right:8px;top:6px;font-size:11px;text-align:right"></div>' +
      '<div class="osd" id="tv-rec" style="position:absolute;left:10px;top:8px;font-size:18px;display:none;align-items:center;gap:6px"><span style="width:9px;height:9px;border-radius:50%;background:#FF3B3B;animation:blink .8s steps(1) infinite"></span>REC</div>' +
      '<div class="osd" id="tv-left" style="position:absolute;left:8px;bottom:4px;font-size:12px"></div>' +
      '<div class="osd" id="tv-right" style="position:absolute;right:8px;bottom:4px;font-size:11px"></div>' +
      '<div id="tv-bc" style="position:absolute;left:0;right:0;top:30px;display:none;justify-content:center"><span class="onair"></span></div></div>';
  };
  var SB = '<div class="sb" aria-hidden="true"><span class="sbb">' + svg(7, 4, 7, 4, [[3, 0, 1, 1], [2, 1, 3, 1], [1, 2, 5, 1], [0, 3, 7, 1]]) + '</span><span style="flex:1;position:relative"><span class="sbb" style="position:absolute;left:0;right:0;top:30px;height:60px"></span></span><span class="sbb">' + svg(7, 4, 7, 4, [[0, 0, 7, 1], [1, 1, 5, 1], [2, 2, 3, 1], [3, 3, 1, 1]]) + '</span></div>';
  tv.render = function () {
    tv.room = null;
    return page('tv',
      win({ titleId: 'tv-wtitle', title: '', icon: '#FFE45A', label: '재생 중인 영상', cls: 'fill tvplayer', menu: [['file', '파일'], ['tape', '테이프'], ['view', '보기'], ['help', '도움말']],
        body: '<div class="screen-row">' + PT.tvScreenHTML() + SB + '</div>',
        status: [{ id: 'tv-status', html: '' }, { id: 'tv-counter', w: 74, html: '' }] }) +
      '<section class="iconrow" aria-label="돌보기" id="tv-icons">' +
      [['feed', '먹이기'], ['clean', '청소하기'], ['sleep', '불 끄기'], ['repair', '수리하기'], ['ball', '놀아주기']].map(function (k) {
        return '<button class="dicon" data-act="care" data-k="' + k[0] + '"><span class="ico">' + PT.DICON[k[0]] + '</span><span class="dl">' + k[1] + '</span></button>';
      }).join('') +
      '<button class="dicon" data-act="vhs" data-k="rec"><span class="ico">' + PT.DICON.rec + '</span>녹화</button>' +
      '<button class="dicon" data-go="library"><span class="ico">' + PT.DICON.tape + '</span>테이프</button>' +
      '<button class="dicon" data-act="careOpen" data-k="care" aria-haspopup="dialog"><span class="ico">' + PT.DICON.more + '</span>더 보기</button></section>' +
      '<div id="tv-carepop"></div>');
  };
  /* 돌보기 팝업: 화면을 누르거나 [돌보기] 아이콘으로 열고 닫음. 상태.txt 게이지와 돌봄 버튼이 함께 있음 */
  tv.careOpen = false;
  tv.drawCare = function () {
    var box = document.getElementById('tv-carepop');
    if (!box) return;
    if (tv.decor) { tv.drawDecor(box); return; }
    if (tv.chatOpen) { tv.drawChat(box); return; }
    if (!tv.careOpen) { box.innerHTML = ''; return; }
    box.innerHTML = PT.nm(win({ titleId: 'tv-who', title: PT.charName() + ' 더 보기', icon: '#E83A7A', btns: 'close', cls: 'popwin carewin', label: '돌보기', body:
      '<div class="wbody saybody">' +
      '<div class="invite" id="tv-invite" style="display:none"><button class="btn95 focus" data-act="invite" data-v="1">좋아</button><button class="btn95" data-act="invite" data-v="0">나중에</button></div>' +
      '<div class="caregrid more" id="tv-cmds"></div><div id="tv-more" style="display:none"></div>' +
      '<div class="sunk gaugebox" id="tv-gauges"></div></div>' }).replace('<span class="wbtn" aria-hidden="true">×</span>', '<button class="wbtn" data-act="careOpen" aria-label="돌보기 닫기">×</button>'));
    tv.cmdSig = null;
    tv.drawCmds(); tv.update();
  };
  /* 꾸미기: TV 속 우리 집에 점선 칸이 보이고, 칸을 누르면 아래 창에서 놓을 가구를 고름 */
  tv.decor = false; tv.decorSel = null;
  tv.drawDecor = function (box) {
    var S = PT.S, dec = PT.decor(), slot = PT.SLOTS.filter(function (s) { return s.id === tv.decorSel; })[0];
    var KIND = { wall: '벽걸이', floor: '바닥 가구', rug: '러그' };
    var body;
    if (!S.furniture.length) body = '<p class="para small">아직 가구가 없어요. 상점에서 가구를 사면 여기 칸에 놓을 수 있어요.</p><div class="btnrow"><button class="btn95" data-go="shop">상점 가기</button></div>';
    else if (!slot) {
      var stored = S.furniture.filter(function (id) { return !PT.placed(id); });
      body = '<p class="para small">TV 속 점선 칸을 누르면 그 자리에 놓을 가구를 고를 수 있어요.</p>' +
        (stored.length ? '<p class="para small muted">보관함: ' + stored.map(function (id) { return esc(PT.itemDef(id).name); }).join(', ') + '</p>' : '');
    } else {
      var fit = S.furniture.filter(function (id) { return PT.fitsSlot(id, slot); });
      body = '<p class="para small">‘' + esc(slot.name) + '’에 놓을 ' + KIND[slot.kind] + PT.josa(KIND[slot.kind], '을', '를') + ' 골라요.</p>' +
        (fit.length ? '<div class="caregrid decorgrid">' + fit.map(function (id) {
          var on = dec[slot.id] === id, where = !on && PT.placed(id);
          return '<button class="btn95' + (on ? ' down' : '') + '" data-act="decorPut" data-id="' + id + '"' + (on ? ' aria-pressed="true"' : '') + '>' + esc(PT.itemDef(id).name) + (where ? ' ↔' : '') + '</button>';
        }).join('') + (dec[slot.id] ? '<button class="btn95" data-act="decorPut" data-id="">비우기</button>' : '') + '</div>' +
          '<p class="small muted" style="margin:4px 0 0">↔ 표시는 다른 칸에서 옮겨 와요.</p>'
          : '<p class="para small muted">이 칸에 맞는 ' + KIND[slot.kind] + PT.josa(KIND[slot.kind], '이', '가') + ' 없어요.</p>');
    }
    box.innerHTML = win({ title: '방 꾸미기', icon: '#FFE45A', btns: 'close', cls: 'popwin carewin decorwin', label: '방 꾸미기', body:
      '<div class="wbody saybody">' + body + '<div class="btnrow" style="padding-top:4px"><button class="btn95 focus" data-act="decorDone">다 했어요</button></div></div>' })
      .replace('<span class="wbtn" aria-hidden="true">×</span>', '<button class="wbtn" data-act="decorDone" aria-label="꾸미기 끝내기">×</button>');
    tv.drawSlots();
  };
  tv.drawSlots = function () {
    var stage = document.getElementById('tv-stage'); if (!stage) return;
    var box = document.getElementById('tv-slots');
    if (!box) { box = document.createElement('div'); box.id = 'tv-slots'; stage.appendChild(box); }
    if (!tv.decor) { box.innerHTML = ''; return; }
    var dec = PT.decor();
    box.innerHTML = PT.SLOTS.map(function (s) {
      var id = dec[s.id], name = id ? PT.itemDef(id).name : '';
      return '<button class="decor-slot' + (id ? '' : ' empty') + (tv.decorSel === s.id ? ' sel' : '') + '" data-act="decorSlot" data-slot="' + s.id + '" style="left:' + s.x + 'px;top:' + s.y + 'px;width:' + s.w + 'px;height:' + s.h + 'px" aria-label="' + esc(s.name) + (name ? ': ' + esc(name) : ': 비어 있음') + '"><span>' + (name ? esc(name) : esc(s.name)) + '</span></button>';
    }).join('');
  };
  /* 말걸기 창: 입력한 말에 친구가 대답 (대답은 TV 말풍선에도) */
  tv.chatOpen = false;
  tv.drawChat = function (box) {
    var name = PT.charName();
    box.innerHTML = win({ title: esc(name) + PT.josa(name, '과', '와') + ' 대화', icon: '#E83A7A', btns: 'close', cls: 'popwin carewin chatwin', label: '말걸기', body:
      '<div class="wbody chatbody"><div class="chatlog sunk" id="talk-log" aria-live="polite"></div>' +
      '<div class="frow"><input id="talk-in" class="field" maxlength="100" placeholder="하고 싶은 말" autocomplete="off" enterkeyhint="send" aria-label="하고 싶은 말"><button class="btn95" data-act="talkSend">보내기</button></div>' +
      '<p class="small muted">대답을 만들려고 대화 내용이 Google Gemini로 보내져요</p></div>' })
      .replace('<span class="wbtn" aria-hidden="true">×</span>', '<button class="wbtn" data-act="talkClose" aria-label="대화 닫기">×</button>');
    tv.drawTalk();
  };
  tv.drawTalk = function () {
    var el = document.getElementById('talk-log'); if (!el) return;
    var T = PT.talk, name = PT.charName(), log = T.log().slice(-12);
    el.innerHTML = (log.length ? '' : '<div class="msg it muted">' + esc(name) + '에게 아무 말이나 걸어 보세요.</div>') +
      log.map(function (m) { return m.me ? '<div class="msg me">' + esc(m.me) + '</div>' : '<div class="msg it"><b>' + esc(name) + '</b> ' + esc(m.it) + '</div>'; }).join('') +
      (T.busy ? '<div class="msg it muted"><b>' + esc(name) + '</b> …</div>' : '') +
      (T.err ? '<div class="msg err">' + esc(T.err) + '</div>' : '');
    el.scrollTop = el.scrollHeight;
  };
  /* ── 말풍선 ──
     사건 대사(일어났다, 돌봄 대답, 놀자, 숨바꼭질)는 바로 바꿔 보여 주고,
     혼잣말은 행동이 바뀔 때 한 번만 (사건 대사가 끝난 뒤 옛 혼잣말이 갑자기 다시 뜨지 않게).
     한 번 뜬 말풍선은 최소 2.5초는 그대로 둠. 특별 방송 멘트는 캐릭터 말이 아니라 제외. */
  tv.bubble = function () {
    var bub = document.getElementById('tv-bubble');
    if (!bub) return;
    var R = PT.R, now = PT.now(), care = R.care, ev = null, evKey = '';
    if (R.hide) { ev = '숨었어~ 화면을 눌러서 찾아봐!'; evKey = 'hide'; }
    else if (R.invite) { ev = R.invite.line; evKey = 'inv' + R.invite.until; }
    else if (R.line && now < R.lineUntil) { ev = R.line; evKey = 'line' + R.lineUntil; }
    else if (care) { ev = care.line; evKey = 'care' + care.until; }
    if (ev) {
      if (evKey !== tv.bKey) {
        tv.bKey = evKey; bub.textContent = PT.nm(ev); tv.bEvent = true;
        tv.bUntil = R.line && now < R.lineUntil && evKey.indexOf('line') === 0 ? Math.max(now + 3500, R.lineUntil) : now + 3500;
        tv.bMin = now + 2500;
      }
    } else {
      var aKey = 'amb' + PT.S.life2.since + (PT.isRadio() ? 'r' : '');
      if (aKey !== tv.aKey && now >= (tv.bMin || 0)) {
        tv.aKey = aKey;
        if (!(tv.bEvent && now < tv.bUntil)) { tv.bKey = aKey; bub.textContent = PT.nm(PT.ambientLine()); tv.bEvent = false; tv.bUntil = now + 6000; tv.bMin = now + 2500; }
      }
    }
    var show = (now < (tv.bUntil || 0) || !!R.invite) && (tv.bEvent || !R.moving);
    bub.classList.toggle('show', show);
    bub.classList.toggle('event', !!tv.bEvent);
    tv.bShow = show;
    if (show && !tv.bRaf) tv.bRaf = requestAnimationFrame(tv.bubbleFollow);
  };
  /* 캐릭터가 걸어가거나 침대로 올라가는 동안에도 머리 위에 붙어 있게: 화면에 그려진 실제 위치를 따라감 */
  tv.bubbleFollow = function () {
    tv.bRaf = 0;
    var bub = document.getElementById('tv-bubble'), mo = document.getElementById('tv-momo');
    if (!bub || !mo || !tv.bShow) return;
    var bw = bub.offsetWidth || 180, bh = bub.offsetHeight || 24;
    var cx = PT.R.hide ? 172 : mo.offsetLeft + 39, top = PT.R.hide ? 60 : mo.offsetTop - bh - 10;
    bub.style.left = Math.max(4, Math.min(344 - bw - 4, cx - bw / 2)) + 'px';
    bub.style.top = Math.max(4, top) + 'px';
    bub.style.bottom = 'auto';
    var tail = Math.max(10, Math.min(bw - 10, cx - parseFloat(bub.style.left)));
    bub.style.setProperty('--tail', tail + 'px');
    tv.bRaf = requestAnimationFrame(tv.bubbleFollow);
  };
  tv.mount = function () { tv.spriteSig = tv.propSig = tv.bugSig = tv.cmdSig = null; tv.bKey = tv.aKey = null; tv.bUntil = 0; tv.drawCare(); tv.drawCmds(); tv.update(true); tv.drawSlots(); };
  tv.drawCmds = function () {
    var S = PT.S, v = S.vcr, el = document.getElementById('tv-cmds');
    var need = tv.needs(), asleep = PT.isAsleep() || S.lightsOff;
    document.querySelectorAll('#tv-icons .dicon').forEach(function (b) {
      var k = b.dataset.k;
      if (k === 'care') { b.classList.toggle('on', tv.careOpen); b.setAttribute('aria-expanded', tv.careOpen); return; }
      b.classList.toggle('need', !!need[k]);
      if (k === 'sleep') b.querySelector('.dl').textContent = asleep ? '불 켜기' : '불 끄기';
      if (k === 'repair') { b.disabled = !S.sick; b.setAttribute('aria-label', S.sick ? '수리하기' : '수리하기 (아플 때만 쓸 수 있어요)'); }
    });
    tv.cmdSig = tv.sig();
    if (!el) return;
    var btn = function (k, first) {
      var c = PT.CARE[k], label = k === 'sleep' && PT.isAsleep() ? '불 켜기' : k === 'music' && PT.music.playing ? '음악 끄기' : c.label, dis = k === 'repair' && !S.sick;
      return '<button class="btn95' + (first ? ' focus' : '') + (k === 'repair' && S.sick ? ' alert' : '') + '" data-act="care" data-k="' + k + '"' + (dis ? ' disabled aria-label="수리하기 (아플 때만 쓸 수 있어요)"' : '') + '>' + label + '</button>';
    };
    el.innerHTML = ['pet', 'hug', 'talk', 'book', 'hide', 'snack', 'wash', 'dress', 'music', 'tea', 'look', 'decor'].map(function (k, i) { return btn(k, i === 0); }).join('');
  };
  /* 지금 필요한 돌봄: 아이콘이 깜빡여서 무엇을 눌러야 할지 알려 줌 */
  tv.needs = function () {
    var S = PT.S, s = S.stats, asleep = PT.isAsleep() || S.lightsOff;
    return { feed: s.full < 30, clean: !!(S.bugs && S.bugs.length), sleep: !asleep && s.energy < 25, repair: !!S.sick, ball: !asleep && s.happy < 40 };
  };
  tv.sig = function () {
    var S = PT.S, v = S.vcr, n = tv.needs();
    return v.mode + v.repeat + !!v.resume + PT.isAsleep() + S.lightsOff + v.tape + S.sick + tv.careOpen + n.feed + n.clean + n.sleep + n.ball;
  };
  function osdInfo() {
    var S = PT.S, v = S.vcr, t = PT.curTape();
    if (v.mode === 'stop') return { left: '기본 생활 모드', right: '' };
    var rem = PT.remaining(), p = PT.pomo(), sc = PT.storyScene();
    if (p) return { left: (p.phase === 'focus' ? '집중 ' : '휴식 ') + PT.fmtMS(p.left), right: '집중 완료 ' + (v.lastPomo || 0) + '회' };
    if (sc) return { left: '장면 ' + (sc.i + 1) + '/' + t.scenes.length + ' · ' + PT.fmtMS(sc.left), right: 'FF ▶▶' };
    if (t.mode === 'schedule' && rem != null) {
      if (t.until === 'off') return rem > 12 * 3600 ? { left: '오늘 업무 끝 · 자율 근무', right: '' } : { left: '퇴근까지 ' + PT.fmt(rem), right: '' };
      return { left: 'EP · 기상까지 ' + PT.fmt(rem), right: '' };
    }
    if (rem != null) return { left: (v.stepMin != null || t.mode === 'timed' ? '남은 시간 ' : '') + PT.fmtMS(rem), right: t.link || '' };
    if (t.mode === 'condition') return { left: 'SP · ' + (PT.SOUNDS[t.sound] || ''), right: S.weather && S.opts.weather ? S.weather.desc + ' ' + Math.round(S.weather.temp) + '°' : '' };
    var snd = PT.tapeSound();
    return { left: 'SP' + (snd && snd !== 'none' ? ' · ' + PT.SOUNDS[snd] : ''), right: '' };
  }
  tv.update = function () {
    var S = PT.S, v = S.vcr, R = PT.R, t = PT.curTape();
    var $ = function (id) { return document.getElementById(id); };
    if (!$('tv-screen')) return;
    var sc = PT.sceneNow();
    PT.fitStage($('tv-screen'));
    var showRoom = tv.decor ? 'home' : sc.room;
    if (showRoom !== tv.room) { tv.room = showRoom; $('tv-room').innerHTML = PT.roomHTML(showRoom); $('tv-screen').style.setProperty('--wall', (PT.ROOMS[showRoom] || PT.ROOMS.home).wall); $('tv-screen').classList.add('glitch'); setTimeout(function () { var s = $('tv-screen'); if (s) s.classList.remove('glitch'); }, 600); }
    var paused = v.mode === 'pause', stopped = v.mode === 'stop';
    $('tv-room').style.filter = 'brightness(' + (stopped ? 0.62 : paused ? 0.8 : 1) + ')';
    $('tv-track').style.opacity = paused ? 0.9 : 0.35;
    /* 캐릭터: 상태(sick > sleep > eat > dirty > happy > idle)에 맞는 스프라이트 */
    var a = PT.ACTS[S.life2.act] || {}, care = R.care;
    var state = PT.charState(), sleeping = state === 'sleep';
    var outfit = t.outfit && !stopped && S.outfits.indexOf(t.outfit) >= 0 ? t.outfit : S.outfit;
    var label = PT.stateLabel(state);
    var sig = state + outfit + PT.charId() + label;
    if (tv.spriteSig !== sig) {
      tv.spriteSig = sig;
      $('tv-sprite').innerHTML = PT.charSprite({ state: state, scale: 3, outfit: outfit, label: label });
      $('tv-fx').innerHTML = state === 'eat' ? '<span class="fx-cookie">' + PT.itemSprite('cookie', 2, '데이터 쿠키') + '</span>' : state === 'sick' ? '<span class="fx-warn">' + PT.itemSprite('warning', 2, '경고') + '</span>' : '';
      $('tv-moon').innerHTML = sleeping ? PT.itemSprite('moon', 3, '달') : '';
    }
    $('tv-dark').style.opacity = sleeping ? 1 : 0;
    $('tv-screen').classList.toggle('asleep', sleeping);
    $('tv-screen').style.setProperty('--dim', stopped ? 0.62 : paused ? 0.8 : 1);
    $('tv-stage').classList.toggle('sick', state === 'sick');
    var bugSig = (S.bugs || []).map(function (b) { return b.id; }).join();
    if (tv.bugSig !== bugSig) {
      tv.bugSig = bugSig;
      $('tv-bugs').innerHTML = (S.bugs || []).map(function (b, i) { return '<span class="bug" style="left:' + b.x + 'px;bottom:' + (6 + (i % 2) * 10) + 'px">' + PT.itemSprite('noiseBug', 2, '노이즈 버그') + '</span>'; }).join('');
    }
    var prop = state === 'eat' || state === 'sick' ? null : care ? care.prop : (sleeping ? null : (R.moving ? null : a.prop));
    if (tv.propSig !== prop) { tv.propSig = prop; $('tv-prop').innerHTML = PT.propHTML(prop); }
    var anim = paused || state === 'sick' ? 'none' : (care && care.anim === 'hop') || (!care && a.anim === 'hop' && !R.moving) ? 'hop .45s ease-in-out infinite' : sleeping ? 'none' : R.moving || a.anim === 'walk' ? 'walkbob .35s steps(2) infinite' : 'bob 1s steps(2) infinite';
    $('tv-body').style.animation = anim;
    $('tv-sprite').style.transform = 'scaleX(' + R.dir + ')' + (S.life2.act === 'handstand' && !care ? ' rotate(180deg)' : '');
    $('tv-momo').style.left = R.x + 'px'; $('tv-momo').style.bottom = R.b + 'px';
    $('tv-momo').style.opacity = R.hide ? 0 : 1;
    /* OSD */
    var o = osdInfo();
    $('tv-left').textContent = o.left; $('tv-right').textContent = o.right;
    var badges = [];
    if (v.repeat) badges.push('REPEAT');
    if (v.routine) { var r = S.routines.filter(function (x) { return x.id === v.routine.id; })[0]; if (r) badges.push('루틴 ' + (v.routine.idx + 1) + '/' + r.steps.length); }
    if (v.source === 'auto') badges.push('AUTO');
    if (PT.isRadio()) badges.push('RADIO');
    if (S.letters.some(function (l) { return !l.read; })) badges.push('MAIL');
    $('tv-badges').innerHTML = badges.map(esc).join('<br>');
    $('tv-rec').style.display = R.recUntil && PT.now() < R.recUntil ? 'flex' : 'none';
    var bc = $('tv-bc');
    bc.style.display = R.bc ? 'flex' : 'none';
    if (R.bc) bc.firstChild.textContent = 'ON AIR · ' + R.bc.title;
    /* 제목 · 상태 표시줄 */
    var title = R.hide ? '숨바꼭질' : state === 'sick' ? '아파요 · 수리가 필요해요' : state === 'eat' ? '데이터 쿠키 먹는 중' : care ? ({ eat: '간식 먹기', play: '공놀이', pet: '교감 중', wash: '목욕', clean: '같이 청소', music: '음악 듣기', tea: '차 마시기' }[care.kind] || a.label) : stopped ? '기본 생활 · ' + (a.label || '') : (a.label || '');
    if ($('tv-wtitle')) $('tv-wtitle').textContent = PT.nm(stopped ? '테이프 없음 ─ 포켓티비' : t.name + '.vhs ─ 포켓티비');
    var led = v.mode === 'play' ? '#2EC86A' : paused ? '#F5C400' : '#E83A7A';
    if ($('tv-status')) $('tv-status').innerHTML = '<span class="led" style="background:' + led + '"></span>' + esc(v.mode === 'play' ? 'PLAY ▶' : paused ? 'PAUSE ❚❚' : 'STOP ■') + ' · ' + esc(PT.nm(title));
    if ($('tv-counter')) $('tv-counter').textContent = PT.fmt(stopped ? 0 : PT.elapsed());
    if ($('tv-line')) $('tv-line').textContent = PT.nm(PT.currentLine());
    if ($('tv-invite')) $('tv-invite').style.display = R.invite ? 'flex' : 'none';
    /* 평소 혼잣말은 캐릭터 머리 위 말풍선으로 잠깐 */
    tv.bubble();
    /* 상태.txt */
    var st = S.stats;
    /* 수치 막대는 맨 위 상태 줄에 있으니 여기는 한 줄 요약만 */
    if ($('tv-gauges')) $('tv-gauges').innerHTML = '<div class="small" style="display:flex;justify-content:space-between"><span>' + esc(label) + '</span><span class="num muted">오늘 돌봄 ' + (S.careToday.d === PT.dateKey(PT.now()) ? S.careToday.n : 0) + '번</span></div>';
    var sig2 = tv.sig();
    if (sig2 !== tv.cmdSig) tv.drawCmds();
  };

  /* ════════ 테이프 선반 · 루틴 · 자동 재생 ════════ */
  var lib = PT.screens.library = { tab: 'shelf', sel: '01' };
  function allTapes() { return PT.TAPES.concat(PT.S.custom); }
  function spine(t, selected) {
    var L = t.label || {}, own = PT.owns(t.id), secret = t.secret && !own;
    var light = L.sleeve === '#F7EED6';
    var w = t.custom ? 32 : 30 + (t.id.charCodeAt(t.id.length - 1) % 4) * 2;
    var h = 118 + (t.id.charCodeAt(0) * 7 + t.id.charCodeAt(t.id.length - 1)) % 18;
    var ink = L.pattern || L.cls === 'l-black' ? '#FFFFFF' : '#1A1A2A';
    return '<button class="spine" data-act="pickTape" data-id="' + t.id + '" aria-pressed="' + selected + '" aria-label="' + esc(secret ? '시크릿 테이프' : t.name) + (own ? '' : ' (잠김)') + '" style="width:' + w + 'px;height:' + h + 'px;background:' + (L.sleeve || '#1A1A2A') + ';border-color:' + (light ? '#FFFFFF #A89A7A #A89A7A #FFFFFF' : 'rgba(255,255,255,.35) rgba(0,0,0,.45) rgba(0,0,0,.45) rgba(255,255,255,.35)') + ';opacity:' + (own || t.secret ? 1 : 0.55) + ';transform:translateY(' + (selected ? -10 : 0) + 'px);outline:' + (selected ? '2px dotted #FFE45A' : 'none') + '">' +
      '<span style="height:9px;flex:none;background:' + (L.color || '#F25AA3') + '"></span>' +
      '<span class="lab ' + (L.cls || 'l-cream') + '"><span style="font-family:\'' + (L.font || 'Do Hyeon') + '\',sans-serif;font-size:' + Math.min(15, Math.round((L.size || 18) * 0.7)) + 'px;font-weight:' + (L.weight || 400) + ';color:' + ink + ';' + (L.pattern ? 'text-shadow:1px 1px 0 #1A1A2A,-1px -1px 0 #1A1A2A' : '') + '">' + esc(secret ? '? ? ?' : t.name) + '</span></span>' +
      '<span class="no" style="color:' + (light ? '#5E5E70' : '#DDE4FF') + '">T-' + esc(t.id) + '</span></button>';
  }
  lib.render = function () {
    var list = allTapes(), owned = list.filter(function (t) { return PT.owns(t.id); }).length;
    var path = { shelf: '테이프', routine: '루틴', auto: '자동 재생' }[lib.tab];
    var sel = PT.tapeById(lib.sel) || list[0];
    var main = win({ title: '테이프 선반', icon: '#FFE45A', cls: 'fill', menu: [['file', '파일'], ['tape', '편집'], ['view', '보기'], ['help', '즐겨찾기']], body:
      '<div class="addr"><span class="muted">주소</span><span class="field">C:\\포켓티비\\' + path + '</span></div>' +
      (lib.tab === 'shelf' ? lib.shelfBody(list) : '<div class="panel wscroll">' + (lib.tab === 'routine' ? lib.routines() : lib.schedule()) + '</div>'),
      status: lib.tab === 'shelf' ? [{ html: list.length + '개 개체 · 테이프를 누르면 등록 정보' }, { w: 76, html: '보유 ' + owned }] : [{ html: path }] });
    var icons = iconRow([
      { g: 'tape', label: '선반', act: 'libTab', v: 'shelf', on: lib.tab === 'shelf' },
      { g: 'list', label: '루틴', act: 'libTab', v: 'routine', on: lib.tab === 'routine' },
      { g: 'clock', label: '자동 재생', act: 'libTab', v: 'auto', on: lib.tab === 'auto' },
      { g: 'info', label: '등록 정보', act: 'libProps', on: lib.propsOpen && lib.tab === 'shelf' },
      { g: 'play', label: '재생', act: 'playTape', id: sel.id, dis: !PT.owns(sel.id) },
      { g: 'plus', label: '새 테이프', go: 'newtape' },
      { g: 'bag', label: '상점', go: 'shop' },
      { g: 'tv', label: 'TV', go: 'tv' }], '테이프 선반 메뉴');
    return page('library', main + icons + (lib.tab === 'shelf' && lib.propsOpen ? lib.props(list) : ''));
  };
  lib.propsOpen = false;
  lib.shelfBody = function (list) {
    var t = PT.tapeById(lib.sel) || list[0], per = 8, shelves = '';
    for (var i = 0; i < list.length || i === 0; i += per) {
      var part = list.slice(i, i + per), last = i + per >= list.length;
      shelves += '<div class="bay">' + part.map(function (x) { return spine(x, x.id === t.id); }).join('') + (last ? '<button class="addtape" data-go="newtape" aria-label="나만의 테이프 만들기">+</button>' : '') + '</div><div class="board"></div>';
    }
    return '<div class="sunk shelf wscroll" aria-label="비디오 테이프 책장">' + shelves + '</div>';
  };
  lib.props = function (list) {
    var S = PT.S, t = PT.tapeById(lib.sel) || list[0], own = PT.owns(t.id), secret = t.secret && !own;
    var playing = S.vcr.tape === t.id && S.vcr.mode !== 'stop';
    var lockTxt = !own ? PT.UNLOCK_HINT(t) + (t.unlock.t !== 'coin' && PT.unlockProgress(t) ? ' · ' + PT.unlockProgress(t) : '') : '';
    var acts = (t.acts || (t.scenes || []).map(function (s) { return s.act; })).filter(function (x, i, a) { return a.indexOf(x) === i; }).map(function (a) { return PT.ACTS[a] ? PT.ACTS[a].label.replace(/ (하기|중)$/, '') : a; }).slice(0, 4).join(', ');
    var name = secret ? '??? 비밀 테이프' : t.name;
    return dlgPop({ title: '‘' + esc(name) + '’ 등록 정보', closeAct: 'libProps', body: '<div class="wbody" style="padding:10px 8px 8px;font-size:12px">' +
      '<div style="display:flex;align-items:center;gap:10px"><span class="propicon" aria-hidden="true"><span style="border-color:' + ((t.label || {}).color || '#F25AA3') + '"></span></span><span style="font-family:\'' + (secret ? 'Galmuri11' : (t.label || {}).font || 'Galmuri11') + '\',\'Galmuri11\',sans-serif;font-size:20px;line-height:1.1">' + esc(name) + '</span></div>' +
      '<div class="sep"></div>' +
      '<div class="facts"><span>종류:</span><span>' + esc(t.kind + ' · T-' + t.id + ' · ' + PT.MODE_NAMES[t.mode] + (t.dur && t.mode === 'timed' ? ' ' + t.dur + '분' : '')) + '</span>' +
      '<span>설명:</span><span>' + esc(secret ? '아직 아무도 모르는 테이프' : t.desc) + '</span>' +
      '<span>장소:</span><span>' + esc(secret ? '???' : t.place + ' · ' + (PT.SOUNDS[t.sound] || '여러 소리')) + '</span>' +
      '<span>행동:</span><span>' + esc(secret ? '???' : acts) + '</span>' +
      '<span>보상:</span><span>' + esc(secret ? '???' : (t.reward || '-') + (t.link ? ' · ' + t.link : '')) + '</span>' +
      (own ? '<span>기록:</span><span>완료 ' + (S.tapeDone[t.id] || 0) + '회 · 추억 ' + S.memories.filter(function (m) { return m.tape === t.id; }).length + '개</span>' : '') + '</div>' +
      (!own ? '<div class="notice">' + X.lock + esc(lockTxt) + '</div>' : '') +
      '<div class="btnrow" style="padding-top:2px">' +
      (own ? '<button class="btn95 focus" data-act="playTape" data-id="' + t.id + '">' + (playing ? '▶ 재생 중' : '▶ 재생') + '</button>' + (t.custom ? '<button class="btn95" data-act="editTape" data-id="' + t.id + '">편집...</button>' : '')
        : t.unlock.t === 'coin' ? '<button class="btn95 focus" data-act="buyTape" data-id="' + t.id + '">' + PT.price(t.unlock) + '코인에 사기</button>' : '') +
      '<button class="btn95" data-go="newtape">새 테이프...</button></div></div>' });
  };
  lib.routines = function () {
    var S = PT.S, v = S.vcr;
    return '<p class="para small muted">여러 테이프를 이어 붙여 하나의 생활 루틴을 만들어요. 첫 테이프가 끝나면 다음 테이프가 자동으로 재생돼요.</p>' +
      S.routines.map(function (r) {
        var total = r.steps.reduce(function (a, s) { return a + (s.min || 0); }, 0), inf = r.steps.some(function (s) { return s.min == null; });
        var active = v.routine && v.routine.id === r.id && v.mode !== 'stop';
        return grp(esc(r.name) + ' · ' + total + '분' + (inf ? ' + 무제한' : ''),
          '<div class="listview"><ol class="plain">' + r.steps.map(function (s, i) {
            var t = PT.tapeById(s.tape), cur = active && v.routine.idx === i;
            return '<li class="row98' + (cur ? ' sel' : '') + '">' + TAPEICO + '<span class="grow">' + (i + 1) + '. ' + esc(t ? t.name : '?') + (t && !PT.owns(t.id) ? ' <span class="sub" title="아직 없는 테이프">' + X.lock + '</span>' : '') + '</span><span class="num">' + (s.min == null ? '무제한' : s.min + '분') + '</span></li>';
          }).join('') + '</ol></div>' +
          '<div class="btnrow"><button class="btn95 focus" data-act="playRoutine" data-id="' + r.id + '">' + (active ? '■ 그만 보기' : '▶ 루틴 재생') + '</button><button class="btn95" data-act="editRoutine" data-id="' + r.id + '">편집...</button></div>');
      }).join('') +
      '<div class="btnrow"><button class="btn95" data-act="editRoutine" data-id="">새 루틴...</button></div>';
  };
  lib.schedDay = null;
  lib.schedule = function () {
    var S = PT.S, sc = S.schedule;
    var dow = lib.schedDay == null ? new Date(PT.now()).getDay() : lib.schedDay;
    var list = sc.entries.filter(function (e) { return e.days.indexOf(dow) >= 0; }).sort(function (a, b) { return PT.parseHM(a.time) - PT.parseHM(b.time); });
    var cur = PT.currentEntry(PT.now()), nx = PT.nextSchedule();
    var tapeOpts = function (sel) {
      return allTapes().filter(function (t) { return PT.owns(t.id); }).map(function (t) { return '<option value="' + t.id + '"' + (sel === t.id ? ' selected' : '') + '>T-' + esc(t.id) + ' ' + esc(t.name) + '</option>'; }).join('') +
        S.routines.map(function (r) { return '<option value="R:' + r.id + '"' + (sel === 'R:' + r.id ? ' selected' : '') + '>루틴 · ' + esc(r.name) + '</option>'; }).join('');
    };
    var rows = list.map(function (e) {
      var isCur = cur && cur.e.id === e.id && dow === new Date(PT.now()).getDay();
      return '<div class="grp" style="gap:6px' + (isCur ? ';background:#E8E0FF' : '') + '">' +
        '<div class="tools"><input type="checkbox" class="chk" aria-label="이 일정 사용"' + (e.on ? ' checked' : '') + ' data-act="schedOn" data-id="' + e.id + '">' +
        '<input type="time" class="tm" value="' + e.time + '" data-ch="schedTime" data-id="' + e.id + '" aria-label="재생 시각">' +
        '<select class="field grow" data-ch="schedTarget" data-id="' + e.id + '" aria-label="재생할 테이프">' + tapeOpts(e.target) + '</select></div>' +
        '<div class="tools">' + DOW.map(function (n, i) { var on = e.days.indexOf(i) >= 0; return '<label class="opt" style="gap:3px;font-size:12px"><input class="chk" type="checkbox"' + (on ? ' checked' : '') + ' data-act="schedDay" data-id="' + e.id + '" data-d="' + i + '">' + n + '</label>'; }).join('') +
        '<button class="btn95 push" data-act="schedDel" data-id="' + e.id + '">삭제</button></div>' +
        (e.note || isCur ? '<span class="small ' + (isCur ? 'accent bold' : 'muted') + '">' + (isCur ? '▶ 지금 재생 구간' + (e.note ? ' · ' : '') : '') + esc(e.note || '') + '</span>' : '') + '</div>';
    }).join('');
    return chk('생활 일정에 맞춰 테이프 자동 재생', sc.enabled && nx ? '다음: ' + esc(nx.timeTxt) + ' ' + esc(nx.name) : '자동 재생이 꺼져 있어요', sc.enabled, 'schedEnable', 'x') +
      grp('직접 테이프를 바꿨을 때', rad('pol', '다음 일정부터 자동으로 복귀', sc.policy === 'next', 'schedPolicy', 'next') + rad('pol', '수동 재생을 계속 유지', sc.policy === 'keep', 'schedPolicy', 'keep') +
        (S.vcr.source !== 'auto' && sc.enabled ? '<div class="btnrow"><button class="btn95" data-act="backToSchedule">지금 바로 일정대로 재생</button></div>' : '')) +
      '<div class="tools" role="tablist" aria-label="요일">' + DOW.map(function (n, i) { return '<button role="tab" aria-selected="' + (i === dow) + '" class="btn95 sq' + (i === dow ? ' down' : '') + '" data-act="schedView" data-v="' + i + '">' + n + '</button>'; }).join('') + '</div>' +
      (rows || '<p class="para small muted">이 요일에는 일정이 없어요</p>') +
      '<div class="btnrow"><button class="btn95" data-act="schedAdd" data-d="' + dow + '">일정 추가</button><button class="btn95" data-act="schedReset">기본 일정으로</button></div>';
  };

  /* ════════ 새 테이프 만들기 (대화 상자) ════════ */
  var COLORS = [{ name: '초록', hex: '#2E8A48' }, { name: '노랑', hex: '#F5D300' }, { name: '분홍', hex: '#F25AA3' }, { name: '파랑', hex: '#2E44A8' }, { name: '주황', hex: '#E8862A' }, { name: '보라', hex: '#7A5CC8' }];
  var nt = PT.screens.newtape = { draft: null };
  nt.blank = function () { return { id: null, name: '집중 공부', acts: ['study'], room: 'study', dur: 25, inf: false, days: [], autoTime: '', sound: 'rain', start: '', end: '', after: 'default', notify: false, record: true, color: '#2E8A48' }; };
  nt.open = function (id) {
    var c = id && PT.S.custom.filter(function (x) { return x.id === id; })[0];
    nt.draft = c ? { id: c.id, name: c.name, acts: c.acts.slice(), room: c.room, dur: c.dur || 25, inf: c.mode === 'infinite', days: (c.days || []).slice(), autoTime: c.autoTime || '', sound: c.sound, start: c.start || '', end: c.end || '', after: c.after || 'default', notify: !!c.notify, record: !!c.record, color: c.label.color } : nt.blank();
    PT.go('newtape');
  };
  nt.render = function () {
    var x = nt.draft || (nt.draft = nt.blank());
    var ownedList = allTapes().filter(function (t) { return PT.owns(t.id) && t.id !== x.id; });
    var actName = function (a) { return PT.ACTS[a].label.replace(/ (하기|중)$/, '').replace('책상에서 ', '').replace('혼자 ', '').replace('따뜻한 ', ''); };
    return page('library', win({ title: x.id ? '테이프 편집' : '새 테이프 만들기', btns: 'help', close: 'library', cls: 'fill', body: '<div class="wbody wscroll" style="gap:6px">' +
      '<div class="cassette-wrap"><div class="cassette"><div class="lbl"><div class="color" style="background:' + x.color + '"></div><div class="txt"><span class="name" id="nt-name">' + esc(x.name || '이름 없는 테이프') + '</span><div class="meta"><span>' + esc(x.acts.map(actName).join('·') + ' · ' + PT.SOUNDS[x.sound]) + '</span><span>' + (x.inf ? '무제한' : x.dur + '분') + '</span></div></div></div>' +
      '<div class="win2"><span class="reel"></span><span class="tape"></span><span class="reel"></span></div></div></div>' +
      '<div class="frow" style="margin-top:4px"><label for="tname"><u>이</u>름(N):</label><input id="tname" class="field" maxlength="12" value="' + esc(x.name) + '" data-ch="nt" data-k="name" placeholder="예: 집중 공부"></div>' +
      grp('모모가 할 일 (여러 개)', '<div class="gridopts c3">' + PT.CUSTOM_ACTS.map(function (a) { var on = x.acts.indexOf(a) >= 0; return '<label class="opt"><input class="chk" type="checkbox"' + (on ? ' checked' : '') + ' data-act="ntAct" data-v="' + a + '"><span>' + esc(actName(a)) + '</span></label>'; }).join('') + '</div>') +
      grp('활동 장소', '<div class="gridopts c3">' + Object.keys(PT.PLACES).map(function (k) { return rad('room', PT.PLACES[k], x.room === k, 'ntRoom', k); }).join('') + '</div>') +
      grp('재생 시간', '<div class="gridopts c3">' + [15, 25, 30, 60, 120].map(function (m) { return rad('dur', m + '분', !x.inf && x.dur === m, 'ntDur', m); }).join('') + rad('dur', '무제한', x.inf, 'ntDur', 'inf') + '</div>' +
        '<div class="frow"><label for="ndur">직접 입력:</label><input id="ndur" class="field" type="number" min="1" max="600" value="' + (x.inf ? '' : x.dur) + '" data-ch="nt" data-k="dur" style="flex:none;width:80px">분</div>') +
      grp('반복 · 자동 재생', '<div class="tools">' + DOW.map(function (n, i) { return '<label class="opt" style="gap:3px;font-size:12px"><input class="chk" type="checkbox"' + (x.days.indexOf(i) >= 0 ? ' checked' : '') + ' data-act="ntDay" data-v="' + i + '">' + n + '</label>'; }).join('') + '</div>' +
        '<div class="tools">' + [['매일', [0, 1, 2, 3, 4, 5, 6]], ['평일', [1, 2, 3, 4, 5]], ['주말', [0, 6]]].map(function (p) { return '<button class="btn95 ctl-s" data-act="ntDays" data-v="' + p[1].join(',') + '">' + p[0] + '</button>'; }).join('') + '</div>' +
        '<div class="frow"><label for="nauto">자동 재생:</label><input id="nauto" type="time" class="tm" value="' + x.autoTime + '" data-ch="nt" data-k="autoTime"><span class="small muted">비우면 수동</span></div>') +
      '<div class="frow" style="margin-top:8px"><label for="bgm"><u>배</u>경 소리:</label><select id="bgm" class="field" data-ch="nt" data-k="sound">' + Object.keys(PT.SOUNDS).map(function (k) { return '<option value="' + k + '"' + (x.sound === k ? ' selected' : '') + '>' + PT.SOUNDS[k] + '</option>'; }).join('') + '</select></div>' +
      '<div class="frow"><span class="flbl">라벨 색:</span><div role="radiogroup" aria-label="라벨 색" class="tools">' + COLORS.map(function (c) { var on = x.color === c.hex; return '<button role="radio" aria-checked="' + on + '" aria-label="' + c.name + '" class="btn95 swatch' + (on ? ' on' : '') + '" data-act="ntColor" data-v="' + c.hex + '"><span style="background:' + c.hex + '"></span></button>'; }).join('') + '</div></div>' +
      '<div class="frow"><label for="nst">시작 대사:</label><input id="nst" class="field" maxlength="40" value="' + esc(x.start) + '" data-ch="nt" data-k="start" placeholder="예: 25분만 집중해 보자!"></div>' +
      '<div class="frow"><label for="nen">종료 대사:</label><input id="nen" class="field" maxlength="40" value="' + esc(x.end) + '" data-ch="nt" data-k="end" placeholder="예: 수고했어! 잠깐 쉬자."></div>' +
      '<div class="frow"><label for="naf">끝난 뒤:</label><select id="naf" class="field" data-ch="nt" data-k="after"><option value="default">모모의 하루로 돌아가기</option>' + ownedList.map(function (t) { return '<option value="' + t.id + '"' + (x.after === t.id ? ' selected' : '') + '>' + esc(t.name) + ' 이어서 재생</option>'; }).join('') + '</select></div>' +
      chk('시작·종료 알림', '브라우저 알림으로 알려줘요', x.notify, 'ntOpt', 'notify') +
      chk('자동 녹화', '끝까지 보면 추억으로 저장해요', x.record, 'ntOpt', 'record') +
      '</div><div class="dlgfoot"><div class="btnrow">' + (x.id ? '<button class="btn95" data-act="ntDelete">삭제</button>' : '') + '<button class="btn95 focus" data-act="ntSave">확인</button><button class="btn95" data-go="library">취소</button></div></div>' }) + iconRow(SHORTCUTS(), '바로 가기'));
  };

  /* ════════ 루틴 편집 ════════ */
  var re = PT.screens.routine = { draft: null };
  re.open = function (id) {
    var r = id && PT.S.routines.filter(function (x) { return x.id === id; })[0];
    re.draft = r ? JSON.parse(JSON.stringify(r)) : { id: null, name: '나만의 루틴', steps: [{ tape: '06', min: 20 }, { tape: '04', min: null }] };
    PT.go('routine');
  };
  re.render = function () {
    var r = re.draft, owned = allTapes().filter(function (t) { return PT.owns(t.id); });
    return page('library', win({ title: r.id ? '루틴 편집' : '새 루틴', btns: 'help', close: 'library', cls: 'fill', body: '<div class="wbody wscroll">' +
      '<div class="frow"><label for="rname">이름:</label><input id="rname" class="field" maxlength="16" value="' + esc(r.name) + '" data-ch="reName"></div>' +
      grp('테이프 순서 (위에서부터 차례로 재생)', r.steps.map(function (s, i) {
        return '<div class="tools"><span class="num" style="width:16px">' + (i + 1) + '.</span>' +
          '<select class="field grow" data-ch="reTape" data-i="' + i + '" aria-label="' + (i + 1) + '번째 테이프">' + owned.map(function (t) { return '<option value="' + t.id + '"' + (s.tape === t.id ? ' selected' : '') + '>' + esc(t.name) + '</option>'; }).join('') + '</select>' +
          '<input class="field" type="number" min="1" max="600" style="width:64px" value="' + (s.min == null ? '' : s.min) + '" placeholder="무제한" data-ch="reMin" data-i="' + i + '" aria-label="재생 시간(분)">분' +
          '<button class="btn95 sq" data-act="reMove" data-i="' + i + '" data-v="-1" aria-label="위로">▲</button><button class="btn95 sq" data-act="reMove" data-i="' + i + '" data-v="1" aria-label="아래로">▼</button><button class="btn95 sq" data-act="reDel" data-i="' + i + '" aria-label="빼기">×</button></div>';
      }).join('') + '<div class="btnrow"><button class="btn95" data-act="reAdd">테이프 추가</button></div>') +
      '<p class="para small muted">시간을 비우면 무제한, 직접 멈출 때까지 재생해요. 루틴은 자동 재생 일정에도 넣을 수 있어요.</p>' +
      '</div><div class="dlgfoot"><div class="btnrow">' + (r.id ? '<button class="btn95" data-act="reDelete">삭제</button>' : '') + '<button class="btn95 focus" data-act="reSave">확인</button><button class="btn95" data-go="library">취소</button></div></div>' }) + iconRow(SHORTCUTS(), '바로 가기'));
  };

  /* ════════ 추억 ════════ */
  var mem = PT.screens.memories = { tab: 'list', sel: null, pos: 0, playing: true, month: null, filterTape: null, edit: false };
  function memX(m, f) {
    var a = PT.ACTS[m.act] || {}, room = PT.ROOMS[m.room] || PT.ROOMS.home, spot = (a.spot && room.spots[a.spot]) || { x: 140, b: 30 };
    var x0 = Math.max(10, spot.x - 80);
    return Math.round(x0 + (spot.x - x0) * Math.min(1, f * 1.6));
  }
  function memScene(m, f) {
    var a = PT.ACTS[m.act] || {}, room = PT.ROOMS[m.room] || PT.ROOMS.home, spot = (a.spot && room.spots[a.spot]) || { x: 140, b: 30 };
    var x = memX(m, f);
    return '<div class="stage"><div style="position:absolute;inset:0;filter:sepia(.2) saturate(1.1)">' + PT.roomHTML(m.room) + '</div>' +
      '<div class="momo" id="mem-momo" style="left:' + x + 'px;bottom:' + spot.b + 'px;transition:left 1s steps(4)"><div style="position:relative;animation:' + (mem.playing ? (a.anim === 'hop' ? 'hop .45s ease-in-out infinite' : 'bob 1s steps(2) infinite') : 'none') + '"><div style="transform:' + (m.act === 'handstand' ? 'rotate(180deg)' : 'none') + '">' + PT.charSprite({ id: m.char, state: a.prop === 'sleep' ? 'sleep' : m.state && m.state !== 'sick' && m.state !== 'dirty' ? m.state : 'happy', scale: 3, outfit: m.outfit, label: false }) + '</div>' + (a.prop !== 'sleep' ? '<div class="propslot" id="mem-prop" style="visibility:' + (f > 0.6 ? 'visible' : 'hidden') + '">' + PT.propHTML(a.prop) + '</div>' : '') + '</div></div></div>';
  }
  mem.list = function () {
    var S = PT.S, list = S.memories;
    if (mem.filterTape) list = list.filter(function (m) { return m.tape === mem.filterTape; });
    if (mem.tab === 'fav') list = list.filter(function (m) { return m.fav; });
    return list;
  };
  mem.render = function () {
    var S = PT.S, unread = S.letters.some(function (l) { return !l.read; });
    var title = { list: '추억', fav: '즐겨찾기', month: '월간 하이라이트', year: '연간 결산', letters: '편지' }[mem.tab];
    var list = mem.list(), body, m = null;
    if (mem.tab === 'month') body = mem.monthly();
    else if (mem.tab === 'year') body = mem.yearly();
    else if (mem.tab === 'letters') body = mem.letters();
    else if (!list.length) body = (mem.filterTape ? '<div class="btnrow"><button class="btn95" data-act="memClearFilter">전체 추억 보기</button></div>' : '') +
      '<p class="para">' + (mem.tab === 'fav' ? '즐겨찾기한 추억이 없어요. 추억을 열고 즐겨찾기를 눌러 보세요.' : '아직 녹화된 추억이 없어요. TV에서 녹화를 눌러 보세요.') + '</p>';
    else {
      m = list.filter(function (x) { return x.id === mem.sel; })[0] || list[0];
      mem.sel = m.id;
      var today = PT.mdKey(PT.now()), todayKey = PT.dateKey(PT.now());
      var onThisDay = S.memories.filter(function (x) { return PT.mdKey(x.t) === today && PT.dateKey(x.t) !== todayKey; })[0];
      body = '<div class="listview"><div class="lvhead" style="grid-template-columns:minmax(0,1fr) 54px 64px" aria-hidden="true"><span>이름</span><span>날짜</span><span>종류</span></div><ul class="plain">' + list.map(function (x) {
        var on = x.id === m.id, xd = new Date(x.t);
        return '<li><button class="row98' + (on ? ' sel' : '') + '" data-act="memPick" data-id="' + x.id + '" aria-pressed="' + on + '" aria-haspopup="dialog" style="display:grid;grid-template-columns:minmax(0,1fr) 54px 64px;padding:0"><span style="display:flex;align-items:center;gap:6px;padding-left:4px;white-space:nowrap;overflow:hidden">' + TAPEICO + esc(x.title) + (x.fav ? ' ' + X.star : '') + '</span><span class="num" style="padding-left:6px">' + (xd.getMonth() + 1) + '.' + PT.p2(xd.getDate()) + '</span><span style="padding-left:6px;white-space:nowrap;overflow:hidden">' + (x.auto ? '자동 녹화' : '직접 녹화') + '</span></button></li>';
      }).join('') + '</ul></div>' +
        (onThisDay ? '<div class="notice" style="margin-top:4px">' + TAPEICO + '<button class="row98" data-act="memPick" data-id="' + onThisDay.id + '" style="min-height:0;padding:0">오늘의 추억 · ' + new Date(onThisDay.t).getFullYear() + '년 같은 날 「' + esc(onThisDay.title) + '」</button></div>' : '') +
        (mem.filterTape ? '<div class="btnrow" style="margin-top:4px"><button class="btn95" data-act="memClearFilter">T-' + esc(mem.filterTape) + '만 보는 중 · 전체 보기</button></div>' : '') +
        '<p class="para small muted" style="margin:6px 4px 3px">추억을 누르면 미디어 플레이어로 다시 볼 수 있어요. 다시 봐도 지금 모모의 상태는 그대로예요.</p>';
    }
    var main = win({ title: 'C:\\포켓티비\\' + title, icon: '#E83A7A', cls: 'fill', menu: [['file', '파일'], ['view', '보기'], ['help', '도움말']],
      body: '<div class="panel wscroll" style="padding:6px">' + body + '</div>',
      status: [{ html: (mem.tab === 'list' || mem.tab === 'fav' ? list.length + '개 개체' : title) }, { w: 76, html: '전체 ' + S.memories.length }] });
    var icons = iconRow([
      { g: 'list', label: '목록', act: 'memTab', v: 'list', on: mem.tab === 'list' },
      { g: 'star', label: '즐겨찾기', act: 'memTab', v: 'fav', on: mem.tab === 'fav' },
      { g: 'cal', label: '월간', act: 'memTab', v: 'month', on: mem.tab === 'month' },
      { g: 'chart', label: '연간', act: 'memTab', v: 'year', on: mem.tab === 'year' },
      { g: 'mail', label: unread ? '편지 ●' : '편지', act: 'memTab', v: 'letters', on: mem.tab === 'letters' },
      { g: 'play', label: '다시 보기', act: 'memPick', id: m ? m.id : '', dis: !m },
      { g: 'pic', label: '이미지', act: 'memShare', id: m ? m.id : '', dis: !m },
      { g: 'tv', label: 'TV', go: 'tv' }], '추억 메뉴');
    return page('memories', main + icons + (m && mem.playOpen ? mem.player(m) : ''));
  };
  mem.playOpen = false;
  mem.player = function (m) {
    var len = 12, f = mem.pos / len, dt = new Date(m.t);
    var stamp = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'][dt.getMonth()] + '.' + PT.p2(dt.getDate()) + ' ' + dt.getFullYear();
    return dlgPop({ title: '미디어 플레이어 - ' + esc(m.title), icon: '#E83A7A', closeAct: 'memClose', body:
      '<div class="screen memscreen" id="mem-screen">' + memScene(m, f) +
      '<div class="osd" style="position:absolute;left:8px;top:6px;font-size:13px">' + (mem.playing ? '▶ PLAY' : '❚❚ PAUSE') + '</div><div class="stamp" style="position:absolute;right:8px;bottom:4px;font-size:15px">' + stamp + '</div></div>' +
      '<div class="transport"><button class="btn95" data-act="memRew" aria-label="처음으로 되감기">◀◀</button><button class="btn95' + (mem.playing ? ' down' : '') + '" data-act="memPlay" aria-label="재생">▶</button><button class="btn95' + (!mem.playing ? ' down' : '') + '" data-act="memPause" aria-label="일시정지">❚❚</button>' +
      '<div class="slider" aria-hidden="true"><div class="track"></div><div class="thumb" id="mem-thumb" style="left:' + Math.round(f * 100) + '%"></div></div><span class="timebox num" id="mem-time">0:' + PT.p2(mem.pos) + ' / 0:' + len + '</span></div>' +
      (mem.edit ? '<div class="wbody" style="padding:6px 2px"><div class="frow"><label for="mt">제목:</label><input id="mt" class="field" maxlength="20" value="' + esc(m.title) + '" data-ch="memTitle" data-id="' + m.id + '"></div><label class="small muted" for="mm">메모 · 그날의 기분이나 일상</label><textarea id="mm" class="input" maxlength="200" data-ch="memMemo" data-id="' + m.id + '">' + esc(m.memo) + '</textarea><div class="btnrow"><button class="btn95 focus" data-act="memEdit">확인</button></div></div>'
        : (m.memo ? '<p class="para pre small" style="padding:6px 4px 0">' + esc(m.memo) + '</p>' : '') +
          '<div class="btnrow" style="padding:6px 2px 2px"><button class="btn95' + (m.fav ? ' down' : '') + '" data-act="memFav" data-id="' + m.id + '" aria-pressed="' + m.fav + '">' + (m.fav ? X.star : X.starO) + ' 즐겨찾기</button><button class="btn95" data-act="memEdit">제목·메모...</button><button class="btn95" data-act="memShare" data-id="' + m.id + '">이미지로 저장</button></div>'),
      status: [{ html: (mem.playing ? '재생 중' : '일시정지') + ' · ' + esc(m.how) }, { w: 76, html: 'T-' + esc(m.tape || '01') }] });
  };
  mem.monthly = function () {
    var S = PT.S, mk = mem.month || PT.monthKey(PT.now());
    var y = +mk.slice(0, 4), mo = +mk.slice(5);
    var mm = S.monthly[mk] || { traits: {}, tapes: {}, coins: 0, cares: 0, acts: {} };
    var list = S.memories.filter(function (m) { return PT.monthKey(m.t) === mk; });
    var topActs = Object.keys(mm.acts).sort(function (a, b) { return mm.acts[b] - mm.acts[a]; }).slice(0, 3);
    var topTapes = Object.keys(mm.tapes).sort(function (a, b) { return mm.tapes[b] - mm.tapes[a]; }).slice(0, 3);
    return '<div class="between"><button class="btn95 sq" data-act="memMonth" data-v="-1" aria-label="이전 달">◀</button><h2 class="t15">' + y + '년 ' + mo + '월 하이라이트</h2><button class="btn95 sq" data-act="memMonth" data-v="1" aria-label="다음 달">▶</button></div>' +
      '<div class="tiles three">' + [['추억', list.length + '개'], ['교감', mm.cares + '번'], ['모은 코인', mm.coins]].map(tile).join('') + '</div>' +
      '<div class="facts" style="grid-template-columns:96px minmax(0,1fr)"><span>자주 한 일:</span><span>' + (topActs.map(function (a) { return PT.ACTS[a] ? PT.ACTS[a].label + ' ' + mm.acts[a] + '회' : ''; }).join(', ') || '-') + '</span><span>많이 본 테이프:</span><span>' + (topTapes.map(function (id) { var t = PT.tapeById(id); return t ? t.name + ' ' + mm.tapes[id] + '회' : ''; }).join(', ') || '-') + '</span></div>' +
      '<div class="listview"><ul class="plain">' + (list.length ? list.map(function (x) { var xd = new Date(x.t); return '<li><button class="row98" data-act="memOpen" data-id="' + x.id + '">' + TAPEICO + '<span class="num" style="width:36px">' + (xd.getMonth() + 1) + '.' + PT.p2(xd.getDate()) + '</span><span class="grow">' + esc(x.title) + '</span></button></li>'; }).join('') : '<li class="row98">이 달의 추억이 없어요</li>') + '</ul></div>';
  };
  mem.yearly = function () {
    var S = PT.S, y = new Date(PT.now()).getFullYear(), keys = Object.keys(S.monthly).filter(function (k) { return k.indexOf(y + '-') === 0; });
    var sum = { coins: 0, cares: 0, acts: {}, tapes: {} };
    keys.forEach(function (k) { var m = S.monthly[k]; sum.coins += m.coins; sum.cares += m.cares; Object.keys(m.acts).forEach(function (a) { sum.acts[a] = (sum.acts[a] || 0) + m.acts[a]; }); Object.keys(m.tapes).forEach(function (a) { sum.tapes[a] = (sum.tapes[a] || 0) + m.tapes[a]; }); });
    var mems = S.memories.filter(function (m) { return new Date(m.t).getFullYear() === y; });
    var tr = PT.topTraits(2).map(function (k) { return PT.TRAITS[k].name; });
    var topAct = Object.keys(sum.acts).sort(function (a, b) { return sum.acts[b] - sum.acts[a]; })[0];
    var topTape = Object.keys(sum.tapes).sort(function (a, b) { return sum.tapes[b] - sum.tapes[a]; })[0];
    var bars = '', mx = 1, curM = new Date(PT.now()).getMonth() + 1;
    for (var i = 1; i <= 12; i++) { var c = mems.filter(function (m) { return new Date(m.t).getMonth() + 1 === i; }).length; mx = Math.max(mx, c); }
    for (var j = 1; j <= 12; j++) { var cc = mems.filter(function (m) { return new Date(m.t).getMonth() + 1 === j; }).length; bars += '<div class="bar-col"><span class="bar-fill' + (j === curM ? ' now' : '') + '" style="height:' + Math.max(cc ? 4 : 1, Math.round(cc / mx * 56)) + 'px"></span><span class="bar-lbl">' + j + '</span></div>'; }
    return '<h2 class="t15">' + y + ' 모모와 함께한 한 해</h2>' +
      '<div class="tiles two">' + [['함께한 날', PT.daysTogether() + '일'], ['녹화한 추억', mems.length + '개'], ['교감', sum.cares + '번'], ['모은 코인', sum.coins]].map(tile).join('') + '</div>' +
      '<div class="facts" style="grid-template-columns:96px minmax(0,1fr)"><span>올해의 활동:</span><span>' + (topAct ? PT.ACTS[topAct].label : '-') + '</span><span>올해의 테이프:</span><span>' + (topTape && PT.tapeById(topTape) ? PT.tapeById(topTape).name : '-') + '</span><span>모모의 성격:</span><span>' + (tr.join(', ') || '아직 형성 중') + '</span><span>모은 테이프:</span><span>' + allTapes().filter(function (t) { return PT.owns(t.id); }).length + '개</span></div>' +
      '<div class="small muted">달마다 남긴 추억 (이번 달 강조)</div><div class="bars">' + bars + '</div>';
  };
  mem.letters = function () {
    var S = PT.S;
    if (!S.letters.length) return '<p class="para">모모는 함께한 지 7일마다 편지를 써요. 다음 편지까지 ' + (7 - (PT.daysTogether() % 7)) + '일 남았어요.</p>';
    return '<div class="listview"><ul class="plain">' + S.letters.map(function (l) { var dd = new Date(l.t); return '<li><button class="row98" data-act="openLetter" data-id="' + l.id + '">' + X.mail + '<span class="grow' + (l.read ? '' : ' bold') + '">' + esc(l.title) + '.txt' + (l.read ? '' : ' (새 편지)') + '</span><span class="num">' + (dd.getMonth() + 1) + '.' + PT.p2(dd.getDate()) + '</span></button></li>'; }).join('') + '</ul></div>';
  };
  PT.fitStage = function (scr) {
    if (!scr) return;
    var st = scr.querySelector('.stage'); if (!st) return;
    var W = scr.clientWidth, H = scr.clientHeight, s;
    if (!W || !H) return;
    var tall = H / W > 248 / 344;
    s = tall ? W / 344 : Math.max(W / 344, H / 248);
    st.classList.toggle('bottom', tall);
    st.style.height = '';
    st.style.setProperty('--sc', s.toFixed(4));
  };
  mem.tick = function () {
    if (!mem.playOpen || !mem.playing || (mem.tab !== 'list' && mem.tab !== 'fav') || mem.edit || document.querySelector('.pop')) return;
    mem.pos = mem.pos >= 12 ? 0 : mem.pos + 1;
    var m = mem.list().filter(function (x) { return x.id === mem.sel; })[0], f = mem.pos / 12;
    var mo = document.getElementById('mem-momo');
    if (!m || !mo) return;
    mo.style.left = memX(m, f) + 'px';
    var pr = document.getElementById('mem-prop'); if (pr) pr.style.visibility = f > 0.6 ? 'visible' : 'hidden';
    var th = document.getElementById('mem-thumb'); if (th) th.style.left = Math.round(f * 100) + '%';
    var tm = document.getElementById('mem-time'); if (tm) tm.textContent = '0:' + PT.p2(mem.pos) + ' / 0:12';
  };

  /* ════════ 친구 고르기 ════════ */
  /* 친구 고르기: 네 명을 한 줄에, 고른 친구 설명 한 줄, 이름 짓기, 확인 — 스크롤 없이 한 창에 */
  var cs = PT.screens.charselect = { sel: null, draft: null };
  cs.render = function () {
    var cur = PT.S.character;
    if (!cs.sel) { cs.sel = cur || 'vidi'; cs.draft = null; }
    var meta = PT.charMeta(cs.sel);
    var nameVal = cs.draft != null ? cs.draft : ((PT.S.names || {})[cs.sel] || '');
    return page('tv', win({ title: cur ? '친구 바꾸기' : '함께 지낼 친구 고르기', icon: '#FFE45A', btns: 'help', close: cur ? 'settings' : null, cls: 'fill', body: '<div class="wbody cs-body">' +
      '<p class="para small">' + (cur ? '친구를 바꿔도 함께한 날, 추억, 코인은 그대로 이어져요.' : '함께 지낼 친구를 고르고 이름을 지어 주세요.') + '</p>' +
      '<div class="pickrow" role="radiogroup" aria-label="친구">' + PT.CHARACTERS.map(function (c) {
        var on = c.id === cs.sel;
        return '<button class="btn95 pickcard' + (on ? ' down' : '') + '" role="radio" aria-checked="' + on + '" data-act="pickChar" data-id="' + c.id + '">' +
          '<span class="pickart">' + PT.charSprite({ id: c.id, state: on ? 'happy' : 'idle', scale: 2, label: false }) + '</span>' +
          '<span class="pname">' + esc(PT.charName(c.id)) + '</span><span class="pmotif">' + c.motif + '</span></button>';
      }).join('') + '</div>' +
      '<div class="notice cs-desc">' + esc(meta.motif) + ' · ' + esc(meta.desc) + '</div>' +
      '<div class="frow"><label for="csname"><u>이</u>름(N):</label><input id="csname" class="field" maxlength="8" value="' + esc(nameVal) + '" placeholder="' + esc(meta.name) + '" data-ch="csName" autocomplete="off"><button class="btn95" data-act="csReset" style="flex:none">기본 이름</button></div>' +
      '<p class="para small muted">비워 두면 ‘' + esc(meta.name) + '’로 불러요. 최대 8글자.</p>' +
      '</div><div class="dlgfoot"><div class="btnrow"><button class="btn95 focus" data-act="charOk">확인</button>' + (cur ? '<button class="btn95" data-act="charCancel">취소</button>' : '') + '</div></div>' }) + iconRow(SHORTCUTS(), '바로 가기'));
  };

  /* 개발용: 상태 강제 전환과 4캐릭터 × 6상태 갤러리 (?debug=1) */
  function debugPanel() {
    var f = PT.R.forceState || 'auto';
    return grp('테스트 도구', '<div class="small muted">현재 시각: ' + new Date(PT.now()).toLocaleString('ko-KR') + '</div><div class="tools">' +
      [['h1', '+1시간'], ['m10', '+10분'], ['d1', '+1일'], ['d7', '+7일'], ['reset', '시계 원래대로'], ['coin', '+500코인'], ['bc', '특별 방송'], ['invite', '놀자 요청'], ['rain', '비 ON/OFF'], ['away', '3일 미접속']].map(function (b) { return '<button class="btn95 ctl-s" data-act="dbg" data-v="' + b[0] + '">' + b[1] + '</button>'; }).join('') + '</div>') +
      grp('캐릭터 상태 테스트', '<div class="tools">' + ['auto'].concat(PT.CHAR_STATES).map(function (k) { return '<button class="btn95 ctl-s' + (f === k ? ' down' : '') + '" data-act="dbgState" data-v="' + k + '">' + (k === 'auto' ? '자동' : PT.STATE_NAMES[k] + ' ' + k) + '</button>'; }).join('') + '</div>' +
        '<div class="tools"><button class="btn95 ctl-s" data-act="dbg" data-v="bug">버그 +1</button><button class="btn95 ctl-s" data-act="dbg" data-v="sick">아프게</button><button class="btn95 ctl-s" data-act="dbg" data-v="bugs-age">버그 1시간 방치</button></div>' +
        '<div class="gallery">' + PT.CHARACTERS.map(function (c) { return PT.CHAR_STATES.map(function (st) { return '<figure>' + PT.charSprite({ id: c.id, state: st, scale: 2, label: c.name + ' ' + st }) + '<figcaption>' + c.id + '.' + st + '</figcaption></figure>'; }).join(''); }).join('') + '</div>');
  }

  /* ════════ 설정 (등록 정보 대화 상자) ════════ */
  var st = PT.screens.settings = { mode: 'weekday', tab: 'life' };
  st.render = function () {
    var S = PT.S, O = S.opts, wd = st.mode === 'weekday', times = S.life[st.mode], body;
    var debug = /debug=1/.test(location.search);
    var tabs = [['life', '생활 시간'], ['screen', '화면'], ['tv', '방송'], ['friend', '친구'], ['etc', '기타']];
    if (st.tab === 'life') {
      body = '<p class="para">모모가 이 시간에 맞춰 일어나고, 일하고, 잠들어요. ‘같이 일하기’와 ‘꿈나라’ 테이프도 이 시간에 끝나요.</p>' +
        '<div style="display:flex;gap:16px">' + rad('wk', '평일', wd, 'lifeMode', 'weekday') + rad('wk', '주말', !wd, 'lifeMode', 'weekend') + '</div>' +
        grp('생활 시간', [['wake', '기상'], ['work', '출근'], ['off', '퇴근'], ['sleep', '취침']].map(function (dd) {
          var tval = times[dd[0]], rest = dd[0] === 'work' || dd[0] === 'off';
          return '<div class="between"><label for="s-' + dd[0] + '">' + dd[1] + ':</label><span class="tools">' +
            (tval != null ? '<input id="s-' + dd[0] + '" class="tm" type="time" value="' + tval + '" data-ch="lifeTime" data-k="' + dd[0] + '">' : '<span class="muted" style="width:112px">(쉬는 날)</span>') +
            (rest ? '<button class="btn95 ctl-s" data-act="' + (tval != null ? 'lifeOff' : 'lifeOn') + '" data-k="' + dd[0] + '">' + (tval != null ? '쉬는 날' : '시간 넣기') + '</button>' : '') + '</span></div>';
        }).join(''));
    } else if (st.tab === 'screen') {
      body = '<div class="sunk" style="height:110px;display:flex;align-items:center;justify-content:center;background:linear-gradient(180deg,#7C6CD6,#E2C0F2)"><div class="win" style="width:150px"><div class="tbar" style="height:14px;font-size:9px"><span>미리 보기</span></div><div style="height:52px;margin-top:2px;background:#FFD6EC;box-shadow:inset 1px 1px #808080;display:flex;align-items:flex-end;justify-content:center">' + PT.charSprite({ scale: 1, label: false }) + '</div></div></div>' +
        grp('화면', chk('바탕화면에 반짝이는 별', '', O.dots, 'opt', 'dots') + chk('시작 마법사 보기', '앱을 열 때와 테이프를 꺼냈을 때', O.intro, 'opt', 'intro') + chk('버튼 효과음', '', O.beep, 'opt', 'beep') + chk('배경 소리', '테이프마다 빗소리·새소리 같은 환경음', O.sound, 'opt', 'sound'));
    } else if (st.tab === 'tv') {
      body = grp('특별 방송과 녹화', chk('랜덤 특별 방송', '날씨 뉴스, 요리 교실, 홈쇼핑이 가끔 나와요', O.bc, 'opt', 'bc') + chk('심야 라디오', '밤 11시 ~ 새벽 2시', O.radio, 'opt', 'radio') + chk('기념일 자동 녹화', '특별한 날을 저절로 남겨요', O.auto, 'opt', 'auto') + chk('테이프가 끝나면 알림', '테이프 시작·종료, 추억 녹화를 알려줘요', O.notify, 'opt', 'notify') + chk('실제 날씨 연동', '위치로 날씨를 받아 비가 오면 비 오는 날 테이프', O.weather, 'opt', 'weather'));
    } else if (st.tab === 'friend') {
      body = grp('함께 지내는 친구', '<div class="between"><span class="tools"><span class="portrait-sm">' + PT.charSprite({ scale: 2, label: false }) + '</span><span class="stack"><span class="t15">' + esc(PT.charName()) + '</span><span class="small muted">' + PT.charMeta().motif + '</span></span></span><button class="btn95" data-go="charselect">친구 바꾸기...</button></div>' +
        '<div class="frow"><label for="myname">이름:</label><input id="myname" class="field" maxlength="8" value="' + esc((PT.S.names || {})[PT.charId()] || '') + '" placeholder="' + esc(PT.charMeta().name) + '" data-ch="myName" autocomplete="off"></div><span class="small muted">비워 두면 기본 이름 ‘' + esc(PT.charMeta().name) + '’</span>') +
        grp('생일', '<div class="frow"><label for="bday">내 생일:</label><input id="bday" class="field" maxlength="5" placeholder="MM-DD" value="' + esc(O.bday) + '" data-ch="bday" style="flex:none;width:90px"></div><span class="small muted">그날 모모가 축하해 줘요</span>');
    } else {
      body = grp('미니 TV', '<p class="para small">작은 창으로 띄워 두고 일하면서 모모를 볼 수 있어요. 창을 닫아도 모모의 하루는 계속 흘러가요.</p><div class="btnrow"><button class="btn95" data-act="miniTV">미니 TV 창 열기</button></div>') +
        cloudGroup() +
        grp('데이터', '<p class="para small">' + (PT.cloud.status === 'in' ? '클라우드 저장과 별개로 파일로도 받아 둘 수 있어요.' : '저장된 데이터는 이 브라우저에만 있어요.') + '</p><div class="btnrow"><button class="btn95" data-act="export">백업 받기</button><button class="btn95" data-act="import">불러오기...</button><button class="btn95" data-act="resetAll">처음부터</button></div>') +
        (debug ? debugPanel() : '');
    }
    var tabName = tabs.filter(function (t) { return t[0] === st.tab; })[0][1];
    return page('settings', win({ title: '포켓티비 등록 정보 - ' + tabName, icon: '#A6CAF0', btns: 'help', close: 'tv', cls: 'fill', body: '<div class="dlg">' +
      '<div class="panel wscroll" role="tabpanel" aria-label="' + tabName + '">' + body + '</div>' +
      '<div class="btnrow" style="padding-top:10px"><button class="btn95 focus" data-go="tv">확인</button><button class="btn95" data-go="tv">취소</button><button class="btn95" data-act="apply">적용(A)</button></div></div>' }) +
      iconRow([
        { g: 'clock', label: '생활 시간', act: 'setTab', v: 'life', on: st.tab === 'life' },
        { g: 'monitor', label: '화면', act: 'setTab', v: 'screen', on: st.tab === 'screen' },
        { g: 'antenna', label: '방송', act: 'setTab', v: 'tv', on: st.tab === 'tv' },
        { g: 'face', label: '친구', act: 'setTab', v: 'friend', on: st.tab === 'friend' },
        { g: 'gear', label: '기타', act: 'setTab', v: 'etc', on: st.tab === 'etc' },
        { g: 'tv', label: '미니 TV', act: 'miniTV' },
        { g: 'disk', label: '백업', act: 'export' },
        { g: 'tv', label: 'TV', go: 'tv' }], '설정 메뉴') + (PT.cloud.ask ? cloudAsk() : ''));
  };

  /* 클라우드 저장: 로그인 상태와 마지막 동기화 시각 */
  function cloudGroup() {
    var C = PT.cloud, body;
    if (C.status === 'off') return '';
    if (C.status === 'loading') body = '<p class="para small">클라우드에 연결하는 중이에요...</p>';
    else if (C.status === 'out') body = '<p class="para small">구글 계정으로 로그인하면 휴대폰과 컴퓨터에서 같은 친구를 이어서 키울 수 있어요.</p><div class="btnrow"><button class="btn95" data-act="cloudLogin">구글로 로그인</button></div>';
    else {
      var d = new Date(C.lastSync);
      var when = C.busy ? '기록을 맞춰 보는 중...' : C.lastSync ? '마지막 동기화: ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일 ' + PT.p2(d.getHours()) + ':' + PT.p2(d.getMinutes()) : '아직 동기화 전이에요';
      body = '<p class="para small">' + esc(C.email) + '<br>' + when + '</p><div class="btnrow"><button class="btn95" data-act="cloudSync">지금 동기화</button><button class="btn95" data-act="cloudLogout">로그아웃</button></div>';
    }
    if (C.err) body += '<p class="para small cloud-err">' + esc(C.err) + '</p>';
    return grp('클라우드 저장', body);
  }
  /* 처음 로그인한 기기에 이미 기록이 있으면 어느 쪽을 쓸지 고른다 */
  function cloudAsk() {
    var a = PT.cloud.ask, L = a.local, Cl = a.cloud;
    function t(ms) { var d = new Date(ms); return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + PT.p2(d.getHours()) + ':' + PT.p2(d.getMinutes()); }
    var rows = [['친구', esc(L.name), esc(Cl.name)], ['함께한 날', L.days + '일', Cl.days + '일'], ['추억', L.mem + '개', Cl.mem + '개'], ['코인', L.coins, Cl.coins], ['마지막 저장', t(L.at), t(Cl.at)]];
    return dlgPop({ title: '어느 기록을 쓸까요?', icon: '#A6CAF0', closeAct: 'cloudCancel', body: '<div class="wbody" style="padding:10px 8px 8px;font-size:12px">' +
      '<p class="para small">이 기기와 클라우드에 서로 다른 기록이 있어요. 고르지 않은 쪽 기록은 사라져요.</p>' +
      '<table class="cmp"><tr><th></th><th>이 기기</th><th>클라우드</th></tr>' + rows.map(function (r) { return '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>'; }).join('') + '</table>' +
      '<div class="btnrow" style="padding-top:10px"><button class="btn95 focus" data-act="cloudUse" data-k="cloud">클라우드 기록</button><button class="btn95" data-act="cloudUse" data-k="local">이 기기 기록</button></div></div>' });
  }

  /* ════════ 상점 ════════ */

  /* ── 상점 상품 그림 (12×12 픽셀, [x, y, 너비, 높이, 색]) ── */
  var IK = '#2A2420', IW = '#FFFFFF', IR = '#E8303A', IY = '#F5C030';
  PT.ITEM_ART = {
    lamp: [[3, 1, 6, 1, IY], [2, 2, 8, 2, IY], [2, 4, 8, 1, '#C8902A'], [5, 5, 2, 5, IK], [3, 10, 6, 1, IK], [2, 11, 8, 1, IK]],
    radio: [[8, 0, 1, 1, IK], [7, 1, 1, 1, IK], [6, 2, 1, 1, IK], [1, 3, 10, 7, IK], [2, 4, 8, 5, '#C8783A'], [3, 5, 3, 3, '#5A3B28'], [4, 6, 1, 1, '#8A5A3A'], [7, 5, 2, 2, '#F4EFE6'], [7, 8, 2, 1, IK], [2, 10, 1, 1, IK], [9, 10, 1, 1, IK]],
    fishbowl: [[2, 2, 8, 1, '#DDEBFF'], [1, 3, 1, 6, '#4A7AC8'], [10, 3, 1, 6, '#4A7AC8'], [2, 3, 8, 7, '#7FB4F2'], [2, 3, 8, 1, '#A6CAF0'], [2, 10, 8, 1, '#4A7AC8'], [4, 6, 3, 2, '#E8862A'], [3, 5, 1, 1, '#E8862A'], [3, 8, 1, 1, '#E8862A'], [6, 6, 1, 1, IK], [8, 4, 1, 1, IW], [7, 2, 1, 1, IW]],
    rug: [[1, 3, 10, 2, '#E8B04B'], [1, 5, 10, 2, '#D6338A'], [1, 7, 10, 2, '#E8B04B'], [1, 9, 1, 1, '#C8902A'], [3, 9, 1, 1, '#C8902A'], [5, 9, 1, 1, '#C8902A'], [7, 9, 1, 1, '#C8902A'], [9, 9, 1, 1, '#C8902A']],
    poster: [[2, 1, 8, 10, '#F4EFE6'], [3, 2, 6, 8, '#1A2A6C'], [5, 4, 2, 2, '#F5D300'], [4, 7, 1, 1, '#F5D300'], [7, 8, 1, 1, '#F5D300'], [7, 3, 1, 1, IW]],
    clock: [[2, 1, 8, 1, '#5A3B28'], [1, 2, 10, 1, '#5A3B28'], [2, 3, 8, 7, '#6E4A32'], [4, 4, 4, 4, '#F4EFE6'], [6, 5, 1, 2, IK], [5, 6, 1, 1, IK], [6, 10, 1, 1, '#E8B04B'], [5, 11, 2, 1, '#E8B04B']],
    strawberry: [[4, 1, 4, 1, '#2EA84A'], [5, 2, 2, 1, '#2EA84A'], [3, 3, 6, 4, IR], [4, 7, 4, 2, IR], [5, 9, 2, 1, IR], [4, 4, 1, 1, '#FFE45A'], [7, 5, 1, 1, '#FFE45A'], [5, 6, 1, 1, '#FFE45A'], [6, 8, 1, 1, '#FFE45A']],
    pudding: [[5, 1, 2, 1, IR], [4, 2, 4, 2, '#8A4A1A'], [3, 4, 6, 1, '#8A4A1A'], [3, 5, 6, 5, IY], [4, 6, 1, 2, '#FFE89A'], [1, 10, 10, 1, '#DDE4FF']],
    cocoa: [[4, 0, 1, 2, '#DDE4FF'], [6, 1, 1, 2, '#DDE4FF'], [2, 3, 7, 1, '#6A3418'], [2, 4, 7, 6, '#F4EFE6'], [9, 5, 2, 1, '#F4EFE6'], [10, 6, 1, 2, '#F4EFE6'], [9, 8, 2, 1, '#F4EFE6'], [4, 6, 1, 1, '#E83A7A'], [6, 6, 1, 1, '#E83A7A'], [4, 7, 3, 1, '#E83A7A'], [5, 8, 1, 1, '#E83A7A']],
    ballToy: [[4, 2, 4, 1, IR], [3, 3, 6, 6, IR], [2, 4, 8, 4, IR], [4, 9, 4, 1, IR], [2, 5, 8, 2, IW], [4, 3, 1, 1, '#FFB8B8']],
    blocks: [[1, 6, 4, 4, '#3D6FD8'], [2, 7, 2, 2, '#7FA8F0'], [6, 6, 4, 4, IY], [7, 7, 2, 2, '#FFE89A'], [3, 2, 4, 4, IR], [4, 3, 2, 2, '#FF8A8A']],
    plush: [[2, 1, 2, 2, '#A65A3C'], [8, 1, 2, 2, '#A65A3C'], [3, 2, 6, 5, '#C8783A'], [4, 4, 1, 1, IK], [7, 4, 1, 1, IK], [5, 5, 2, 1, '#F7EED6'], [3, 7, 6, 4, '#C8783A'], [5, 8, 2, 2, '#F7EED6'], [2, 8, 1, 2, '#A65A3C'], [9, 8, 1, 2, '#A65A3C']],
    pancake: [[5, 3, 2, 1, '#FFE45A'], [2, 4, 8, 2, '#E8B04B'], [3, 5, 5, 1, '#8A4A1A'], [2, 6, 8, 2, '#D69A3A'], [2, 8, 8, 1, '#E8B04B'], [1, 10, 10, 1, '#DDE4FF']],
    soup: [[5, 1, 1, 2, '#DDE4FF'], [7, 2, 1, 2, '#DDE4FF'], [2, 5, 8, 1, '#F5A030'], [2, 6, 8, 3, '#F4EFE6'], [3, 9, 6, 1, '#F4EFE6'], [4, 10, 4, 1, '#C4C4D0']],
    onigiri: [[5, 2, 2, 1, IW], [4, 3, 4, 1, IW], [3, 4, 6, 2, IW], [2, 6, 8, 3, IW], [4, 7, 4, 2, '#2A3A2A'], [1, 9, 10, 1, '#C4C4D0']],
    tart: [[5, 3, 2, 1, IR], [3, 4, 2, 1, IR], [7, 4, 2, 1, IR], [3, 5, 6, 1, '#F7A3C8'], [2, 6, 8, 3, '#D69A3A'], [3, 9, 6, 1, '#B8782A']]
  };
  function artSVG(rects, px) { px = px || 3; return '<svg width="' + 12 * px + '" height="' + 12 * px + '" viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true">' + rects.map(function (r) { return '<rect x="' + r[0] + '" y="' + r[1] + '" width="' + r[2] + '" height="' + r[3] + '" fill="' + r[4] + '"/>'; }).join('') + '</svg>'; }
  /* 상품 그림: 테이프는 라벨 색 카세트, 의상은 지금 친구가 입은 모습, 창 색은 작은 창 */
  PT.itemIcon = function (cat, it) {
    var inner;
    if (cat === 'tape') {
      var c = (it.label || {}).color || '#F25AA3';
      inner = artSVG([[1, 3, 10, 7, '#1A1A2A'], [2, 4, 8, 1, c], [2, 5, 8, 2, '#F7EED6'], [3, 8, 2, 1, '#CFCFDA'], [7, 8, 2, 1, '#CFCFDA'], [5, 8, 2, 1, '#6A3418']]);
    } else if (cat === 'outfit') {
      inner = PT.charSprite({ state: 'happy', scale: 2, outfit: it.id, label: false });
    } else if (cat === 'frame') {
      inner = artSVG([[0, 2, 12, 9, '#C0C0C0'], [1, 3, 6, 2, it.colors[0]], [7, 3, 4, 2, it.colors[1]], [9, 3, 1, 1, '#FFFFFF'], [1, 6, 10, 4, '#FFFFFF'], [2, 7, 5, 1, '#C4C4D0'], [2, 8, 3, 1, '#C4C4D0']]);
    } else if (it.id === 'cookie') {
      inner = PT.itemSprite('cookie', 3);
    } else if (PT.ITEM_ART[it.id]) {
      inner = artSVG(PT.ITEM_ART[it.id]);
    } else {
      inner = '';
    }
    return '<span class="shopicon' + (cat === 'outfit' ? ' wide' : '') + '" aria-hidden="true">' + inner + '</span>';
  };
  var shop = PT.screens.shop = { cat: 'tape', preview: null };
  /* 미리보기: 테이프는 그 테이프의 방에서 친구가 첫 행동을 하는 모습, 가구는 집에 놓은 모습, 의상은 입은 모습 */
  shop.previewWin = function () {
    var S = PT.S, p = shop.preview, room, act, outfit = S.outfit, name, desc, buy = '', extraFurn = null;
    if (p.cat === 'tape') {
      var t = PT.tapeById(p.id); if (!t) return '';
      room = t.room || (t.scenes && t.scenes[0].room) || 'home'; act = (t.acts && t.acts[0]) || (t.scenes && t.scenes[0].act) || 'window';
      if (t.outfit) outfit = t.outfit;
      name = t.name; desc = t.desc + ' · ' + PT.MODE_NAMES[t.mode] + (t.dur && t.mode === 'timed' ? ' ' + t.dur + '분' : '');
      buy = PT.owns(t.id) ? '<button class="btn95" disabled>보유</button>' : '<button class="btn95 focus" data-act="buyTape" data-id="' + t.id + '">' + PT.price(t.unlock) + '코인에 사기</button>';
    } else {
      var it = PT.itemDef(p.id); if (!it) return '';
      name = it.name; desc = it.desc || '';
      room = 'home';
      if (p.cat === 'furniture') { act = it.act || 'window'; extraFurn = it.id; }
      else { act = 'window'; outfit = it.id; }
      var own = p.cat === 'furniture' ? S.furniture.indexOf(it.id) >= 0 : S.outfits.indexOf(it.id) >= 0;
      buy = own ? '<button class="btn95" disabled>' + (p.cat === 'furniture' ? (PT.placed(it.id) ? '배치됨' : '보관 중') : '보유') + '</button>' : '<button class="btn95 focus" data-act="buy" data-id="' + it.id + '" data-cat="' + p.cat + '">' + PT.price(it) + '코인에 사기</button>';
    }
    var a = PT.ACTS[act] || {}, R0 = PT.ROOMS[room] || PT.ROOMS.home, spot = (a.spot && R0.spots[a.spot]) || { x: 140, b: 30 };
    /* 가구 미리보기는 잠깐 그 가구를 놓은 집을 그림 */
    var saved = PT.decor();
    if (extraFurn && !PT.placed(extraFurn)) {
      var tmp = Object.assign({}, saved);
      var sl = PT.SLOTS.filter(function (x) { return PT.fitsSlot(extraFurn, x) && !tmp[x.id]; })[0] || PT.SLOTS.filter(function (x) { return PT.fitsSlot(extraFurn, x); })[0];
      if (sl) tmp[sl.id] = extraFurn;
      S.decor = tmp;
    }
    var roomHTML = PT.roomHTML(room);
    S.decor = saved;
    var scene = '<div class="screen pvscreen" data-fit><div class="stage"><div style="position:absolute;inset:0">' + roomHTML + '</div>' +
      '<div class="momo" style="left:' + spot.x + 'px;bottom:' + spot.b + 'px"><div style="position:relative;animation:bob 1s steps(2) infinite">' + PT.charSprite({ state: a.prop === 'sleep' ? 'sleep' : 'happy', scale: 3, outfit: outfit, label: false }) +
      (a.prop && a.prop !== 'sleep' ? '<div class="propslot">' + PT.propHTML(a.prop) + '</div>' : '') + '</div></div></div>' +
      '<div class="osd" style="position:absolute;left:8px;top:6px;font-size:12px">PREVIEW ▶</div><div class="osd" style="position:absolute;left:8px;bottom:4px;font-size:11px">' + esc(a.label || '') + '</div></div>';
    return dlgPop({ title: '미리보기 - ' + esc(name), icon: '#E83A7A', closeAct: 'shopPreviewClose', body: scene +
      '<div class="wbody" style="padding:6px 4px 4px;gap:6px"><p class="para small">' + esc(desc) + '</p><div class="btnrow">' + buy + '<button class="btn95" data-act="shopPreviewClose">닫기</button></div></div>' });
  };
  shop.render = function () {
    var S = PT.S, cat = shop.cat, items, body = '';
    function row(name, desc, btn, act, id, dis, icon, pv) {
      return '<div class="row98 shoprow">' + (pv ? '<button class="pvbtn" data-act="shopPreview" data-id="' + id + '" data-cat="' + cat + '" aria-label="' + esc(name) + ' 미리보기">' + (icon || '') + '<span class="pvtag">미리보기</span></button>' : (icon || '')) + '<span class="stack grow"><span>' + esc(name) + '</span><span class="small muted">' + esc(desc) + '</span></span><button class="btn95 num" style="min-width:72px"' + (dis || !act ? ' disabled' : ' data-act="' + act + '" data-id="' + id + '" data-cat="' + cat + '"') + '>' + btn + '</button></div>';
    }
    if (cat === 'tape') {
      body = PT.TAPES.filter(function (t) { return t.unlock.t === 'coin'; }).map(function (t) { var own = PT.owns(t.id); return row(t.name, t.desc, own ? '보유' : PT.price(t.unlock) + '코인', own ? '' : 'buyTape', t.id, own, PT.itemIcon('tape', t), true); }).join('') +
        '<p class="para small muted" style="padding:6px 4px">그 밖의 테이프는 친밀도, 활동, 계절, 기념일로 얻어요.</p>';
    } else if (cat === 'bag') {
      var keys = Object.keys(S.inventory).filter(function (k) { return S.inventory[k] > 0; });
      body = keys.length ? keys.map(function (k) { var it = PT.itemDef(k); return it ? row(it.name + ' ×' + S.inventory[k], it.desc || '요리 교실에서 받은 음식', it.cat === 'food' ? '먹이기' : '선물하기', 'useItem', k, false, PT.itemIcon(it.cat, it)) : ''; }).join('') : '<p class="para small" style="padding:6px 4px">가방이 비었어요. 음식이나 장난감을 사 보세요.</p>';
    } else {
      body = PT.SHOP[cat].map(function (it) {
        var own = cat === 'furniture' ? S.furniture.indexOf(it.id) >= 0 : cat === 'outfit' ? S.outfits.indexOf(it.id) >= 0 : cat === 'frame' ? S.frames.indexOf(it.id) >= 0 : false;
        var pr = PT.price(it), sale = pr !== it.price;
        var lbl = cat === 'frame' && own ? (S.frame === it.id ? '사용 중' : '쓰기') : own ? (cat === 'furniture' ? (PT.placed(it.id) ? '배치됨' : '보관 중') : '보유') : pr + '코인';
        var act = cat === 'frame' && own ? (S.frame === it.id ? '' : 'useFrame') : own ? '' : 'buy';
        return row(it.name, (sale && !own ? '오늘 30% 할인 · ' : '') + (it.desc || '') + (cat === 'food' || cat === 'toy' ? (S.inventory[it.id] ? ' · 가방에 ' + S.inventory[it.id] + '개' : '') : ''), lbl, act, it.id, !act, PT.itemIcon(cat, it), cat === 'furniture' || cat === 'outfit');
      }).join('');
    }
    return page('', win({ title: '모모 상점', icon: '#E83A7A', close: 'tv', cls: 'fill', body: '<div class="dlg">' +
      tabstrip(PT.SHOP_CATS, cat, 'shopCat') + '<div class="panel wscroll" style="padding:4px"><div class="listview">' + body + '</div></div>' +
      '<p class="para small muted" style="padding:8px 2px 0">기본 식사(먹이기)는 언제나 무료예요. 코인은 특별한 간식, 가구, 옷, 테이프에만 써요.</p></div>',
      status: [{ html: '그림을 누르면 미리보기' }, { w: 96, html: '<span id="coins2" class="num">' + S.coins + '</span> 코인' }] }) + iconRow(SHORTCUTS(), '바로 가기') + (shop.preview ? shop.previewWin() : ''));
  };

  /* ════════ 성장 기록 ════════ */
  PT.screens.profile = {
    render: function () {
      var S = PT.S, si = PT.stageIdx(), days = PT.daysTogether(), lv = PT.intimacyLv();
      var nextLv = PT.INTIMACY[lv] != null ? PT.INTIMACY[lv] : null;
      var sh = PT.traitShares(), tr = PT.topTraits(2);
      return page('', win({ title: '모모의 성장 기록.txt', icon: '#FFE45A', close: 'tv', cls: 'fill', body: '<div class="wbody wscroll">' +
        '<div style="display:flex;gap:12px;align-items:center"><div class="portrait-sm">' + PT.charSprite({ state: PT.charState(), scale: 3, outfit: S.outfit }) + '</div>' +
        '<div class="stack"><span class="small accent">함께한 지 ' + days + '일</span><span class="t18">' + PT.STAGES[si].name + '</span><span class="small">성격: ' + (tr.length ? tr.map(function (k) { return PT.TRAITS[k].name; }).join(' · ') : '아직 형성 중') + '</span><span class="small">친밀도 Lv.' + lv + (nextLv != null ? ' · 다음 레벨까지 ' + (nextLv - S.intimacy) + '점' : ' · 최고 레벨') + '</span></div></div>' +
        grp('성장 단계', '<div class="listview"><ul class="plain">' + PT.STAGES.map(function (s, i) {
          var done = days >= s.d;
          return '<li class="row98' + (i === si ? ' sel' : '') + '" style="min-height:34px' + (done ? '' : ';color:#808080') + '"><span class="num" style="width:40px">' + s.d + '일</span><span class="stack grow"><span>' + s.name + '</span><span class="small muted">' + s.perk + '</span></span><span style="width:16px">' + (done ? X.check : '') + '</span></li>';
        }).join('') + '</ul></div>') +
        grp('성격 형성 · 자주 한 활동', Object.keys(PT.TRAITS).map(function (k) {
          var pct = Math.round(sh[k] * 100), lead = k === tr[0];
          return '<div class="gauge"><span class="lbl" style="width:112px' + (lead ? ';font-weight:700' : '') + '">' + PT.TRAITS[k].name + '</span><div class="bar"><span class="fill' + (lead ? ' lead' : '') + '" style="width:' + pct + '%"></span></div><span class="val num" style="width:34px">' + pct + '%</span></div>';
        }).join('') + '<p class="para small muted">많이 한 활동에 따라 성격이 생기고, 성격에 따라 모모가 스스로 고르는 행동과 대사가 달라져요.</p>') +
        grp('기록', '<div class="small lh">쓰다듬기 ' + S.petTotal + '번 · 책 읽기 ' + (S.actCounts.read || 0) + '번 · 뜨개질 ' + (S.actCounts.knit || 0) + '번<br>테이프 완료 ' + Object.keys(S.tapeDone).reduce(function (a, k) { return a + S.tapeDone[k]; }, 0) + '번 · 추억 ' + S.memories.length + '개 · 편지 ' + S.letters.length + '통</div>') +
        '</div>' }) + iconRow(SHORTCUTS(), '바로 가기'));
    }
  };
})();

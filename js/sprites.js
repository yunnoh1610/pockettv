/* 포켓티비 — 픽셀 스프라이트와 캐릭터 상태
   픽셀 데이터는 data/pockettv-sprites.json 에서만 가져온다 (코드에 하드코딩하지 않음) */
(function () {
  PT.SPR = null;

  PT.loadSprites = function () {
    return fetch('data/pockettv-sprites.json').then(function (r) {
      if (!r.ok) throw new Error('sprites ' + r.status);
      return r.json();
    }).then(function (j) { PT.SPR = j; return j; });
  };

  /* PixelSprite: 캐릭터·아이템 공용. 한 칸 = scale px, 픽셀이 뭉개지지 않게 crispEdges */
  PT.pixelSprite = function (o) {
    var rows = o.rows || [], pal = o.palette || (PT.SPR && PT.SPR.palette) || {}, scale = o.scale || 6;
    var w = rows.reduce(function (m, r) { return Math.max(m, r.length); }, 0), h = rows.length;
    var out = '';
    rows.forEach(function (row, y) {
      /* 같은 색이 이어지는 칸은 한 사각형으로 묶어 DOM을 줄인다 */
      var x = 0;
      while (x < row.length) {
        var k = row[x];
        if (k === '.' || !pal[k]) { x++; continue; }
        var run = 1;
        while (x + run < row.length && row[x + run] === k) run++;
        out += '<rect x="' + x + '" y="' + y + '" width="' + run + '" height="1" fill="' + pal[k] + '"/>';
        x += run;
      }
    });
    if (o.extra) out += o.extra;
    var a11y = o.ariaLabel ? ' role="img" aria-label="' + PT.esc(o.ariaLabel) + '"' : ' aria-hidden="true"';
    return '<svg class="sprite' + (o.cls ? ' ' + o.cls : '') + '" width="' + w * scale + '" height="' + h * scale + '" viewBox="0 0 ' + w + ' ' + h + '" shape-rendering="crispEdges"' + a11y + '>' + out + '</svg>';
  };
  PT.itemSprite = function (key, scale, label) {
    if (!PT.SPR || !PT.SPR.items[key]) return '';
    return PT.pixelSprite({ rows: PT.SPR.items[key], scale: scale || 3, ariaLabel: label });
  };

  /* ── 캐릭터 ── */
  PT.charId = function () { return (PT.S && PT.S.character) || 'vidi'; };
  PT.charMeta = function (id) { return PT.CHARACTERS.filter(function (c) { return c.id === (id || PT.charId()); })[0] || PT.CHARACTERS[0]; };
  /* 사용자가 지은 이름이 있으면 그 이름, 없으면 기본 이름 */
  PT.charName = function (id) {
    var meta = PT.charMeta(id), names = (PT.S && PT.S.names) || {};
    return names[meta.id] || meta.name;
  };
  PT.cleanName = function (v) { return String(v || '').replace(/[<>&"'`\\$]/g, '').replace(/\s+/g, ' ').trim().slice(0, 8); };
  PT.setName = function (id, v) {
    var S = PT.S, meta = PT.charMeta(id), n = PT.cleanName(v);
    if (!S.names) S.names = {};
    if (!n || n === meta.name) delete S.names[meta.id]; else S.names[meta.id] = n;
    return PT.charName(id);
  };

  /* 이름 바꾸기: 대사·문구의 "모모"를 고른 캐릭터 이름으로 (받침에 맞춰 조사도 바꿈) */
  PT.nm = function (s) {
    if (s == null || !PT.S || !PT.S.character) return s;
    var n = PT.charName();
    return String(s).replace(/모모(이가|이야|가|는|를|와|랑|야|아|이|의)?/g, function (_, j) {
      if (!j) return n;
      var map = { '가': ['이', '가'], '이가': ['이', '가'], '이야': ['이야', '야'], '는': ['은', '는'], '를': ['을', '를'], '와': ['과', '와'], '랑': ['이랑', '랑'], '야': ['아', '야'], '아': ['아', '야'], '이': ['이', '가'], '의': ['의', '의'] }[j];
      return n + PT.josa(n, map[0], map[1]);
    });
  };

  /* 상태 판정. 우선순위 sick > sleep > eat(진행 중) > dirty > happy > idle */
  PT.charState = function () {
    var R = PT.R, S = PT.S, now = PT.now();
    if (R.forceState && R.forceState !== 'auto') return R.forceState;
    if (S.sick) return 'sick';
    if (PT.isAsleep() || S.lightsOff) return 'sleep';
    if (R.eatUntil && now < R.eatUntil) return 'eat';
    if (S.bugs && S.bugs.length) return 'dirty';
    if (R.happyUntil && now < R.happyUntil) return 'happy';
    return 'idle';
  };
  PT.STATE_TEXT = { happy: '행복해요', eat: '먹는 중이에요', dirty: '노이즈 버그 때문에 찝찝해요', sleep: '자고 있어요', sick: '아파요, 수리가 필요해요' };
  PT.stateLabel = function (state, id) {
    var st = PT.S.stats, txt = PT.STATE_TEXT[state];
    if (state === 'idle') txt = st.full < 30 ? '배고파요' : st.energy < 25 ? '졸려요' : st.happy < 40 ? '심심해요' : '기분 좋아요';
    return PT.charName(id) + ' - ' + txt;
  };

  /* 옷: 사물 캐릭터라서 몸에 입히는 대신 머리 위·옆·아래에 작은 장식으로 덧그린다 */
  function bounds(rows) {
    var top = rows.length, bottom = 0, left = 99, right = 0;
    rows.forEach(function (r, y) { for (var x = 0; x < r.length; x++) if (r[x] !== '.' && r[x] !== 'e') { top = Math.min(top, y); bottom = Math.max(bottom, y); left = Math.min(left, x); right = Math.max(right, x); } });
    return { top: top, bottom: bottom, left: left, right: right };
  }
  function rect(x, y, w, h, c) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + c + '"/>'; }
  function accessory(outfit, rows) {
    if (!outfit || outfit === 'none' || outfit === 'pajama') return '';
    var b = bounds(rows), cx = Math.floor((b.left + b.right) / 2), ink = '#1a1626';
    switch (outfit) {
      case 'hat': return rect(cx - 4, b.top - 3, 9, 3, '#3D6FD8') + rect(cx - 5, b.top - 1, 11, 1, '#2E44A8') + rect(cx - 1, b.top - 4, 2, 1, '#F4F4FA');
      case 'ribbon': return rect(b.right - 5, b.top - 2, 2, 3, '#F25AA3') + rect(b.right - 1, b.top - 2, 2, 3, '#F25AA3') + rect(b.right - 3, b.top - 1, 2, 1, '#A41C64');
      case 'flower': return rect(b.left + 1, b.top - 2, 3, 3, '#F7A3C8') + rect(b.left + 2, b.top - 1, 1, 1, '#F5D300');
      case 'scarf': return rect(b.left + 1, b.bottom - 4, b.right - b.left - 1, 2, '#E8303A') + rect(b.right - 5, b.bottom - 2, 2, 3, '#E8303A') + rect(b.left + 1, b.bottom - 4, b.right - b.left - 1, 1, '#FF6A6A');
      case 'apron': return rect(cx - 4, b.bottom - 7, 9, 5, '#F4F4FA') + rect(cx - 4, b.bottom - 7, 9, 1, ink) + rect(cx - 1, b.bottom - 5, 3, 1, '#E8862A');
      default: return '';
    }
  }

  /* 캐릭터 그리기: o = { id, state, scale, outfit, label } */
  PT.charSprite = function (o) {
    o = o || {};
    if (!PT.SPR) return '';
    var id = o.id || PT.charId(), state = o.state || 'idle';
    var rows = (PT.SPR.characters[id] || PT.SPR.characters.vidi)[state] || PT.SPR.characters[id].idle;
    return PT.pixelSprite({ rows: rows, scale: o.scale || 6, extra: accessory(o.outfit, rows), ariaLabel: o.label === false ? null : (o.label || PT.stateLabel(state, id)), cls: o.cls });
  };
})();

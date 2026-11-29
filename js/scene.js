/* 포켓티비 — 방 · 가구 · 모모 그리기 (TV, 추억 재생, 미니 TV 공용) */
(function () {
  function d(st, cls, inner) { return '<div' + (cls ? ' class="' + cls + '"' : '') + ' style="position:absolute;' + st + '">' + (inner || '') + '</div>'; }
  PT.d = d;

  var F = {
    window: function (x, y, w, h, sky, frame) { return d('left:' + x + 'px;top:' + y + 'px;width:' + w + 'px;height:' + h + 'px;box-sizing:border-box;background:' + sky + ';border:6px solid ' + frame, '', d('left:' + (w / 2 - 6) + 'px;top:0;bottom:0;width:6px;background:' + frame)); },
    shelf: function (x) {
      return d('left:' + x + 'px;top:40px;width:56px;height:116px;box-sizing:border-box;background:#6E4A32;border:4px solid #4A3022', '',
        d('left:0;right:0;top:40px;height:4px;background:#4A3022') + d('left:0;right:0;top:86px;height:4px;background:#4A3022') +
        d('left:4px;top:16px;width:8px;height:24px;background:#E06A3A') + d('left:14px;top:20px;width:8px;height:20px;background:#E8B04B') +
        d('left:24px;top:14px;width:6px;height:26px;background:#3D6FD8') + d('left:6px;top:62px;width:10px;height:24px;background:#8DBCB0') + d('left:18px;top:66px;width:8px;height:20px;background:#F1E9D8'));
    },
    plant: function (x) { return d('left:' + x + 'px;bottom:94px;width:20px;height:18px;background:#B4583A') + d('left:' + (x - 6) + 'px;bottom:110px;width:32px;height:26px;border-radius:16px 16px 6px 6px;background:#5C9A4E'); },
    bed: function (r, c, dark) {
      return d('right:' + r + 'px;bottom:56px;width:96px;height:36px;box-sizing:border-box;background:' + c + ';border:4px solid ' + (dark || '#2A2420')) +
        d('right:' + (r + 60) + 'px;bottom:88px;width:32px;height:16px;box-sizing:border-box;background:#F4EFE6;border:4px solid ' + (dark || '#2A2420')) +
        d('right:' + (r + 2) + 'px;bottom:34px;width:6px;height:22px;background:' + (dark || '#2A2420')) + d('right:' + (r + 88) + 'px;bottom:34px;width:6px;height:22px;background:' + (dark || '#2A2420'));
    },
    rug: function (x, w, c) { return d('left:' + x + 'px;bottom:14px;width:' + w + 'px;height:14px;background:' + c + ';opacity:.85'); },
    desk: function (r) {
      return d('right:' + (r + 14) + 'px;bottom:136px;width:70px;height:46px;box-sizing:border-box;background:#1E2228;border:4px solid #2A2420', '', d('left:5px;top:5px;right:5px;height:26px;background:#6FA8E8;box-shadow:0 0 18px rgba(111,168,232,.6)')) +
        d('right:' + (r + 42) + 'px;bottom:124px;width:14px;height:12px;background:#2A2420') + d('right:' + r + 'px;bottom:116px;width:140px;height:8px;background:#7A5236') +
        d('right:' + (r + 6) + 'px;bottom:30px;width:6px;height:86px;background:#5A3B28') + d('right:' + (r + 128) + 'px;bottom:30px;width:6px;height:86px;background:#5A3B28');
    },
    table: function (x, c) { return d('left:' + x + 'px;bottom:54px;width:66px;height:40px;box-sizing:border-box;background:' + (c || '#A65A3C') + ';border:4px solid #2A2420;border-radius:10px 10px 2px 2px'); },
    lampTall: function (x) { return d('left:' + (x + 12) + 'px;top:50px;width:4px;height:96px;background:#2A2420') + d('left:' + x + 'px;top:36px;width:28px;height:18px;border-radius:4px 4px 0 0;background:#E9B25A;box-shadow:0 10px 40px 16px rgba(240,180,76,.22)'); },
    tree: function (x, leaf, h) { h = h || 120; return d('left:' + (x + 22) + 'px;bottom:20px;width:14px;height:' + h + 'px;background:#6A4430') + d('left:' + x + 'px;bottom:' + (h - 10) + 'px;width:60px;height:56px;border-radius:28px;background:' + leaf) + d('left:' + (x - 14) + 'px;bottom:' + (h - 30) + 'px;width:44px;height:40px;border-radius:20px;background:' + leaf); },
    sun: function (r, t, c) { return d('right:' + r + 'px;top:' + t + 'px;width:30px;height:30px;border-radius:50%;background:' + (c || '#F5D300') + ';box-shadow:0 0 18px rgba(245,211,0,.6)'); },
    cloud: function (x, y) { return d('left:' + x + 'px;top:' + y + 'px;width:46px;height:12px;background:#FFFFFF') + d('left:' + (x + 10) + 'px;top:' + (y - 8) + 'px;width:22px;height:10px;background:#FFFFFF'); }
  };

  /* 상점 가구: 우리 집의 '자리 칸'에 놓는다. 벽 칸 = 벽걸이, 바닥 칸 = 바닥 가구, 러그 칸 = 러그.
     칸은 원래 있는 창·액자·시계·화분·침대와 친구가 걸어 다니는 바닥 앞쪽을 피해서 잡았다 (단위: 무대 px, 344×248) */
  PT.FURN_KIND = { poster: 'wall', clock: 'wall', lamp: 'floor', radio: 'floor', fishbowl: 'floor', rug: 'rug' };
  PT.SLOTS = [
    { id: 'w1', kind: 'wall', name: '오른쪽 위 벽', x: 286, y: 18, w: 48, h: 56 },
    { id: 'w2', kind: 'wall', name: '침대 위 벽', x: 242, y: 90, w: 46, h: 50 },
    { id: 'f1', kind: 'floor', name: '창 왼쪽 구석', x: 0, y: 106, w: 38, h: 50, tall: true },
    { id: 'f2', kind: 'floor', name: '창 아래', x: 64, y: 116, w: 42, h: 40 },
    { id: 'f3', kind: 'floor', name: '화분 옆', x: 158, y: 106, w: 38, h: 50, tall: true },
    { id: 'rug', kind: 'rug', name: '바닥 러그', x: 36, y: 218, w: 158, h: 22 }
  ];
  var FURN = {
    lamp: function (s) { return d('left:' + (s.x + 17) + 'px;top:50px;width:4px;height:96px;background:#2A2420') + d('left:' + (s.x + 8) + 'px;top:36px;width:22px;height:16px;border-radius:4px 4px 0 0;background:#E9B25A;box-shadow:0 10px 36px 14px rgba(240,180,76,.22)') + d('left:' + (s.x + 9) + 'px;top:144px;width:20px;height:4px;background:#2A2420'); },
    radio: function (s) { return d('left:' + (s.x + 4) + 'px;bottom:94px;width:34px;height:20px;box-sizing:border-box;background:#C8783A;border:3px solid #2A2420', '', d('left:3px;top:3px;width:8px;height:8px;border-radius:50%;background:#2A2420')) + d('left:' + (s.x + 8) + 'px;bottom:114px;width:2px;height:12px;background:#2A2420'); },
    fishbowl: function (s) { return d('left:' + (s.x + 4) + 'px;bottom:92px;width:34px;height:4px;background:#5A3B28') + d('left:' + (s.x + 8) + 'px;bottom:96px;width:26px;height:22px;border-radius:10px 10px 6px 6px;background:rgba(127,180,242,.75);border:2px solid #DDEBFF', '', d('left:8px;top:8px;width:8px;height:5px;background:#E8862A')); },
    rug: function () { return d('left:40px;bottom:12px;width:150px;height:14px;background:repeating-linear-gradient(90deg,#E8B04B 0 10px,#D6338A 10px 20px)'); },
    poster: function (s) { return d('left:' + (s.x + 6) + 'px;top:' + (s.y + 4) + 'px;width:34px;height:44px;box-sizing:border-box;background:#1A2A6C;border:3px solid #F4EFE6', '', d('left:12px;top:12px;width:8px;height:8px;background:#F5D300') + d('left:4px;top:28px;width:4px;height:4px;background:#F5D300')); },
    clock: function (s) { return d('left:' + (s.x + 12) + 'px;top:' + (s.y + 6) + 'px;width:22px;height:30px;background:#6E4A32;border:3px solid #2A2420', '', d('left:3px;top:4px;width:10px;height:10px;border-radius:50%;background:#F4EFE6')); }
  };
  /* 놓인 가구 (S.decor: 칸 id → 가구 id). 처음엔 가진 가구를 빈 칸에 차례로 놓아 줌 */
  PT.decor = function () {
    var S = PT.S;
    if (!S.decor) { S.decor = {}; (S.furniture || []).forEach(function (id) { PT.autoPlace(id); }); }
    return S.decor;
  };
  /* 스탠드처럼 키 큰 가구는 창을 가리지 않는 구석 칸(tall)에만 */
  PT.TALL = { lamp: true };
  PT.fitsSlot = function (id, s) { return PT.FURN_KIND[id] === s.kind && (!PT.TALL[id] || s.tall); };
  PT.autoPlace = function (id) {
    var S = PT.S, dec = S.decor || (S.decor = {});
    if (PT.placed(id)) return null;
    var slot = PT.SLOTS.filter(function (s) { return PT.fitsSlot(id, s) && !dec[s.id]; })[0];
    if (slot) dec[slot.id] = id;
    return slot || null;
  };
  PT.placed = function (id) { var dec = PT.S.decor || PT.decor(); return Object.keys(dec).some(function (k) { return dec[k] === id; }); };
  PT.decorHTML = function (dec) {
    return PT.SLOTS.map(function (s) { var id = dec[s.id]; return id && FURN[id] ? FURN[id](s) : ''; }).join('');
  };

  var ROOMDRAW = {
    home: function () {
      var dec = PT.decor(), furn = PT.decorHTML(dec);
      /* 디자인: 도시가 보이는 큰 창, 노을 액자, 시계, 화분, 보라 침대, 분홍 러그 */
      return d('left:14px;top:18px;width:150px;height:112px;box-sizing:border-box;border:5px solid #FFFFFF;box-shadow:0 0 0 2px #6A4FC8;overflow:hidden;background:linear-gradient(180deg,#2F6BFF 0%,#6FA8FF 60%,#B8DCFF 100%)', '',
          d('left:70px;top:8px;width:34px;height:10px;border-radius:6px;background:#FFFFFF') + d('left:84px;top:3px;width:16px;height:9px;border-radius:5px;background:#FFFFFF') +
          d('left:6px;bottom:0;width:38px;height:78px;background-color:#3A7BE8;background-image:linear-gradient(rgba(255,255,255,.35) 2px,transparent 2px),linear-gradient(90deg,rgba(20,40,120,.4) 2px,transparent 2px);background-size:8px 8px;border-top:4px solid #1A3FA8') +
          d('left:50px;bottom:0;width:46px;height:58px;background:repeating-linear-gradient(0deg,#F25AA3 0 4px,#FFB8DC 4px 8px)') +
          d('left:52px;bottom:60px;padding:1px 3px;background:#1A1A3A;color:#FFE45A;font-family:DotGothic16,monospace;font-size:9px;line-height:10px', '', 'FM 77') +
          d('left:100px;bottom:0;width:40px;height:44px;background:#FFFFFF;border-top:5px solid #FF8A3D', '', '<div style="margin:6px 4px 0;height:4px;background:#2F6BFF"></div><div style="margin:4px 4px 0;height:4px;background:#2F6BFF"></div>') +
          d('left:118px;bottom:30px;width:4px;height:40px;background:#8A5A2A') + d('left:106px;bottom:66px;width:28px;height:8px;background:#2EA84A;transform:rotate(-14deg)') + d('left:110px;bottom:70px;width:22px;height:7px;background:#49C866;transform:rotate(18deg)')) +
        d('left:186px;top:26px;width:44px;height:58px;box-sizing:border-box;border:3px solid #FFFFFF;box-shadow:0 0 0 2px #6A4FC8;background:linear-gradient(180deg,#FF6ACB 0%,#FF9A5A 55%,#FFE45A 100%)', '', d('left:10px;top:10px;width:18px;height:18px;border-radius:50%;background:#FFF6B0') + d('left:0;right:0;bottom:6px;height:10px;background:#2F6BFF')) +
        d('left:244px;top:30px;width:30px;height:30px;border-radius:50%;background:#FFFFFF;box-shadow:0 0 0 3px #6A4FC8', '', d('left:14px;top:5px;width:2px;height:11px;background:#6A4FC8') + d('left:14px;top:14px;width:9px;height:2px;background:#6A4FC8')) +
        d('left:200px;bottom:94px;width:20px;height:18px;background:#FF8A3D') + d('left:194px;bottom:110px;width:32px;height:26px;border-radius:16px 16px 6px 6px;background:#2EA84A') +
        d('right:10px;bottom:56px;width:96px;height:36px;box-sizing:border-box;background:#7B6CD8;border:4px solid #3A2A7A') + d('right:70px;bottom:88px;width:32px;height:16px;box-sizing:border-box;background:#FFFFFF;border:4px solid #3A2A7A') +
        d('right:12px;bottom:34px;width:6px;height:22px;background:#3A2A7A') + d('right:98px;bottom:34px;width:6px;height:22px;background:#3A2A7A') +
        (dec.rug ? '' : d('left:40px;bottom:12px;width:150px;height:14px;background:repeating-linear-gradient(90deg,#FF6ACB 0 10px,#FFB8DC 10px 20px)')) + furn;
    },
    office: function () {
      return F.window(22, 46, 80, 70, '#A9CDE0', '#4C4C52') + d('left:112px;bottom:92px;width:46px;height:64px;background:#4C4C52') + d('left:120px;bottom:156px;width:14px;height:12px;background:#F4EFE6') +
        d('left:160px;top:40px;width:50px;height:34px;background:#F4EFE6;border:3px solid #4C4C52;box-sizing:border-box', '', d('left:5px;top:5px;right:5px;height:4px;background:#E06A3A') + d('left:5px;top:13px;width:20px;height:4px;background:#3D6FD8')) + F.desk(8);
    },
    rainy: function () {
      return d('left:18px;top:34px;width:128px;height:116px;box-sizing:border-box;background-color:#3E5068;border:6px solid #4A3426', 'rainy', d('left:52px;top:0;bottom:0;width:6px;background:#4A3426')) +
        F.lampTall(148) + F.table(172) + F.bed(10, '#5B6E86');
    },
    night: function () {
      return d('left:22px;top:46px;width:92px;height:78px;box-sizing:border-box;background:#141830;border:6px solid #3A2A20', '',
        d('right:10px;top:10px;width:18px;height:18px;border-radius:50%;background:#F3E6B4;box-shadow:0 0 14px rgba(243,230,180,.6)') + d('left:10px;top:30px;width:3px;height:3px;background:#F3E6B4') + d('left:30px;top:12px;width:3px;height:3px;background:#F3E6B4')) +
        d('left:150px;bottom:96px;width:14px;height:18px;border-radius:7px 7px 2px 2px;background:#F0B44C;box-shadow:0 0 30px 14px rgba(240,180,76,.25)') +
        d('right:10px;bottom:56px;width:120px;height:36px;box-sizing:border-box;background:#3B4A6E;border:4px solid #141620') + d('right:90px;bottom:88px;width:34px;height:16px;box-sizing:border-box;background:#D8D2C4;border:4px solid #141620');
    },
    park: function () {
      return F.sun(30, 18) + F.cloud(120, 30) + F.cloud(200, 60) + F.tree(20, '#4E8A3E') +
        d('right:20px;bottom:44px;width:90px;height:10px;background:#8A5A3A') + d('right:20px;bottom:64px;width:90px;height:8px;background:#8A5A3A') + d('right:28px;bottom:20px;width:6px;height:44px;background:#5A3B28') + d('right:100px;bottom:20px;width:6px;height:44px;background:#5A3B28') +
        flowers(140, 20);
    },
    cafe: function () {
      return d('left:14px;top:30px;width:110px;height:100px;box-sizing:border-box;background:#BFE0EE;border:6px solid #3A2A20') + d('left:8px;top:20px;width:122px;height:16px;background:repeating-linear-gradient(90deg,#E8303A 0 14px,#F4EFE6 14px 28px)') +
        F.table(160, '#F4EFE6') + d('left:186px;bottom:94px;width:16px;height:12px;background:#F7A3C8;border:2px solid #2A2420') +
        d('right:8px;bottom:92px;width:70px;height:100px;background:#6E4A32;border:4px solid #3A2A20', '', d('left:6px;top:14px;width:12px;height:16px;background:#E8B04B') + d('left:26px;top:14px;width:12px;height:16px;background:#F4EFE6') + d('left:6px;top:52px;width:52px;height:4px;background:#3A2A20'));
    },
    living: function () {
      return F.window(22, 40, 70, 64, '#2E3A60', '#5A3B28') +
        d('left:110px;bottom:92px;width:70px;height:74px;background:#8A8A90;border:4px solid #3A3A40', '', d('left:14px;bottom:0;width:34px;height:30px;background:#2A2420', '', d('left:6px;bottom:4px;width:22px;height:14px;background:#F0782A;box-shadow:0 0 22px 8px rgba(240,120,42,.45)', 'flicker'))) +
        d('right:10px;bottom:40px;width:110px;height:40px;box-sizing:border-box;background:#A41C64;border:4px solid #3A1428;border-radius:12px 12px 0 0') + d('right:16px;bottom:78px;width:98px;height:20px;background:#C8327A;border:4px solid #3A1428;border-bottom:0') +
        d('left:120px;bottom:12px;width:24px;height:16px;border-radius:12px 12px 4px 4px;background:#E8B04B;border:2px solid #2A2420') + F.rug(30, 200, '#5E8A5A') +
        d('right:124px;bottom:30px;width:12px;height:12px;border-radius:50%;background:#7FB4F2;border:2px solid #2A2420') + d('right:136px;bottom:28px;width:12px;height:12px;border-radius:50%;background:#F5D300;border:2px solid #2A2420') +
        d('right:120px;bottom:12px;width:34px;height:20px;box-sizing:border-box;background:repeating-linear-gradient(90deg,#B07A48 0 4px,#8A5A3A 4px 6px);border:3px solid #2A2420;border-radius:0 0 6px 6px') +
        d('right:20px;bottom:150px;width:50px;height:6px;background:#2A2420') + d('right:26px;bottom:114px;width:16px;height:36px;background:repeating-linear-gradient(180deg,#7FB4F2 0 4px,#FFFFFF 4px 8px);border:2px solid #2A2420;border-top:0') + d('right:48px;bottom:124px;width:16px;height:26px;background:repeating-linear-gradient(180deg,#F5D300 0 4px,#F25AA3 4px 8px);border:2px solid #2A2420;border-top:0');
    },
    study: function () {
      return F.shelf(20) + F.shelf(80) + F.window(150, 36, 60, 56, '#A9CDE0', '#4C4C52') + F.desk(8) + d('right:126px;bottom:124px;width:4px;height:26px;background:#2A2420') + d('right:118px;bottom:146px;width:18px;height:10px;background:#F5D300;box-shadow:0 8px 18px 4px rgba(245,211,0,.3)');
    },
    kitchen: function () {
      return d('left:10px;bottom:92px;width:80px;height:70px;background:#F4F4FA;border:4px solid #2A2420', '', d('left:8px;top:8px;width:20px;height:6px;background:#2A2420') + d('left:44px;top:8px;width:20px;height:6px;background:#2A2420') + d('left:6px;bottom:6px;width:60px;height:26px;background:#5E5E70')) +
        d('left:22px;bottom:162px;width:40px;height:16px;background:#5E5E70;border:3px solid #2A2420') + d('left:30px;bottom:180px;width:3px;height:10px;background:rgba(255,255,255,.7)', 'steam') +
        F.window(110, 34, 70, 60, '#BFE0EE', '#E8862A') +
        d('right:10px;bottom:92px;width:46px;height:120px;background:#DDEBFF;border:4px solid #2A2420', '', d('left:0;right:0;top:44px;height:4px;background:#2A2420') + d('right:4px;top:20px;width:4px;height:14px;background:#2A2420')) +
        F.table(176, '#E8B04B');
    },
    snow: function () {
      return d('left:0;right:0;top:0;height:100%;', 'snowfall') + d('right:40px;bottom:20px;width:46px;height:44px;border-radius:50%;background:#FFFFFF;border:3px solid #C8D4E4') + d('right:50px;bottom:60px;width:28px;height:28px;border-radius:50%;background:#FFFFFF;border:3px solid #C8D4E4', '', d('left:10px;top:12px;width:8px;height:4px;background:#E2773C')) +
        F.tree(20, '#3E6A4E', 100) + d('left:6px;bottom:106px;width:72px;height:10px;background:#FFFFFF;border-radius:6px');
    },
    blossom: function () {
      return F.tree(40, '#F7A3C8', 110) + F.tree(220, '#F3C9D4', 100) + d('left:0;right:0;top:0;height:100%', 'petals') + flowers(160, 18);
    },
    beach: function () {
      return F.sun(40, 14, '#FFD860') + d('left:0;right:0;bottom:92px;height:40px;background:#2F8AC8', '', d('left:0;right:0;top:4px;height:4px;background:repeating-linear-gradient(90deg,#FFFFFF 0 12px,transparent 12px 30px)', 'wave')) +
        d('right:50px;bottom:40px;width:4px;height:90px;background:#2A2420') + d('right:16px;bottom:122px;width:74px;height:22px;border-radius:40px 40px 0 0;background:repeating-linear-gradient(90deg,#E8303A 0 12px,#F4F4FA 12px 24px)');
    },
    party: function () {
      return d('left:0;right:0;top:10px;height:16px;background:repeating-linear-gradient(90deg,#F25AA3 0 16px,#F5D300 16px 32px,#48C8E8 32px 48px);clip-path:polygon(0 0,100% 0,100% 40%,0 40%)') +
        d('left:10px;right:10px;top:12px;height:14px', '', bunting()) + F.table(140, '#F4EFE6') +
        d('left:156px;bottom:94px;width:34px;height:22px;background:#F7A3C8;border:3px solid #2A2420', '', d('left:6px;top:-12px;width:3px;height:10px;background:#F5D300') + d('left:16px;top:-12px;width:3px;height:10px;background:#F5D300'));
    },
    roof: function () {
      return stars() + d('right:40px;bottom:30px;width:6px;height:60px;background:#C4C4D0;transform:rotate(-12deg)') + d('right:20px;bottom:82px;width:56px;height:16px;background:#C4C4D0;border:3px solid #2A2420;transform:rotate(-24deg)') +
        d('left:0;right:0;bottom:92px;height:10px;background:#3A3E4E') + d('left:30px;top:30px;width:22px;height:22px;border-radius:50%;background:#F3E6B4;box-shadow:0 0 14px rgba(243,230,180,.6)');
    },
    station: function () {
      return d('left:0;right:0;top:20px;height:12px;background:#4C4C52') + d('left:20px;top:44px;width:140px;height:60px;background:#2E8A48;border:4px solid #1A1A2A', '', d('left:10px;top:10px;width:30px;height:22px;background:#BFE0EE') + d('left:52px;top:10px;width:30px;height:22px;background:#BFE0EE') + d('left:94px;top:10px;width:30px;height:22px;background:#BFE0EE')) +
        d('right:20px;top:40px;width:80px;height:24px;background:#1A2A6C;color:#F5D300;font-size:11px;text-align:center;line-height:24px', 'px', '바다행 10:24');
    },
    mountain: function () {
      return F.sun(30, 16) + F.cloud(60, 40) + d('left:-20px;bottom:92px;width:0;height:0;border-left:110px solid transparent;border-right:110px solid transparent;border-bottom:120px solid #5E8A5A') +
        d('left:130px;bottom:92px;width:0;height:0;border-left:90px solid transparent;border-right:90px solid transparent;border-bottom:96px solid #3E6A4E') + d('left:72px;bottom:190px;width:36px;height:22px;background:#F4F4FA;clip-path:polygon(50% 0,100% 100%,0 100%)') + F.tree(250, '#4E8A3E', 70);
    },
    citynight: function () {
      var b = '', xs = [10, 54, 100, 150, 196, 246, 290];
      xs.forEach(function (x, i) {
        var h = 80 + (i * 37 % 70);
        var lights = '';
        for (var k = 0; k < 4; k++) lights += d('left:' + (6 + (k % 2) * 16) + 'px;top:' + (10 + Math.floor(k / 2) * 22) + 'px;width:8px;height:8px;background:#F5D300');
        b += d('left:' + x + 'px;bottom:92px;width:40px;height:' + h + 'px;background:#2A2E50', '', lights);
      });
      return stars() + b;
    }
  };
  function flowers(x, b) {
    var s = '', cs = ['#F25AA3', '#F5D300', '#FFFFFF', '#E8303A'];
    for (var i = 0; i < 6; i++) s += d('left:' + (x + i * 18) + 'px;bottom:' + (b + (i % 2) * 8) + 'px;width:8px;height:8px;background:' + cs[i % 4]) + d('left:' + (x + i * 18 + 3) + 'px;bottom:' + (b + (i % 2) * 8 - 8) + 'px;width:2px;height:8px;background:#2E6A2A');
    return s;
  }
  function stars() { var s = ''; for (var i = 0; i < 14; i++) s += d('left:' + ((i * 53) % 330) + 'px;top:' + ((i * 37) % 110 + 6) + 'px;width:3px;height:3px;background:#F3E6B4', i % 3 ? '' : 'twinkle'); return s; }
  function bunting() { var s = ''; var cs = ['#F25AA3', '#F5D300', '#48C8E8']; for (var i = 0; i < 12; i++) s += d('left:' + i * 28 + 'px;top:0;width:0;height:0;border-left:10px solid transparent;border-right:10px solid transparent;border-top:16px solid ' + cs[i % 3]); return s; }

  PT.roomHTML = function (key) {
    var r = PT.ROOMS[key] || PT.ROOMS.home;
    var floorCls = r.grass ? 'grass' : r.sand ? 'sand' : r.snowFloor ? 'snowfloor' : r.tiles ? 'tiles-floor' : 'planks';
    return d('inset:0;background:' + r.wall) +
      d('left:0;right:0;bottom:0;height:92px;background-color:' + r.floor, floorCls) +
      (r.grass || r.sand || r.snowFloor ? '' : d('left:0;right:0;bottom:92px;height:6px;background:rgba(0,0,0,.18)')) +
      (ROOMDRAW[key] || ROOMDRAW.home)();
  };

  var HEART = '<svg width="16" height="14" viewBox="0 0 7 6" shape-rendering="crispEdges"><rect x="1" y="0" width="2" height="1" fill="#F27B8B"/><rect x="4" y="0" width="2" height="1" fill="#F27B8B"/><rect x="0" y="1" width="7" height="2" fill="#F27B8B"/><rect x="1" y="3" width="5" height="1" fill="#F27B8B"/><rect x="2" y="4" width="3" height="1" fill="#F27B8B"/><rect x="3" y="5" width="1" height="1" fill="#F27B8B"/></svg>';
  PT.propHTML = function (p) {
    switch (p) {
      case 'book': return d('left:20px;bottom:14px;width:24px;height:16px;background:#E06A3A;border:3px solid #2A2420;box-sizing:border-box', '', d('left:7px;top:0;bottom:0;width:2px;background:#2A2420'));
      case 'cup': return d('right:-10px;bottom:18px;width:14px;height:14px;background:#F4EFE6;border:3px solid #2A2420;box-sizing:border-box') + d('right:-6px;bottom:34px;width:2px;height:8px;background:rgba(255,255,255,.7);animation:floatUp 1.8s ease-out infinite');
      case 'water': return d('right:-22px;bottom:26px;width:20px;height:12px;background:#7FB4F2;border:3px solid #2A2420;box-sizing:border-box') + d('right:-28px;bottom:16px;width:3px;height:5px;background:#7FB4F2;animation:drip 1s linear infinite');
      case 'carrot': return '<svg style="position:absolute;right:-16px;bottom:10px" width="16" height="20" viewBox="0 0 5 6" shape-rendering="crispEdges"><rect x="1" y="0" width="1" height="2" fill="#5C9A4E"/><rect x="3" y="0" width="1" height="2" fill="#5C9A4E"/><rect x="1" y="2" width="3" height="2" fill="#E2773C"/><rect x="2" y="4" width="2" height="1" fill="#E2773C"/><rect x="2" y="5" width="1" height="1" fill="#E2773C"/></svg>';
      case 'ball': return d('left:-20px;bottom:0;width:14px;height:14px;border-radius:50%;background:#E9B25A;border:3px solid #2A2420;box-sizing:border-box;animation:hop .45s ease-in-out infinite');
      case 'heart': return '<div style="position:absolute;left:24px;top:-18px;animation:floatUp 1.5s ease-out infinite">' + HEART + '</div>';
      case 'sleep': return d('left:50px;top:-14px;font-size:18px;animation:zz 2s ease-out infinite', 'osd', 'Zz');
      /* 뜨개질: 바닥의 털실 공에서 실이 올라와 두 바늘 사이로, 바늘 아래로 목도리가 조금씩 자람 */
      case 'yarn': return d('left:-64px;bottom:-38px;width:22px;height:22px;border-radius:50%;background:repeating-linear-gradient(135deg,#F25AA3 0 4px,#D23A85 4px 7px);border:3px solid #2A2420;box-sizing:border-box;animation:yarnRoll 1.2s steps(2) infinite') +
        d('left:-50px;bottom:-18px;width:38px;height:2px;background:#F25AA3;transform:rotate(-40deg);transform-origin:left center') +
        d('left:-36px;bottom:4px;width:30px;height:4px;background:#F25AA3;border:2px solid #2A2420;border-bottom:0') +
        d('left:-34px;top:56px;width:26px;height:24px;background:repeating-linear-gradient(180deg,#F25AA3 0 4px,#FFF4FA 4px 8px);border:2px solid #2A2420;border-top:0;animation:scarfGrow 40s steps(8) forwards') +
        d('left:-40px;bottom:-2px;width:3px;height:24px;background:#E8E8F0;border:1px solid #2A2420;transform:rotate(40deg);transform-origin:bottom center;animation:needleL .5s steps(2) infinite', '', d('left:-2px;top:-4px;width:5px;height:4px;background:#F5D300;border:1px solid #2A2420')) +
        d('left:-6px;bottom:-2px;width:3px;height:24px;background:#E8E8F0;border:1px solid #2A2420;transform:rotate(-40deg);transform-origin:bottom center;animation:needleR .5s steps(2) infinite', '', d('left:-2px;top:-4px;width:5px;height:4px;background:#F5D300;border:1px solid #2A2420'));
      case 'bowl': return d('right:-18px;bottom:4px;width:22px;height:12px;border-radius:0 0 10px 10px;background:#F4EFE6;border:3px solid #2A2420;box-sizing:border-box') + d('right:-10px;bottom:18px;width:2px;height:8px;background:rgba(255,255,255,.7);animation:floatUp 1.8s ease-out infinite');
      case 'laptop': return d('right:-22px;bottom:8px;width:26px;height:18px;background:#1E2228;border:3px solid #2A2420;box-sizing:border-box', '', d('left:2px;top:2px;right:2px;bottom:2px;background:#6FA8E8'));
      case 'pan': return d('right:-24px;bottom:22px;width:24px;height:8px;background:#2A2420') + d('right:-34px;bottom:24px;width:12px;height:3px;background:#2A2420');
      case 'note': return d('left:46px;top:-10px;font-size:16px;color:#F5D300;animation:floatUp 1.6s ease-out infinite', 'osd', '♪');
      case 'flower': return d('right:-10px;bottom:30px;width:10px;height:10px;background:#F25AA3;border:2px solid #2A2420') + d('right:-6px;bottom:14px;width:2px;height:16px;background:#2E6A2A');
      case 'acorn': return d('right:-12px;bottom:10px;width:10px;height:12px;border-radius:0 0 6px 6px;background:#A65A3C;border-top:4px solid #5A3B28');
      case 'cake': return d('right:-18px;bottom:8px;width:20px;height:14px;background:#F7A3C8;border:3px solid #2A2420;box-sizing:border-box', '', d('left:5px;top:-8px;width:4px;height:4px;background:#E8303A'));
      case 'broom': return d('right:-14px;bottom:2px;width:4px;height:44px;background:#8A5A3A;transform:rotate(14deg);animation:sweep .5s steps(2) infinite') + d('right:-20px;bottom:0;width:16px;height:10px;background:#E8B04B');
      case 'snowball': return d('right:-14px;bottom:4px;width:16px;height:16px;border-radius:50%;background:#FFFFFF;border:3px solid #C8D4E4');
      case 'star': return d('left:44px;top:-16px;width:8px;height:8px;background:#F5D300;animation:twinkle 1s steps(2) infinite');
      case 'bubbles': return d('left:6px;top:-12px;width:10px;height:10px;border-radius:50%;border:2px solid #BFE0EE;animation:floatUp 1.4s ease-out infinite') + d('left:40px;top:-4px;width:8px;height:8px;border-radius:50%;border:2px solid #BFE0EE;animation:floatUp 1.8s ease-out infinite');
      default: return '';
    }
  };
})();

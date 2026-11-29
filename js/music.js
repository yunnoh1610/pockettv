/* 포켓티비 — 8비트 음악 (Web Audio로 직접 연주하는 짧은 원곡 세 곡)
   악보: 한 칸 = 8분음표. '.'은 앞 음을 늘이고 '-'는 쉼표, '|'는 마디 구분(무시) */
(function () {
  var TUNES = [
    { title: '아침 산책', bpm: 120, lead: 'square',
      mel: 'E5 . G5 . C6 . G5 . | A5 . G5 E5 D5 . - - | E5 . G5 . A5 . G5 E5 | D5 . . . - - - - | F5 . A5 . C6 . A5 . | G5 . E5 C5 D5 . - - | E5 D5 C5 D5 E5 . G5 . | C5 . . . - - - -',
      bass: 'C3 G2 F2 G2 C3 E3 G2 G2 F2 A2 C3 G2 F2 G2 C3 C3' },
    { title: '별빛 자장가', bpm: 84, lead: 'triangle',
      mel: 'A4 . C5 . E5 . . . | D5 . C5 . B4 . . . | C5 . E5 . A5 . G5 . | E5 . . . . . - - | F5 . E5 . D5 . C5 . | B4 . C5 . D5 . . . | C5 . B4 . A4 . G4 . | A4 . . . . . - -',
      bass: 'A2 E3 A2 E3 G2 D3 G2 D3 A2 E3 A2 E3 C3 G3 C3 G3 D3 A3 D3 A3 G2 D3 G2 D3 F2 C3 E2 B2 A2 E3 A2 -' },
    { title: '신나는 공놀이', bpm: 140, lead: 'square',
      mel: 'G5 G5 D5 . G5 . B5 . | A5 G5 F#5 . D5 . - - | E5 E5 G5 . E5 . D5 . | B4 . D5 . G4 . - - | C5 C5 E5 . G5 . E5 . | D5 B4 D5 . G5 . - - | A5 G5 F#5 G5 A5 . B5 . | G5 . . . - - - -',
      bass: 'G2 D3 G2 D3 D3 A2 D3 A2 C3 G2 C3 G2 G2 D3 G2 D3 C3 G2 C3 E3 G2 D3 G2 D3 D3 A2 D3 F#3 G2 D3 G2 -' }
  ];
  var LOOPS = 3;

  function freq(n) {
    var m = n.match(/^([A-G])(#?)(\d)$/);
    var midi = (+m[3] + 1) * 12 + { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] ? 1 : 0);
    return 440 * Math.pow(2, (midi - 69) / 12);
  }
  /* 악보 → [{f, at, len}] (단위: 칸) */
  function parse(str, cell) {
    var out = [], t = 0;
    str.split(/\s+/).forEach(function (tok) {
      if (!tok || tok === '|') return;
      if (tok === '.') { if (out.length && out[out.length - 1].end === t) out[out.length - 1].end += cell; }
      else if (tok !== '-') out.push({ f: freq(tok), at: t, end: t + cell });
      t += cell;
    });
    return { notes: out, len: t };
  }

  var M = PT.music = { playing: null };
  var nodes = [], master = null, endTimer = null;
  M.titles = TUNES.map(function (x) { return x.title; });
  M.stop = function () {
    clearTimeout(endTimer);
    nodes.forEach(function (o) { try { o.stop(); } catch (e) { /* 이미 끝남 */ } });
    nodes = [];
    if (master) { try { master.disconnect(); } catch (e) { /* 무시 */ } master = null; }
    var was = M.playing; M.playing = null;
    if (was && M.onEnd) M.onEnd();
  };
  M.play = function (i) {
    M.stop();
    var ctx = PT.audio(); if (!ctx) return null;
    var tune = TUNES[i == null ? Math.floor(Math.random() * TUNES.length) : i % TUNES.length];
    var sec = 60 / tune.bpm / 2; /* 8분음표 길이 */
    var mel = parse(tune.mel, 1), bass = parse(tune.bass.split(/\s+/).map(function (n) { return n + ' .'; }).join(' '), 1);
    master = ctx.createGain(); master.gain.value = 0.9; master.connect(ctx.destination);
    var t0 = ctx.currentTime + 0.08;
    function voice(list, wave, vol, loopLen) {
      for (var L = 0; L < LOOPS; L++) list.forEach(function (n) {
        var a = t0 + (L * loopLen + n.at) * sec, b = t0 + (L * loopLen + n.end) * sec;
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.type = wave; o.frequency.value = n.f;
        g.gain.setValueAtTime(0.0001, a);
        g.gain.exponentialRampToValueAtTime(vol, a + 0.008);
        g.gain.setValueAtTime(vol * 0.7, a + 0.06);
        g.gain.exponentialRampToValueAtTime(0.0001, Math.max(a + 0.08, b - 0.01));
        o.connect(g); g.connect(master); o.start(a); o.stop(b + 0.02);
        nodes.push(o);
      });
    }
    var loopLen = Math.max(mel.len, bass.len);
    voice(mel.notes, tune.lead, tune.lead === 'triangle' ? 0.12 : 0.045, loopLen);
    voice(bass.notes, 'triangle', 0.1, loopLen);
    M.playing = tune.title;
    endTimer = setTimeout(M.stop, (LOOPS * loopLen * sec + 0.4) * 1000);
    return tune.title;
  };
})();

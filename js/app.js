/* 「안개바람」 01 대항해시대 독립판 — 데이터 기반 D&D/게임북 엔진
   구조: 표지 → 모험 지도 → 관문 게임북(가변 7비트) → 엔딩 카드 → 여정 기록 / 거점 의뢰소 「고래등 해도소」
   · 원문 문장은 무수정, 규칙 층(배지·확률·효과)만 이 엔진이 덧붙인다. */
(function () {
  'use strict';

  /* ────────────────────────────── 유틸 ────────────────────────────── */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  /* **굵게** · *기울임* (원문 강조 유지) + 줄바꿈 */
  function storyHtml(text) {
    var s = esc(text || '');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
    s = s.replace(/`([^`]+)`/g, '<span class="tick">$1</span>');
    return s.replace(/\n/g, '<br>');
  }
  /* 세로 분수 렌더러 (HTML escape 후 치환, XSS 안전) */
  function fracHtml(num, den) {
    return '<span class="frac"><span class="num">' + esc(num) + '</span><span class="den">' + esc(den) + '</span></span>';
  }
  var FRAC_RX = /(?:\d+(?:과|와)\s*\d+\s*\/\s*\d+|\d+ +\d+\s*\/\s*\d+|\([^()]+\)\s*\/\s*\([^()]+\)|\([^()]+\)\s*\/\s*\d+|\d+\s*\/\s*\([^()]+\)|□\s*\/\s*\d+|\d+\s*\/\s*□|\d+\s*\/\s*\d+)/g;
  var FRAC_MIXJ = /^(\d+)(과|와)\s*(\d+)\s*\/\s*(\d+)$/;
  var FRAC_MIXS = /^(\d+) +(\d+)\s*\/\s*(\d+)$/;
  var FRAC_PAREN = /^\(([^()]+)\)\s*\/\s*\(([^()]+)\)$/;
  var FRAC_PN = /^\(([^()]+)\)\s*\/\s*(\d+)$/;
  var FRAC_PD = /^(\d+)\s*\/\s*\(([^()]+)\)$/;
  var FRAC_BN = /^□\s*\/\s*(\d+)$/;
  var FRAC_BD = /^(\d+)\s*\/\s*□$/;
  var FRAC_PLAIN = /^(\d+)\s*\/\s*(\d+)$/;
  function fracTokenHtml(tok) {
    var m;
    if ((m = FRAC_MIXJ.exec(tok))) return '<span class="mix"><span>' + esc(m[1] + m[2]) + '</span>' + fracHtml(m[3], m[4]) + '</span>';
    if ((m = FRAC_MIXS.exec(tok))) return '<span class="mix"><span>' + esc(m[1]) + '</span>' + fracHtml(m[2], m[3]) + '</span>';
    if ((m = FRAC_PAREN.exec(tok))) return fracHtml(m[1], m[2]);
    if ((m = FRAC_PN.exec(tok))) return fracHtml(m[1], m[2]);
    if ((m = FRAC_PD.exec(tok))) return fracHtml(m[1], m[2]);
    if ((m = FRAC_BN.exec(tok))) return fracHtml('□', m[1]);
    if ((m = FRAC_BD.exec(tok))) return fracHtml(m[1], '□');
    if ((m = FRAC_PLAIN.exec(tok))) return fracHtml(m[1], m[2]);
    return esc(tok);
  }
  function fmtMathHtml(text) {
    var s = String(text == null ? '' : text), out = '', last = 0, m;
    FRAC_RX.lastIndex = 0;
    while ((m = FRAC_RX.exec(s))) {
      out += esc(s.slice(last, m.index)) + fracTokenHtml(m[0]);
      last = FRAC_RX.lastIndex;
    }
    out += esc(s.slice(last));
    return out.replace(/\n/g, '<br>');
  }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function sgn(v) { return (v >= 0 ? '+ ' : '− ') + Math.abs(v); }
  function reduceMotion() { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); }
  function shuffle(arr) { for (var i = arr.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = arr[i]; arr[i] = arr[j]; arr[j] = t; } return arr; }
  function todayKey() { var d = new Date(); var p = function (n) { return (n < 10 ? '0' : '') + n; }; return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()); }
  function dayIndex() { var d = new Date(); return Math.floor(d.getTime() / 86400000); }

  /* 저장 */
  var R = GRAPH.rules;
  var memStore = {};
  function lsGet(k) { try { var v = localStorage.getItem(k); return v == null ? (k in memStore ? memStore[k] : null) : v; } catch (e) { return (k in memStore) ? memStore[k] : null; } }
  function lsSet(k, v) { memStore[k] = String(v); try { localStorage.setItem(k, String(v)); } catch (e) { } }

  var G = window.THEME01, IT = window.ITEMS, GR = window.GRAPH, QUIZ = window.QUIZ_BANK, V5 = window.V5_BANK, FACT = window.FACT_BANK;

  function blankDex() { return { endingsSeen: [], v5Seen: [], runs: 0, answered: 0, correct: 0 }; }
  function blankSheet() { return { lantern: R.start.lantern, hp: R.start.hp, trust: 0, wounds: [], clues: [], companions: [], items: [], flags: [] }; }
  function blankMapshop() {
    return { stampsDate: '', stampsUsed: 0, stats: {}, success: 0, tries: 0, frags: {}, magnet: false, rumors: [], journals: [], jobs: {} };
  }
  function blankState(keepDex) {
    var s = {
      v: 1, grade: 3, mode: 'all', sound: true,
      sheet: blankSheet(), gate: 1,
      cleared: [false, false, false, false, false, false, false, false, false, false],
      results: {}, run: null, asked: [], wrong: [],
      branches: {}, branchSuccess: 0, branchRisk: 0,
      themeEnding: null, themeCleared: false, revoyage: false, titles: [], mainTitle: null, history: [],
      mapshop: blankMapshop(),
      dex: keepDex || blankDex()
    };
    return s;
  }
  function loadState() {
    var raw = lsGet(R.saveKey);
    if (!raw) return blankState();
    try {
      var s = JSON.parse(raw);
      if (!s || !s.sheet) return blankState();
      var d = blankState();
      for (var k in d) if (!(k in s)) s[k] = d[k];
      if (!s.dex) s.dex = blankDex();
      if (!s.mapshop) s.mapshop = blankMapshop();
      return s;
    } catch (e) { return blankState(); }
  }
  var S = loadState();
  function save() { try { lsSet(R.saveKey, JSON.stringify(S)); } catch (e) { } }

  /* ────────────────────────────── 오디오 (0KB WebAudio) ────────────────────────────── */
  var AC = null;
  function audioPlay(kind) {
    if (!S.sound) return;
    try {
      var C = window.AudioContext || window.webkitAudioContext; if (!C) return;
      if (!AC) AC = new C();
      if (AC.state === 'suspended') AC.resume();
      var now = AC.currentTime;
      var seq = { click: [[520, 0.04]], ok: [[660, 0.07], [880, 0.09]], no: [[260, 0.12], [200, 0.14]], dice: [[300, 0.05], [420, 0.06], [560, 0.08]], win: [[523, 0.09], [659, 0.1], [784, 0.14]], clue: [[740, 0.08], [990, 0.08]] }[kind] || [[440, 0.05]];
      var t = now;
      seq.forEach(function (p) {
        var o = AC.createOscillator(), g = AC.createGain();
        o.type = 'triangle'; o.frequency.value = p[0];
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.09, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + p[1]);
        o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + p[1] + 0.02);
        t += p[1] * 0.9;
      });
    } catch (e) { }
  }

  /* ────────────────────────────── 토스트 · 모달 ────────────────────────────── */
  function toast(msg) {
    var root = $('#toast-root'); if (!root) return;
    var el = document.createElement('div'); el.className = 'toast'; el.textContent = msg;
    root.appendChild(el);
    setTimeout(function () { el.remove(); }, 2400);
  }
  var modalOpen = false;
  function openModal(html, onMount) {
    var root = $('#modal-root');
    root.innerHTML = '<div class="modal-back" data-close="1"><div class="modal" role="dialog" aria-modal="true">' + html + '</div></div>';
    modalOpen = true;
    var back = $('.modal-back', root);
    back.addEventListener('click', function (e) { if (e.target === back) closeModal(); });
    $$('[data-close="1"]', root).forEach(function (b) { if (b.tagName === 'BUTTON') b.addEventListener('click', closeModal); });
    if (onMount) onMount($('.modal', root));
  }
  function closeModal() { var root = $('#modal-root'); root.innerHTML = ''; modalOpen = false; }
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modalOpen) closeModal(); });

  /* ────────────────────────────── 이미지 ────────────────────────────── */
  var NEW_FILES = GR.imageSlots.new.concat(GR.imageSlots.optional).map(function (x) { return x.file; });
  function slotSrc(name) {
    if (!name) return '';
    if (NEW_FILES.indexOf(name) >= 0) return 'img/new/' + name;
    if (name.indexOf('npc_') === 0 || name.indexOf('chart_') === 0 || name.indexOf('climax_') === 0 || name.indexOf('bg_mapshop') === 0) return 'img/new/' + name;
    return 'img/reuse/' + name;
  }
  var IMG_ST = window.IMG_STATUS || null;
  function slotReady(name) {
    if (!name) return false;
    if (NEW_FILES.indexOf(name) >= 0 || name.indexOf('npc_') === 0 || name.indexOf('chart_') === 0) {
      if (!IMG_ST || !IMG_ST.have) return true; /* 현황 파일이 없으면 그대로 시도 */
      return IMG_ST.have.indexOf(name) >= 0;
    }
    return true;
  }
  function imgBox(name, cls, fb) {
    if (!slotReady(name)) return '<span class="imgbox broken ' + (cls || '') + '"><span class="imgph">' + esc(fb || '') + '</span></span>';
    var src = slotSrc(name);
    return '<span class="imgbox ' + (cls || '') + '"><img src="' + esc(src) + '" alt="" loading="lazy" onerror="this.parentNode.classList.add(\'broken\')"><span class="imgph">' + esc(fb || '') + '</span></span>';
  }

  /* ────────────────────────────── 상태 도우미 ────────────────────────────── */
  function gate(no) { return G.gates[(no || S.gate) - 1]; }
  function clearedCount() { return S.cleared.filter(Boolean).length; }
  function nextGateNo() { for (var i = 0; i < 10; i++) if (!S.cleared[i]) return i + 1; return 0; }
  function hasFlag(f) { return S.sheet.flags.indexOf(f) >= 0; }
  function addFlag(f) { if (f && S.sheet.flags.indexOf(f) < 0) S.sheet.flags.push(f); }
  function hasItem(id) { return S.sheet.items.indexOf(id) >= 0; }
  function addItem(id) { if (id && S.sheet.items.indexOf(id) < 0) { S.sheet.items.push(id); return true; } return false; }
  function addClue(id, label) {
    if (S.sheet.clues.some(function (c) { return c.id === id; })) return false;
    S.sheet.clues.push({ id: id, label: label }); return true;
  }
  function hasClue(id) { return S.sheet.clues.some(function (c) { return c.id === id; }); }
  var RARE_CLUES = ['two_guests', 'orig_light', 'gear_beat', 'ice_song', 'golden_bottle'];
  function rareClueCount() { return RARE_CLUES.filter(hasClue).length; }
  function hasCompanion(no) { return S.sheet.companions.indexOf(no) >= 0; }
  function companionBonus() { return Math.min(R.start.companionBonusMax, S.sheet.companions.length); }
  function woundPenalty() { return S.sheet.wounds.length; }
  function addTrust(n) { S.sheet.trust = clamp(S.sheet.trust + n, 0, 5); }
  function addLantern(n) { S.sheet.lantern = clamp(S.sheet.lantern + n, 0, R.start.lanternMax); }
  function addHp(n) { S.sheet.hp = clamp(S.sheet.hp + n, 0, R.start.hpMax); }
  var WOUND_KEYS = ['wet_cloak', 'broken_oar', 'cotton_hat'];
  function addWound() {
    if (S.sheet.wounds.length < R.start.wounds) {
      var w = WOUND_KEYS.filter(function (k) { return S.sheet.wounds.indexOf(k) < 0; })[0] || WOUND_KEYS[0];
      S.sheet.wounds.push(w); return w;
    }
    addHp(-1); return null;
  }
  function woundName(k) { var w = IT.wounds.filter(function (x) { return x.key === k; })[0]; return w ? w.name : k; }
  function companionName(no) { var c = IT.companions.filter(function (x) { return x.no === no; })[0]; return c ? c.name : ''; }

  /* ────────────────────────────── 확률 ────────────────────────────── */
  function pSuccess(target, bonus) {
    var n = 0;
    for (var d = 2; d <= 6; d++) if (d + bonus >= target) n++; /* 자연 1은 무조건 실패(풍덩) */
    return Math.round((n / 6) * 100);
  }
  function minRollText(target, bonus) {
    var need = Math.max(2, target - bonus);
    if (need > 6) return '불가능';
    return need + ' 이상';
  }

  /* ────────────────────────────── 화면 라우터 ────────────────────────────── */
  var curScreen = 'cover';
  function show(name) {
    curScreen = name;
    ['cover', 'map', 'story', 'record', 'mapshop'].forEach(function (n) {
      var el = $('#scr-' + n); if (el) el.hidden = n !== name;
    });
    document.body.dataset.screen = name;
    if (name === 'cover') renderCover();
    if (name === 'map') renderMap();
    if (name === 'story') renderStory();
    if (name === 'record') renderRecord();
    if (name === 'mapshop') renderMapshop();
    window.scrollTo(0, 0);
  }
  $$('.tabbar .tab').forEach(function (b) {
    b.addEventListener('click', function () {
      if (b.getAttribute('aria-disabled') === 'true') { toast('이 독립 시연본은 모험 탭만 열려 있어요'); return; }
      if (S.run && S.run.phase !== 'done' && !S.run.bad && S.run.step < 99) {
        /* 진행 중인 관문이 있으면 게임북으로 */
        show('story'); return;
      }
      show('map');
    });
  });
  $('#btn-sheetmap').addEventListener('click', openSheetMap);
  $('#btn-settings').addEventListener('click', openSettings);

  /* ────────────────────────────── 표지 ────────────────────────────── */
  var MODES = [
    { key: 'all', label: '전과목', note: '수학·영어·과학·사회 (기본)' },
    { key: 'sci_soc', label: '사회·과학 중심', note: '바다·하늘·땅 결' },
    { key: 'math', label: '수학 집중', note: '수학 문항만' },
    { key: 'canon', label: '비교과 상식', note: '상식 OX + 마음 거울' }
  ];
  function renderCover() {
    var el = $('#scr-cover');
    var hasRun = !!S.run || clearedCount() > 0;
    var m = G.meta;
    var ng = nextGateNo();
    var startLabel = hasRun ? ('이어서 항해하기' + (S.run ? ' — ' + gate(S.run.gateNo).place : (ng ? ' — ' + gate(ng).place : ' — 완주'))) : '항해를 시작한다';
    var seen = S.dex.endingsSeen.length;
    var html = '';
    html += '<div class="cover"><div class="cover-art"></div><div class="cover-inner">';
    html += '<div class="cover-kicker"><span class="chip gold">안개바람</span><span class="chip">' + esc(m.arc) + '</span><span class="chip">01 대항해시대</span></div>';
    html += '<h1 class="cover-title">별빛 우편선과<br>소리를 삼킨 유리병</h1>';
    html += '<div class="cover-chapter">10관문 · 관문 결말 40 · 대결말 4 · 거점 의뢰소 「고래등 해도소」</div>';
    html += '<p class="cover-hook">' + storyHtml(m.hook) + '</p>';
    html += '<div class="cover-setup">';
    html += '<div class="setup-row"><div class="setup-label"><span>학년</span><span class="setup-note">문항 난이도와 교과 범위</span></div><div class="seg" id="seg-grade">' +
      [3, 4, 5, 6].map(function (g) { return '<button type="button" data-g="' + g + '" aria-pressed="' + (S.grade === g) + '">' + g + '학년</button>'; }).join('') + '</div></div>';
    html += '<div class="setup-row"><div class="setup-label"><span>과목 모드</span><span class="setup-note">' + esc((MODES.filter(function (x) { return x.key === S.mode; })[0] || MODES[0]).note) + '</span></div><div class="seg" id="seg-mode">' +
      MODES.map(function (md) { return '<button type="button" data-m="' + md.key + '" aria-pressed="' + (S.mode === md.key) + '">' + esc(md.label) + '</button>'; }).join('') + '</div></div>';
    html += '<div class="cover-actions">';
    html += '<button type="button" class="btn primary" id="btn-start">' + esc(startLabel) + ' →</button>';
    if (hasRun) html += '<button type="button" class="btn" id="btn-fresh">처음부터 새 항해</button>';
    if (S.themeCleared) html += '<button type="button" class="btn" id="btn-revoyage">재항해 (바다를 다시 걷기)</button>';
    html += '</div>';
    html += '<div class="cover-stats">';
    html += '<span class="chip teal">관문 ' + clearedCount() + ' / 10</span>';
    html += '<span class="chip">결말 도감 ' + seen + ' / 40</span>';
    html += '<span class="chip">기념품 ' + S.sheet.items.length + ' / 10</span>';
    html += '<span class="chip">동료 ' + S.sheet.companions.length + ' / 9</span>';
    html += '<span class="chip gold">문항 ' + QUIZ.meta.total + ' · 마음 거울 ' + V5.meta.total + '</span>';
    html += '</div></div></div></div>';

    /* 안내 카드 */
    html += '<div class="card soft"><div class="card-title">이 독립판은 이렇게 달려요</div><div class="card-sub">여행자 시트(등불·체력·신뢰·상처·단서·동료)는 관문이 바뀌어도 이어지고, 첫 선택 → 주사위 판정 → 회피 불가 학습 결투 → 반전 → 갈림 판정 → 마음 거울 → 엔딩 카드의 7비트로 관문을 지납니다.</div>' +
      '<div class="btn-row" style="margin-top:10px"><button type="button" class="btn small" id="btn-go-record">여정 기록 보기</button><button type="button" class="btn small" id="btn-go-mapshop">고래등 해도소 ' + (S.themeCleared ? '열기' : '미리 보기') + '</button></div></div>';
    el.innerHTML = html;

    $$('#seg-grade button', el).forEach(function (b) { b.addEventListener('click', function () { S.grade = +b.dataset.g; save(); renderCover(); audioPlay('click'); }); });
    $$('#seg-mode button', el).forEach(function (b) { b.addEventListener('click', function () { S.mode = b.dataset.m; save(); renderCover(); audioPlay('click'); }); });
    $('#btn-start', el).addEventListener('click', function () { audioPlay('click'); continueVoyage(); });
    var fb = $('#btn-fresh', el); if (fb) fb.addEventListener('click', function () { confirmFresh(); });
    var rb = $('#btn-revoyage', el); if (rb) rb.addEventListener('click', function () { confirmRevoyage(); });
    $('#btn-go-record', el).addEventListener('click', function () { show('record'); });
    $('#btn-go-mapshop', el).addEventListener('click', function () { show('mapshop'); });
  }
  function continueVoyage() {
    if (S.run) { show('story'); return; }
    var ng = nextGateNo();
    if (ng === 0) { show('map'); return; }
    enterGate(ng);
  }
  function confirmFresh() {
    openModal('<div class="modal-h"><h3>처음부터 새 항해</h3><button class="btn small" data-close="1">닫기</button></div>' +
      '<p class="narr">지금 항해(등불·체력·단서·동료·관문 진행)를 새로 시작할 거예요. <b>여정 기록(결말 도감)은 그대로 남아요.</b></p>' +
      '<div class="btn-row"><button class="btn primary" id="m-yes">새 항해 시작</button><button class="btn" data-close="1">취소</button></div>', function (m) {
        $('#m-yes', m).addEventListener('click', function () {
          var dex = S.dex, grade = S.grade, mode = S.mode, sound = S.sound, ms = S.mapshop;
          S = blankState(dex); S.grade = grade; S.mode = mode; S.sound = sound; S.mapshop = ms;
          save(); closeModal(); show('cover'); toast('새 항해를 준비했어요');
        });
      });
  }
  function confirmRevoyage() {
    openModal('<div class="modal-h"><h3>재항해 — 바다를 다시 걷기</h3><button class="btn small" data-close="1">닫기</button></div>' +
      '<p class="narr">대륙 열쇠 <b>별빛 소리병</b>을 품고 바다를 다시 걷습니다. 등불·체력·신뢰·단서·동료·기념품과 관문 진행은 새로 시작하고, <b>01-01의 잠긴 기억의 문</b>이 이번에는 대륙 열쇠로 열려요. 여정 기록과 의뢰소는 그대로 남습니다.</p>' +
      '<div class="btn-row"><button class="btn primary" id="m-yes">재항해 시작</button><button class="btn" data-close="1">취소</button></div>', function (m) {
        $('#m-yes', m).addEventListener('click', function () {
          var dex = S.dex, grade = S.grade, mode = S.mode, sound = S.sound, ms = S.mapshop;
          S = blankState(dex); S.grade = grade; S.mode = mode; S.sound = sound; S.mapshop = ms;
          S.themeCleared = true; S.revoyage = true; S.sheet.flags.push('arc1_key_sound_bottle');
          save(); closeModal(); show('map'); toast('재항해 — 별빛 소리병을 품고 다시 출항!');
        });
      });
  }

  /* ────────────────────────────── 설정 ────────────────────────────── */
  function openSettings() {
    openModal('<div class="modal-h"><h3>설정</h3><button class="btn small" data-close="1">닫기</button></div>' +
      '<div class="setup-row"><div class="setup-label"><span>학년</span></div><div class="seg" id="set-grade">' +
      [3, 4, 5, 6].map(function (g) { return '<button type="button" data-g="' + g + '" aria-pressed="' + (S.grade === g) + '">' + g + '학년</button>'; }).join('') + '</div></div>' +
      '<div class="setup-row"><div class="setup-label"><span>과목 모드</span></div><div class="seg" id="set-mode">' +
      MODES.map(function (md) { return '<button type="button" data-m="' + md.key + '" aria-pressed="' + (S.mode === md.key) + '">' + esc(md.label) + '</button>'; }).join('') + '</div></div>' +
      '<div class="setup-row"><div class="setup-label"><span>소리</span></div><div class="seg" id="set-sound"><button type="button" data-v="1" aria-pressed="' + (!!S.sound) + '">켜기</button><button type="button" data-v="0" aria-pressed="' + (!S.sound) + '">끄기</button></div></div>' +
      '<div class="btn-row"><button type="button" class="btn" id="set-fresh">처음부터 다시 항해</button>' +
      (S.themeCleared ? '<button type="button" class="btn" id="set-revoyage">재항해</button>' : '') + '</div>' +
      '<p class="card-sub">독립 시연본 — 저장은 이 브라우저에만 남아요. 다른 화면과 분리된 단독 체험이에요.</p>', function (m) {
        $$('#set-grade button', m).forEach(function (b) { b.addEventListener('click', function () { S.grade = +b.dataset.g; save(); $$('#set-grade button', m).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); }); });
        $$('#set-mode button', m).forEach(function (b) { b.addEventListener('click', function () { S.mode = b.dataset.m; save(); $$('#set-mode button', m).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); }); });
        $$('#set-sound button', m).forEach(function (b) { b.addEventListener('click', function () { S.sound = b.dataset.v === '1'; save(); $$('#set-sound button', m).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); }); });
        $('#set-fresh', m).addEventListener('click', function () { closeModal(); confirmFresh(); });
        var rv = $('#set-revoyage', m); if (rv) rv.addEventListener('click', function () { closeModal(); confirmRevoyage(); });
      });
  }

  /* ────────────────────────────── 별빛 항해도 2.0 (지도 렌더 공용) ────────────────────────────── */
  function mapMarkup(opts) {
    opts = opts || {};
    var big = !!opts.big;
    var w = GR.mapSize[0], h = GR.mapSize[1];
    var svg = '<svg class="maplayer" viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none" aria-hidden="true">';
    /* 본선 간선: 지나온 길은 금빛 실선, 남은 길은 안개 점선 */
    GR.edges.forEach(function (e) {
      var a = gate(e[0]).map, b = gate(e[1]).map;
      var done = S.cleared[e[0] - 1];
      var cur = (S.run && S.run.gateNo === e[0]);
      if (done) svg += '<path d="M' + a[0] + ' ' + a[1] + ' L' + b[0] + ' ' + b[1] + '" stroke="#f2c56b" stroke-width="5" stroke-linecap="round" opacity=".9" filter="url(#glow)"/>';
      else svg += '<path d="M' + a[0] + ' ' + a[1] + ' L' + b[0] + ' ' + b[1] + '" stroke="#bfe3ff" stroke-width="2.5" stroke-dasharray="10 12" opacity="' + (cur ? '.75' : '.3') + '"/>';
    });
    /* 분기 거점 연결선 */
    GR.branches.forEach(function (br) {
      var a = gate(br.after).map, b = [br.x, br.y];
      var st = S.branches[br.id];
      if (S.cleared[br.after - 1]) {
        svg += '<path d="M' + a[0] + ' ' + a[1] + ' L' + b[0] + ' ' + b[1] + '" stroke="' + (st && st.ok ? '#8fe0b4' : '#ffd58f') + '" stroke-width="3" stroke-dasharray="' + (st && st.ok ? '0' : '5 7') + '" opacity=".8"/>';
      }
    });
    /* 의뢰소 연결 */
    var hb = gate(10).map;
    svg += '<path d="M' + hb[0] + ' ' + hb[1] + ' L1442 344" stroke="' + (S.themeCleared ? '#b9a8ff' : '#8fa6b8') + '" stroke-width="3" stroke-dasharray="' + (S.themeCleared ? '0' : '5 7') + '" opacity=".85"/>';
    svg += '<defs><filter id="glow" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs></svg>';

    var pins = '';
    var ng = nextGateNo();
    G.gates.forEach(function (g) {
      var no = g.no, done = S.cleared[no - 1];
      var cls = 'pin gate-pin ' + (done ? 'done' : (no === ng ? 'avail' : 'locked'));
      if (S.run && S.run.gateNo === no && !done) cls += ' current';
      var p = gate(no).map;
      pins += '<button type="button" class="' + cls + '" data-gate="' + no + '" style="left:' + (p[0] / w * 100).toFixed(2) + '%;top:' + (p[1] / h * 100).toFixed(2) + '%" aria-label="' + no + '관문 ' + esc(g.place) + '">' +
        '<span class="num">' + no + '</span><span class="plabel">' + esc(g.place) + '</span></button>';
    });
    GR.branches.forEach(function (br) {
      if (!S.cleared[br.after - 1]) return; /* 앞 관문을 지나야 보인다 */
      var st = S.branches[br.id];
      var cls = 'pin branch ' + (st ? (st.ok ? 'done' : 'tried') : 'avail');
      var ic = br.kind === 'risk' ? '!' : (br.kind === 'secret' ? '?' : '茶');
      pins += '<button type="button" class="' + cls + '" data-branch="' + br.id + '" style="left:' + (br.x / w * 100).toFixed(2) + '%;top:' + (br.y / h * 100).toFixed(2) + '%" aria-label="' + esc(br.name) + '">' +
        '<span class="pico">' + ic + '</span><span class="plabel">' + esc(br.name) + '</span></button>';
    });
    /* 거점 의뢰소 핀 */
    pins += '<button type="button" class="pin branch ' + (S.themeCleared ? 'avail' : 'locked') + '" data-mapshop="1" style="left:' + (1442 / w * 100).toFixed(2) + '%;top:' + (344 / h * 100).toFixed(2) + '%" aria-label="고래등 해도소">' +
      '<span class="pico">' + (S.themeCleared ? '店' : '?') + '</span><span class="plabel">고래등 해도소</span></button>';

    return '<div class="' + (big ? 'mapwrap' : 'sheetmap-wrap') + '"><img class="mapbg" src="img/reuse/cover.webp" alt="별빛 항해도"><span class="mapfallback" hidden></span>' + svg + pins + '</div>';
  }
  function bindMapPins(root, onInfo) {
    $$('[data-gate]', root).forEach(function (b) { b.addEventListener('click', function () { onGatePin(+b.dataset.gate); }); });
    $$('[data-branch]', root).forEach(function (b) { b.addEventListener('click', function () { onBranchPin(b.dataset.branch); }); });
    $$('[data-mapshop]', root).forEach(function (b) { b.addEventListener('click', function () { closeModal(); show('mapshop'); }); });
  }

  /* ────────────────────────────── 모험 지도 화면 ────────────────────────────── */
  function renderMap() {
    var el = $('#scr-map');
    var ng = nextGateNo();
    var html = '';
    html += '<div class="card"><div class="section-h"><h3>별빛 항해도 2.0</h3><span class="n">관문 ' + clearedCount() + ' / 10 완주</span></div>';
    html += '<div class="card-sub" style="margin-bottom:8px">관문을 마칠 때마다 선택한 길이 금빛 선으로 남고, 위험·비밀 거점은 앞 관문을 지나면 안개가 걷혀요.</div>';
    html += mapMarkup({ big: true });
    html += '<div class="map-legend" style="margin-top:8px"><span class="legend-dot"><i style="background:#f2c56b"></i>지나온 길</span><span class="legend-dot"><i style="background:#bfe3ff;opacity:.5"></i>남은 길(점선)</span><span class="legend-dot"><i style="background:#ff9b7a"></i>위험 거점(!)</span><span class="legend-dot"><i style="background:#b9a8ff"></i>비밀 거점(?)</span><span class="legend-dot"><i style="background:#8fe0b4"></i>완료</span></div>';
    html += '<div class="btn-row" style="margin-top:8px"><button class="btn small" type="button" id="map-btn-record">여정 기록</button><button class="btn small" type="button" id="map-btn-mapshop">고래등 해도소</button><button class="btn small" type="button" id="map-btn-cover">표지</button></div>';
    html += '</div>';

    if (S.themeCleared && S.themeEnding) {
      html += '<div class="card soft"><div class="card-title">제1장 대결말 — ' + esc(S.themeEnding.title) + '</div><div class="card-sub">' + esc(S.themeEnding.summary) + '</div>' +
        '<div class="btn-row" style="margin-top:10px"><button class="btn primary" type="button" id="map-goto-mapshop">고래등 해도소 열기 →</button>' +
        '<button class="btn" type="button" id="map-goto-revoyage">재항해</button><button class="btn" type="button" id="map-goto-record">여정 기록</button></div></div>';
    }

    html += '<div class="section-h"><h3>관문 목록</h3><span class="n">' + esc(G.meta.label) + ' · ' + esc(G.meta.chapterTitle) + '</span></div>';
    html += '<div class="gate-list">';
    G.gates.forEach(function (g) {
      var no = g.no, done = S.cleared[no - 1], res = S.results[no];
      var avail = (no === ng);
      var cls = 'gate-row ' + (done ? 'done' : (avail ? 'avail' : 'locked'));
      var tierHtml = '';
      if (done && res) {
        tierHtml = '<span class="tierdots">' + ['normal', 'hidden', 'quirky', 'special'].map(function (t) { return '<i class="tierdot on ' + t + '" title="' + t + '"></i>'; }).join('') + '</span>';
      } else if (!done) {
        tierHtml = '<span class="tierdots">' + ['normal', 'hidden', 'quirky', 'special'].map(function (t) { return '<i class="tierdot ' + t + '"></i>'; }).join('') + '</span>';
      }
      html += '<button type="button" class="' + cls + '" data-gate="' + no + '" ' + ((!done && !avail) ? 'disabled' : '') + '>' +
        '<span class="gnum">' + pad2(no) + '</span>' +
        '<span><span class="gname">' + esc(g.place) + ' <small style="font-weight:600;color:var(--shell-muted)">《' + esc(g.title) + '》</small></span>' +
        '<span class="gsub" style="display:block">' + esc(g.keeper.name) + ' · ' + esc(g.souvenir.name) + ' · ' + (done ? (res ? '완료 — ' + esc(res.title) : '완료') : (avail ? '도전 가능' : '앞 관문을 지나야 열려요')) + '</span></span>' +
        '<span class="gright">' + tierHtml + (avail ? '<span class="chip gold sm">도전하기 →</span>' : '') + '</span></button>';
    });
    html += '</div>';
    el.innerHTML = html;

    bindMapPins(el, function (no) { onGatePin(no); });
    $$('.gate-row[data-gate]', el).forEach(function (b) { b.addEventListener('click', function () { if (!b.disabled) onGatePin(+b.dataset.gate); }); });
    $('#map-btn-record', el).addEventListener('click', function () { show('record'); });
    $('#map-btn-mapshop', el).addEventListener('click', function () { show('mapshop'); });
    $('#map-btn-cover', el).addEventListener('click', function () { show('cover'); });
    var mm = $('#map-goto-mapshop', el); if (mm) mm.addEventListener('click', function () { show('mapshop'); });
    var mr = $('#map-goto-revoyage', el); if (mr) mr.addEventListener('click', confirmRevoyage);
    var md = $('#map-goto-record', el); if (md) md.addEventListener('click', function () { show('record'); });
  }

  function onGatePin(no) {
    var g = gate(no), done = S.cleared[no - 1], res = S.results[no];
    var ng = nextGateNo();
    if (done) {
      var e = g.endings.filter(function (x) { return res && x.id === res.endingId; })[0] || g.endings[0];
      openModal('<div class="modal-h"><h3>' + no + '. ' + esc(g.place) + '</h3><button class="btn small" data-close="1">닫기</button></div>' +
        '<div class="ending-card ' + esc(res ? res.tier : 'normal') + '"><span class="ending-tier tier-' + esc(res ? res.tier : 'normal') + '">' + tierLabel(res ? res.tier : 'normal') + '</span>' +
        '<div class="ending-title">' + esc(res ? res.title : e.title) + '</div><div class="ending-sum">' + storyHtml(e.summary) + '</div></div>' +
        '<div class="card-sub">기념품 · ' + esc(g.souvenir.name) + ' · 문지기 ' + esc(g.keeper.name) + '</div>' +
        '<div class="btn-row"><button class="btn" id="m-replay" data-close="1">이 관문 다시 걸어보기</button><button class="btn primary" data-close="1">지도로</button></div>', function (m) {
          $('#m-replay', m).addEventListener('click', function () { closeModal(); enterGate(no, true); });
        });
      return;
    }
    if (no !== ng) { toast('앞 관문을 먼저 지나야 열려요'); return; }
    enterGate(no);
  }

  function onBranchPin(id) {
    var br = GR.branches.filter(function (b) { return b.id === id; })[0]; if (!br) return;
    var st = S.branches[id];
    if (st) { toast(st.ok ? '이미 성공한 거점이에요 — ' + br.name : '이번 항해에서는 이미 지나간 거점이에요'); return; }
    /* 조건 확인 */
    var ok = true, why = '';
    if (id === 'b1') { ok = hasItem('adv_01_02_mist_bell') || S.sheet.lantern >= 1; why = '안개 구멍 종 또는 등불 1이 필요해요'; }
    if (id === 'b2') { ok = hasCompanion(4); why = '동료 은결과 함께해야 열려요 (01-04에서 신뢰 3↑ 또는 특별 엔딩)'; }
    if (id === 'b3') { ok = S.sheet.lantern >= 1; why = '등불 1을 태워 입장해요'; }
    if (id === 'b4') { ok = hasItem('adv_01_07_ice_note_earmuffs'); why = '얼음 음표 귀마개가 필요해요'; }
    if (id === 'b5') { ok = hasCompanion(8); why = '동료 금돌과 함께해야 열려요 (01-08에서 신뢰 3↑ 또는 특별 엔딩)'; }
    if (id === 'b6') ok = true;
    if (!ok) { toast(why); return; }
    openBranch(br);
  }

  /* 분기 거점 모달 흐름 */
  function openBranch(br) {
    var state = { step: 0, pick: null, roll: null };
    function bonusOf() {
      var b = br.bonus || 0;
      if (br.id === 'b1' && hasItem('adv_01_02_mist_bell')) b = 1; /* 종 보유 시 +1 */
      if (state.pick && state.pick.bonus) b += state.pick.bonus;
      return b + companionBonus() - woundPenalty();
    }
    function renderBranch() {
      var html = '<div class="modal-h"><h3>' + esc(br.name) + '</h3><button class="btn small" data-close="1">닫기</button></div>';
      if (br.kind === 'rest' && state.step === 0) {
        html += '<div class="bubble">' + esc(br.intro) + '</div><div class="btn-row"><button class="btn primary" id="br-rest">꽃잎 차 마시기 (등불 +1 · 체력 +1)</button><button class="btn" data-close="1">나중에</button></div>';
      } else if (br.pick && state.pick === null && state.step === 0) {
        html += '<div class="bubble">' + esc(br.intro) + '</div><div class="job-choices">' + br.pick.map(function (p, i) {
          return '<button type="button" class="job-choice" data-pick="' + i + '"><span class="pc-ico">瓶</span><span><span class="jl">' + esc(p.label) + '</span><span class="jd">' + esc(p.hint) + '</span></span></button>';
        }).join('') + '</div>';
      } else if (state.step === 0) {
        var b = bonusOf(), tgt = br.target;
        if (br.costLantern && !state.paid) { addLantern(-br.costLantern); state.paid = true; save(); }
        html += '<div class="bubble">' + esc(br.intro) + '</div>';
        html += '<div class="dice-box"><div class="dice-row"><div class="die" id="br-die" aria-hidden="true"></div><div><div class="dice-math">d6 ' + sgn(b) + ' ≥ 목표 ' + tgt + '</div><div class="dice-sub">d6에서 <b>' + minRollText(tgt, b) + '</b> · 성공 확률 <b>' + pSuccess(tgt, b) + '%</b> · 자연 1은 풍덩, 자연 6은 별빛 한 점</div></div></div>' +
          '<div class="dice-mods"><div class="mod-row"><span>거점 보정' + (br.bonusFrom ? ' (' + esc(br.bonusFrom) + ')' : '') + '</span><b class="' + (b >= 0 ? 'pos' : 'neg') + '">' + (b >= 0 ? '+' : '') + b + '</b></div></div>' +
          '<div class="btn-row"><button class="btn primary" id="br-roll">주사위 굴리기</button><button class="btn" data-close="1">나중에</button></div></div>';
      } else {
        html += renderBranchResult(br, state.roll);
      }
      openModal(html, function (m) {
        var rest = $('#br-rest', m); if (rest) rest.addEventListener('click', function () {
          addLantern(br.rest.lantern); addHp(br.rest.hp); S.branches[br.id] = { ok: true, rest: true };
          save(); audioPlay('ok'); state.step = 1; state.roll = { rest: true }; renderBranch();
        });
        $$('[data-pick]', m).forEach(function (b2) { b2.addEventListener('click', function () { state.pick = br.pick[+b2.dataset.pick]; state.step = 0; renderBranch(); }); });
        var roll = $('#br-roll', m); if (roll) roll.addEventListener('click', function () { doBranchRoll(br, state, bonusOf(), renderBranch); });
        var again = $('#br-done', m); if (again) again.addEventListener('click', function () { closeModal(); if (curScreen === 'story') renderStory(); if (curScreen === 'map') renderMap(); });
      });
    }
    renderBranch();
  }
  function dieFace(n) {
    var map = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
    var dots = map[n] || [];
    var out = '';
    for (var i = 0; i < 9; i++) out += dots.indexOf(i) >= 0 ? '<i></i>' : '<span></span>';
    return out;
  }
  function doBranchRoll(br, state, bonus, rerender) {
    var die = $('#br-die'); if (die) { die.classList.add('rolling'); die.innerHTML = dieFace(1 + Math.floor(Math.random() * 6)); }
    audioPlay('dice');
    setTimeout(function () {
      var d = 1 + Math.floor(Math.random() * 6);
      var total = d + bonus, fumble = d === 1, crit = d === 6, success = !fumble && total >= br.target;
      var roll = { d: d, bonus: bonus, total: total, success: success, fumble: fumble, crit: crit };
      applyBranchEffects(br, roll);
      state.roll = roll; state.step = 1;
      rerender();
    }, reduceMotion() ? 30 : 520);
  }
  function applyBranchEffects(br, roll) {
    var ok = roll.success;
    if (ok) {
      S.branches[br.id] = { ok: true }; S.branchSuccess++;
      if (br.kind === 'risk') S.branchRisk++;
      if (br.success.clue) addClue(br.success.clue, br.success.clueLabel);
      if (br.success.trust) addTrust(br.success.trust);
      if (br.success.lantern) addLantern(br.success.lantern);
      if (br.success.hp) addHp(br.success.hp);
      if (roll.crit) addClue('starlight_dot_' + br.id, '별빛 한 점(' + br.name + ')');
    } else {
      S.branches[br.id] = { ok: false };
      var f = br.fail;
      if (f.wound) { addWound(); }
      if (f.lantern) addLantern(f.lantern);
      if (f.hp) addHp(f.hp);
      if (roll.fumble) { addWound(); }
    }
    save();
  }
  function renderBranchResult(br, roll) {
    if (roll.rest) {
      return '<div class="roll-result ok"><div class="ending-tier tier-hidden">쉼터</div><div class="narr">' + esc(br.rest.text) + '</div><div class="effects"><span class="eff gain">등불 +1</span><span class="eff gain">체력 +1</span></div></div><div class="btn-row"><button class="btn primary" id="br-done">돌아가기</button></div>';
    }
    var ok = roll.success;
    var txt = ok ? br.success.text : br.fail.text;
    var effs = '';
    if (ok) {
      if (br.success.clueLabel) effs += '<span class="eff clue">단서 · ' + esc(br.success.clueLabel) + '</span>';
      if (br.success.trust) effs += '<span class="eff trust">신뢰 +' + br.success.trust + '</span>';
      if (br.success.lantern) effs += '<span class="eff gain">등불 +' + br.success.lantern + '</span>';
      if (br.success.hp) effs += '<span class="eff gain">체력 +' + br.success.hp + '</span>';
      if (roll.crit) effs += '<span class="eff clue">별빛 한 점 · 보너스 단서</span>';
    } else {
      if (br.fail.wound) effs += '<span class="eff loss">상처 +1칸</span>';
      if (br.fail.lantern) effs += '<span class="eff loss">등불 ' + br.fail.lantern + '</span>';
      if (br.fail.hp) effs += '<span class="eff loss">체력 ' + br.fail.hp + '</span>';
      if (roll.fumble) effs += '<span class="eff loss">풍덩! 상처 +1칸</span>';
    }
    return '<div class="roll-result ' + (ok ? 'great' : 'mishap') + '"><div class="dice-row"><div class="die" aria-hidden="true">' + dieFace(roll.d) + '</div><div><div class="dice-math">d6=' + roll.d + ' ' + sgn(roll.bonus) + ' = ' + roll.total + (ok ? ' ≥ ' + br.target : ' < ' + br.target) + ' · ' + (ok ? '성공!' : (roll.fumble ? '풍덩!' : '실패')) + '</div>' +
      (roll.crit ? '<div class="dice-sub"><span class="badge crit">자연 6 · 별빛 한 점</span></div>' : '') + (roll.fumble ? '<div class="dice-sub"><span class="badge fumble">자연 1 · 풍덩!</span></div>' : '') + '</div></div>' +
      '<div class="narr">' + storyHtml(txt) + '</div><div class="effects">' + effs + '</div></div>' +
      '<div class="btn-row"><button class="btn primary" id="br-done">돌아가기</button></div>';
  }

  /* ────────────────────────────── 관문 게임북 엔진 ────────────────────────────── */
  function travelFx(fromName, toName, n, cb) {
    var d = document.createElement('div'); d.className = 'travelfx';
    d.innerHTML = '<div class="tf-kicker">항로를 잇는다</div><svg class="tf-svg" viewBox="0 0 300 60" aria-hidden="true"><path class="tf-path" d="M14 46 C 80 10, 200 70, 286 16"/><circle class="tf-boat" r="6" cx="14" cy="46"/></svg><div class="tf-names">' + esc(fromName) + ' → ' + esc(toName) + '</div><div class="tf-sub">항로 ' + n + '번째 섬 · 탭하면 건너뛰어요</div>';
    document.body.appendChild(d);
    var done = false;
    function finish() { if (done) return; done = true; d.remove(); if (cb) cb(); }
    d.addEventListener('click', finish);
    setTimeout(finish, reduceMotion() ? 60 : 1150);
  }
  function enterGate(no, replay) {
    var g = gate(no);
    S.run = {
      gateNo: no, step: 0, replay: !!replay, choiceKey: null, first: null, firstMod: 0,
      duel: null, duelBonus: 0, factPass: false, lanternBurn: false, lanternUsed: false,
      fork: null, mirror: null, memoryGate: false, bias: null, ending: null, bad: null, rewardsApplied: false
    };
    save();
    show('story');
  }
  function run() { return S.run; }
  function phase() { var g = gate(S.run.gateNo); return g.rhythm[Math.min(S.run.step, g.rhythm.length - 1)]; }
  function advance() { S.run.step++; save(); renderStory(); }

  function hudHtml(g) {
    var sh = S.sheet;
    function pips(n, max, cls) { var o = ''; for (var i = 0; i < max; i++) o += '<i class="pip ' + (i < n ? 'on ' + cls : '') + '"></i>'; return '<span class="pips">' + o + '</span>'; }
    var h = '<div class="hud">';
    h += '<span class="hud-stat" title="등불"><span class="lbl">등불</span>' + pips(sh.lantern, R.start.lanternMax, 'lantern') + '<b>' + sh.lantern + '</b></span>';
    h += '<span class="hud-stat" title="체력"><span class="lbl">체력</span>' + pips(sh.hp, R.start.hpMax, 'hp') + '<b>' + sh.hp + '</b></span>';
    h += '<span class="hud-stat" title="신뢰"><span class="lbl">신뢰</span>' + pips(sh.trust, 5, 'trust') + '<b>' + sh.trust + '</b></span>';
    h += '<span class="hud-stat" title="상처"><span class="lbl">상처</span>' + pips(sh.wounds.length, R.start.wounds, 'wound') + '<b>' + sh.wounds.length + '</b></span>';
    h += '<button type="button" class="hud-badge" id="hud-clues" title="단서 목록"><span>단서</span><b>' + sh.clues.length + '</b></button>';
    h += '<button type="button" class="hud-badge" id="hud-comp" title="동료 목록"><span>동료</span><b>' + sh.companions.length + '</b></button>';
    h += '<button type="button" class="hud-badge" id="hud-back" title="지도로">지도</button>';
    h += '</div>';
    return h;
  }

  function renderStory() {
    var el = $('#scr-story');
    var r = S.run;
    if (!r) { show('map'); return; }
    var g = gate(r.gateNo);
    var view = g.view || [50, 50, 1.6];
    var ph = (r.bad ? 'BAD' : (r.step >= g.rhythm.length ? 'DONE' : phase()));
    var html = '<div class="stage">';
    html += '<div class="stage-art" style="background-size:' + (view[2] * 100) + '% auto;background-position:' + view[0] + '% ' + view[1] + '%"></div>';
    html += '<div class="stage-top"><div class="stage-toprow"><div class="gate-tag">' + pad2(g.no) + ' · ' + esc(g.place) + '<small>《' + esc(g.title) + '》</small></div>' +
      '<button type="button" class="mini-chip" id="story-sheetmap">항해도</button></div>' + hudHtml(g) + '</div>';
    html += '<div class="keeper"><span class="keeper-box imgbox-host">' + imgBox(g.keeper.img, 'keeper-box', g.keeper.short) + '</span><span class="keeper-name">' + esc(g.keeper.name) + '</span></div>';
    html += '<div class="stage-gap"></div>';
    html += '<div class="panel" id="story-panel"><div class="panel-scroll" id="story-scroll">' + beatHtml(g, ph) + '</div></div>';
    html += '</div>';
    el.innerHTML = html;

    var sm = $('#story-sheetmap', el); if (sm) sm.addEventListener('click', openSheetMap);
    var hb = $('#hud-back', el); if (hb) hb.addEventListener('click', function () { show('map'); });
    var hc = $('#hud-clues', el); if (hc) hc.addEventListener('click', openCluesModal);
    var hp = $('#hud-comp', el); if (hp) hp.addEventListener('click', openCompanionsModal);
    bindBeat(el, g, ph);
  }
  function pad2(n) { return n < 10 ? '0' + n : String(n); }

  function beatTag(txt) { return '<div class="beat-tag"><i></i>' + esc(txt) + '</div>'; }
  function effHtml(effs) { return '<div class="effects">' + effs.join('') + '</div>'; }
  function eff(kind, text) { return '<span class="eff ' + kind + '">' + esc(text) + '</span>'; }

  /* ── 비트별 HTML ── */
  function beatHtml(g, ph) {
    var r = S.run;
    if (r.bad) return badHtml(r.bad);
    if (r.step >= g.rhythm.length) { if (!r.ending) finalizeEnding(g); return endingHtml(g); }
    switch (ph) {
      case 'B1': return b1Html(g);
      case 'B2': return b2Html(g);
      case 'B3': return b3Html(g);
      case 'B4': return b4Html(g);
      case 'B5': return b5Html(g);
      case 'B6': return b6Html(g);
      case 'B7': return b7Html(g);
    }
    return '';
  }

  /* 기억의 문 잠금/개방 */
  function memoryGateState(g) {
    var n = g.no;
    if (n === 1) {
      if (S.themeCleared && S.revoyage && hasFlag('arc1_key_sound_bottle')) return { open: true, why: '대륙 열쇠 별빛 소리병으로 열린 문 (재항해)' };
      return { open: false, why: '제1부 바람의 왕국(38-10)에서 열리는 문 — 테마 완주 뒤 재항해에서 대륙 열쇠로 열려요' };
    }
    if (n === 2) return { open: hasFlag('v01_three_beat_song'), why: '01-01 숨은·특별 결말의 「세 박자 합창」 필요' };
    if (n === 3) return { open: hasFlag('v01_ghost_hold') || hasFlag('v01_bell_owner'), why: '01-02 숨은·특별 결말의 비밀 선창 열쇠 필요' };
    if (n === 4) return { open: hasFlag('v01_yesterday_truth') || hasFlag('v01_sky_post_chief'), why: '01-03 숨은·특별 결말의 우편대장 표식 필요' };
    if (n === 5) return { open: hasFlag('v01_other_me') || hasFlag('v01_two_memory_route'), why: '01-04 숨은·특별 결말의 거울 기억 필요' };
    if (n === 6) return { open: hasFlag('v01_restored_laugh') || hasFlag('v01_deputy_captain') || hasFlag('v01_three_beat_song') || hasClue('orig_light'), why: '01-05 숨은·특별 결말, 01-01 세 박자 합창, 또는 비밀 거점 「원래 불빛의 색」 필요' };
    if (n === 7) return { open: hasFlag('v01_window_reply') || hasFlag('v01_light_symphony') || hasClue('gear_beat'), why: '01-06 숨은·특별 결말 또는 위험 거점 「세 박자 톱니」 필요' };
    if (n === 8) return { open: hasFlag('v01_rest_box') || hasFlag('v01_aurora_bridge') || hasClue('ice_song'), why: '01-07 숨은·특별 결말 또는 위험 거점 「얼음 속 노래」 필요' };
    if (n === 9) return { open: rareClueCount() >= 2 || S.branchSuccess >= 2, why: '위험·비밀 거점에서 얻는 희귀 단서 2종 이상, 또는 위험·비밀 거점 성공 2회 이상' };
    if (n === 10) return { open: S.sheet.companions.length >= 4 || rareClueCount() >= 2, why: '동료 4명 이상 또는 희귀 단서 2종 이상' };
    return { open: false, why: '' };
  }

  function choiceBadges(g, c) {
    var r = S.run, out = '';
    if (c.key === 'A') { out += '<span class="badge safe">안전 · 자동</span><span class="badge">단서 +1</span><span class="badge">다음 주사위 +1</span>'; }
    if (c.key === 'B') { out += '<span class="badge safe">안전 · 자동</span><span class="badge">신뢰 +1</span><span class="badge">단서 +1</span><span class="badge mem">마음 거울 힌트</span>'; }
    if (c.key === 'C') {
      var bonus = 1 + companionBonus() + (g.rhythm.indexOf('B3') < g.rhythm.indexOf('B2') ? (r.duelBonus || 0) : 0) - woundPenalty() + 0;
      var tgt = g.b5Target;
      out += '<span class="badge dice">내기 · d6 ' + sgn(bonus) + ' ≥ ' + tgt + ' (' + pSuccess(tgt, bonus) + '%)</span><span class="badge risk">실패 체력 −1</span><span class="badge">성공 신뢰 +2 · 등불 +1</span>';
    }
    if (c.key === 'D') {
      if (S.sheet.clues.length > 0) out += '<span class="badge safe">기지 · 자동</span><span class="badge risk">단서 1 소비</span><span class="badge">단서 +1 · 신뢰 +1 · 다음 주사위 +1</span>';
      else out += '<span class="badge lock">단서가 없어 꺼내 볼 수 없어요</span>';
    }
    return out;
  }

  function b1Html(g) {
    var r = S.run, h = '';
    h += beatTag('B1 · 현장');
    h += '<p class="narr">' + storyHtml(g.narration) + '</p>';
    h += '<div class="line"><span class="who">' + esc(g.keeperLine.speaker) + (g.keeperLine.note ? ' <span class="note">· ' + esc(g.keeperLine.note) + '</span>' : '') + '</span>' + storyHtml(g.keeperLine.text) + '</div>';
    h += '<div class="choices">';
    g.choices.forEach(function (c) {
      var dis = (c.key === 'D' && S.sheet.clues.length === 0);
      h += '<button type="button" class="choice" data-choice="' + c.key + '" ' + (dis ? 'disabled' : '') + '>' +
        '<span class="key">' + c.key + '</span><span><span class="ctext">' + storyHtml(c.label) + '</span><span class="cbadges">' + choiceBadges(g, c) + '</span></span></button>';
    });
    var ms = memoryGateState(g);
    h += '<button type="button" class="choice memory ' + (ms.open ? '' : 'locked') + '" data-choice="M" ' + (ms.open ? '' : 'disabled') + '>' +
      '<span class="key">✦</span><span><span class="ctext">기억의 문 — ' + storyHtml(g.memory.text) + '</span><span class="cbadges">' +
      (ms.open ? '<span class="badge mem">기억의 문 열림 · 자동 성공</span><span class="badge">단서 +1 · 신뢰 +1 · 특별 결말 직결</span>' : '<span class="badge lock">잠긴 문 — ' + esc(ms.why) + '</span>') + '</span></span></button>';
    h += '</div>';
    return h;
  }
  function b2Html(g) {
    var r = S.run;
    if (r.choiceKey === 'M') {
      return beatTag('B2 · 기억의 문') + '<div class="quote">' + storyHtml(g.memory.text) + '</div>' + effHtml([eff('clue', '단서 · ' + g.clues.M), eff('trust', '신뢰 +1')]) + '<div class="btn-row"><button class="btn primary" id="b2-next">계속 →</button></div>';
    }
    if (!r.first || !r.first.resolved) {
      var c = g.choices.filter(function (x) { return x.key === r.choiceKey; })[0];
      var h = beatTag('B2 · 첫 판정') + '<p class="narr"><strong>' + esc(r.choiceKey) + '</strong> · ' + storyHtml(c.label) + '</p>';
      if (r.choiceKey === 'C') {
        var bonus = 1 + companionBonus() + (r.duelBonus || 0) + (r.lanternBurn ? 1 : 0) - woundPenalty();
        h += diceBoxHtml({ target: g.b5Target, bonus: bonus, rows: diceRows(g, 'first'), idPrefix: 'first' });
        return h;
      }
      var effs = r.choiceKey === 'A' ? [eff('clue', '단서 · ' + g.clues.A), eff('gain', '다음 주사위 +1')]
        : r.choiceKey === 'B' ? [eff('trust', '신뢰 +1'), eff('clue', '단서 · ' + g.clues.B), eff('gain', '마음 거울 힌트')]
          : [eff('clue', '단서 · ' + g.clues.D), eff('trust', '신뢰 +1'), eff('gain', '다음 주사위 +1')];
      h += '<div class="dice-box"><div class="dice-math">' + (r.choiceKey === 'D' ? '기지 · 단서 1 소비 → 확정 성공' : '확정 성공') + '</div><div class="dice-sub">주사위 없이 이어집니다.</div>' + effHtml(effs) + '<div class="btn-row"><button class="btn primary" id="b2-auto">결과 보기</button></div></div>';
      return h;
    }
    var f = r.first;
    return beatTag('B2 · 첫 판정 결과') + storyHtml(f.text) + effHtml(f.effs) +
      (f.note ? '<div class="dice-sub">' + esc(f.note) + '</div>' : '') + '<div class="btn-row"><button class="btn primary" id="b2-next">계속 →</button></div>';
  }
  function diceRows(g, where) {
    var r = S.run, rows = [];
    if (where === 'first') {
      rows.push({ label: '첫 선택 (행동 내기)', v: 1 });
    } else {
      rows.push({ label: '첫 선택 보정', v: r.firstMod || 0 });
      rows.push({ label: '학습 결투', v: r.duelBonus || 0 });
    }
    rows.push({ label: '동료 ' + S.sheet.companions.length + '명 (최대 +2)', v: companionBonus() });
    rows.push({ label: '상처 ' + S.sheet.wounds.length + '칸 (칸당 −1)', v: -woundPenalty() });
    return rows;
  }
  function diceBoxHtml(opt) {
    var rows = opt.rows || [];
    var burnRow = '';
    if (!S.run.lanternUsed) {
      burnRow = '<button type="button" class="hud-btn" id="' + opt.idPrefix + '-burn" aria-pressed="' + (!!S.run.lanternBurn) + '" ' + (S.sheet.lantern <= 0 ? 'disabled' : '') + '>등불 태우기 (+1) — 등불 1 (관문당 1회)</button>';
    } else {
      burnRow = '<span class="badge lock">이번 관문에서 등불을 이미 태웠어요</span>';
    }
    var html = '<div class="dice-box"><div class="dice-row"><div class="die" id="' + opt.idPrefix + '-die" aria-hidden="true">' + dieFace(6) + '</div>';
    html += '<div style="flex:1 1 160px;min-width:0"><div class="dice-math" id="' + opt.idPrefix + '-math">d6 ' + sgn(opt.bonus) + ' ≥ 목표 ' + opt.target + '</div>';
    html += '<div class="dice-sub" id="' + opt.idPrefix + '-sub">d6에서 <b>' + minRollText(opt.target, opt.bonus) + '</b> · 성공 확률 <b>' + pSuccess(opt.target, opt.bonus) + '%</b></div>';
    html += '<div class="dice-sub">자연 6 = 별빛 한 점(보너스) · 자연 1 = 풍덩!(상처 1칸)</div></div></div>';
    html += '<div class="dice-mods" id="' + opt.idPrefix + '-mods">' + modRowsHtml(opt) + '</div>';
    html += '<div class="btn-row">' + burnRow + '<button type="button" class="btn primary" id="' + opt.idPrefix + '-roll">주사위 굴리기</button></div></div>';
    return html;
  }
  function modRowsHtml(opt) {
    var rows = (opt.rows || []).slice();
    if (S.run.lanternBurn) rows.push({ label: '등불 태우기', v: 1 });
    return rows.map(function (r) {
      if (!r.v && r.label.indexOf('첫 선택') !== 0 && r.label.indexOf('학습 결투') !== 0) return '<div class="mod-row"><span>' + esc(r.label) + '</span><b>' + r.v + '</b></div>';
      return '<div class="mod-row ' + (r.v > 0 ? 'pos' : (r.v < 0 ? 'neg' : '')) + '"><span>' + esc(r.label) + '</span><b>' + (r.v >= 0 ? '+' : '') + r.v + '</b></div>';
    }).join('');
  }

  /* B2 자동/주사위 해결 */
  function resolveFirstAuto(g) {
    var r = S.run, k = r.choiceKey, effs = [];
    var c = g.choices.filter(function (x) { return x.key === k; })[0];
    var ok = true, crit = false, fumble = false, d = null;
    if (k === 'A') {
      addClue('g' + g.no + '_A', g.clues.A); r.firstMod = 1;
      effs = [eff('clue', '단서 · ' + g.clues.A), eff('gain', '다음 주사위 +1')];
    } else if (k === 'B') {
      addClue('g' + g.no + '_B', g.clues.B); addTrust(1);
      effs = [eff('trust', '신뢰 +1'), eff('clue', '단서 · ' + g.clues.B)];
      effs.push(eff('gain', '마음 거울 힌트 · ' + g.mirror.hiddenTags.join('·') + ' 쪽에 마음이 닿아요'));
    } else if (k === 'D') {
      spendClue();
      addClue('g' + g.no + '_D', g.clues.D); addTrust(1); r.firstMod = 1;
      effs = [eff('loss', '단서 1 소비'), eff('clue', '단서 · ' + g.clues.D), eff('trust', '신뢰 +1'), eff('gain', '다음 주사위 +1')];
    }
    r.first = { resolved: true, key: k, ok: true, text: c.result, effs: effs, note: '' };
    afterEffectCheck();
    save();
  }
  function spendClue() {
    if (!S.sheet.clues.length) return;
    var idx = S.sheet.clues.findIndex(function (c) { return RARE_CLUES.indexOf(c.id) < 0 && c.id.indexOf('starlight_dot') !== 0; });
    if (idx < 0) idx = S.sheet.clues.findIndex(function (c) { return c.id.indexOf('starlight_dot') !== 0; });
    if (idx < 0) idx = 0;
    S.sheet.clues.splice(idx, 1);
  }
  function resolveFirstDice(g, d) {
    var r = S.run;
    var bonus = 1 + companionBonus() + (r.duelBonus || 0) + (r.lanternBurn ? 1 : 0) - woundPenalty();
    if (r.lanternBurn && !r.lanternUsed) { addLantern(-1); r.lanternUsed = true; }
    var total = d + bonus, fumble = d === 1, crit = d === 6, success = !fumble && total >= g.b5Target;
    var effs = [], note = '';
    var c = g.choices.filter(function (x) { return x.key === 'C'; })[0];
    if (success) {
      addClue('g' + g.no + '_C', g.clues.C); addTrust(2); addLantern(1); r.firstMod = 1;
      effs.push(eff('clue', '단서 · ' + g.clues.C), eff('trust', '신뢰 +2'), eff('gain', '등불 +1'), eff('gain', '다음 주사위 +1'));
      if (crit) { if (S.sheet.trust < 5) { addTrust(1); effs.push(eff('trust', '자연 6 · 별빛 한 점 — 신뢰 +1')); } else { addClue('starlight_dot_first_' + g.no, '별빛 한 점'); effs.push(eff('clue', '자연 6 · 별빛 한 점 — 보너스 단서')); } }
    } else {
      addHp(-1); addClue('g' + g.no + '_F', g.clues.F);
      effs.push(eff('loss', '체력 −1'), eff('clue', '엉뚱한 단서 · ' + g.clues.F));
      if (fumble) { var w = addWound(); effs.push(eff('loss', '자연 1 · 풍덩! ' + (w ? '상처 「' + woundName(w) + '」' : '상처가 가득 차 체력 −1'))); }
    }
    note = 'd6=' + d + ' ' + sgn(bonus) + ' = ' + total + (success ? ' ≥ ' + g.b5Target + ' · 성공!' : ' < ' + g.b5Target + ' · ' + (fumble ? '풍덩!' : '실패'));
    r.first = { resolved: true, key: 'C', ok: success, text: c.result, effs: effs, note: note, d: d, crit: crit, fumble: fumble };
    afterEffectCheck();
    save();
  }
  function afterEffectCheck() {
    var r = S.run;
    if (S.sheet.lantern <= 0) r.bad = 'lantern';
    else if (S.sheet.hp <= 0) r.bad = 'hp';
  }

  /* ── B3 학습 결투 ── */
  function subjectLabel(s) { return QUIZ.meta.subjectLabels[s] || (s === '상식' ? '비교과 상식' : s); }
  function pickDuelQuestions(g, n) {
    if (S.mode === 'canon') {
      var band = S.grade <= 4 ? '3-4' : '5-6';
      var poolF = FACT.q.filter(function (q) { return q.vb === band; });
      var freshF = poolF.filter(function (q) { return S.asked.indexOf(q.i) < 0; });
      if (freshF.length < n) { S.asked = S.asked.filter(function (id) { return !poolF.some(function (q) { return q.i === id; }); }); freshF = poolF.slice(); }
      shuffle(freshF);
      return freshF.slice(0, n).map(function (q) {
        var isTrue = Math.random() < 0.5;
        S.asked.push(q.i);
        return { bank: 'fact', i: q.i, s: '상식', ut: q.sub, d: q.d, t: 'OX', q: isTrue ? q.f : q.x, a: isTrue ? 'O' : 'X', e: q.e, src: q.i, std: '비교과 상식' };
      });
    }
    var pool = QUIZ.q.filter(function (q) { return q.g === S.grade && q.gate === g.no; });
    if (S.mode === 'sci_soc') { var p1 = pool.filter(function (q) { return q.s === 'sci' || q.s === 'soc'; }); if (p1.length >= n) pool = p1; }
    if (S.mode === 'math') { var p2 = pool.filter(function (q) { return q.s === 'math'; }); if (p2.length >= n) pool = p2; else { var allM = QUIZ.q.filter(function (q) { return q.g === S.grade && q.s === 'math'; }); pool = allM; } }
    var fresh = pool.filter(function (q) { return S.asked.indexOf(q.i) < 0; });
    if (fresh.length < n) { S.asked = S.asked.filter(function (id) { return !pool.some(function (q) { return q.i === id; }); }); fresh = pool.slice(); }
    shuffle(fresh);
    return fresh.slice(0, n).map(function (q) {
      S.asked.push(q.i);
      if (S.asked.length > 80) S.asked = S.asked.slice(-80);
      var rec = { bank: 'quiz', i: q.i, s: q.s, ut: q.ut, d: q.d, t: q.t, q: q.q, a: q.a, e: q.e, src: q.src, std: q.std };
      if (q.t === 'MC') rec.o = q.o.slice();
      return rec;
    });
  }
  function ensureDuel(g) {
    var r = S.run;
    if (!r.duel) {
      var n = g.duelCount;
      r.duel = { qs: pickDuelQuestions(g, n), idx: 0, picked: null, answered: false, correct: 0, done: false, results: [] };
      save();
    }
    return r.duel;
  }
  function b3Html(g) {
    var r = S.run, du = ensureDuel(g);
    var h = beatTag('B3 · 회피 불가 학습 결투 — ' + (g.boss ? '보스 ' : '') + du.qs.length + '문항');
    if (!du.done) {
      var q = du.qs[du.idx];
      h += '<p class="narr">' + storyHtml(g.crisis.text) + '</p>';
      h += '<div class="duel-head"><span class="dots">' + du.qs.map(function (_, i) {
        var cls = 'dot'; if (i < du.idx) cls += du.results[i] ? ' ok' : ' no'; else if (i === du.idx) cls += ' cur';
        return '<span class="' + cls + '"></span>';
      }).join('') + '</span><span class="chip sm">' + (du.idx + 1) + ' / ' + du.qs.length + '</span>' +
        '<span class="chip sm gold">' + esc(subjectLabel(q.s)) + '</span>' +
        '<span class="chip sm">' + esc(q.ut || '') + '</span>' +
        '<span class="chip sm">' + S.grade + '학년 · ' + esc(q.d || '') + (q.t === 'OX' ? ' · OX' : ' · 객관식') + '</span></div>';
      h += '<div class="qcard"><div class="qtext">' + fmtMathHtml(q.q) + '</div>';
      if (q.t === 'MC') {
        h += '<div class="qopts">' + q.o.map(function (o, i) {
          var cls = 'qopt'; if (du.answered) { if (i === q.a) cls += ' correct'; else if (i === du.picked) cls += ' wrong'; }
          return '<button type="button" class="' + cls + '" data-q="' + i + '" ' + (du.answered ? 'disabled' : '') + '><span class="okey">' + 'ABCD'[i] + '</span><span>' + fmtMathHtml(o) + '</span></button>';
        }).join('') + '</div>';
      } else {
        h += '<div class="qox">' + ['O', 'X'].map(function (v) {
          var cls = 'qopt'; if (du.answered) { if (v === q.a) cls += ' correct'; else if (v === du.picked) cls += ' wrong'; }
          return '<button type="button" class="' + cls + '" data-q="' + v + '" ' + (du.answered ? 'disabled' : '') + '><span class="okey">' + (v === 'O' ? '○' : '×') + '</span><span>' + (v === 'O' ? '맞아요' : '아니에요') + '</span></button>';
        }).join('') + '</div>';
      }
      if (du.answered) {
        var ok = du.results[du.idx];
        h += '<div class="verdict ' + (ok ? 'ok' : 'no') + '"><div class="vh">' + (ok ? '정답이에요!' : '아쉬워요 — 해설을 보고 넘어가요') + '</div>' +
          '<div class="exp">' + fmtMathHtml(q.e) + '</div>' +
          '<div class="src">출처 · ' + esc(q.src) + (q.ut ? ' · ' + esc(q.ut) : '') + ' · 2022 개정' + (q.std ? ' · ' + esc(q.std) : '') + '</div></div>';
        h += '<div class="btn-row"><button type="button" class="btn primary" id="q-next">' + (du.idx + 1 < du.qs.length ? '다음 문항 →' : '결투 결과 보기 →') + '</button></div>';
      }
      h += '</div>';
      return h;
    }
    /* 결투 종료 */
    var n = du.qs.length, c = du.correct, perfect = c === n, pass = c >= n - 1;
    var effs = [];
    if (perfect) { effs.push(eff('gain', '주사위 보정 +2'), eff('clue', '단서 · 결투에서 얻은 통찰'), eff('trust', '신뢰 +1')); }
    else if (pass) { effs.push(eff('', '통과 — 보너스 없음')); }
    else { effs.push(eff('loss', '등불 −1'), eff('', '우회 전개 (Fail-Forward)')); }
    h += '<div class="qcard"><div class="qmeta"><span class="chip gold">' + c + ' / ' + n + ' 정답</span>' + (perfect ? '<span class="chip teal">완벽한 결투!</span>' : (pass ? '<span class="chip">아슬아슬 통과</span>' : '<span class="chip red">우회 전개</span>')) + '</div>';
    h += '<p class="narr">' + storyHtml(perfect || pass ? g.crisis.success : g.crisis.fail) + '</p>' + effHtml(effs) +
      '<div class="btn-row"><button type="button" class="btn primary" id="b3-next">계속 →</button></div></div>';
    return h;
  }
  function answerDuel(g, picked) {
    var du = S.run.duel; if (du.answered) return;
    var q = du.qs[du.idx];
    var ok = q.t === 'MC' ? (picked === q.a) : (picked === q.a);
    du.picked = picked; du.answered = true; du.results[du.idx] = ok; if (ok) du.correct++;
    S.dex.answered = (S.dex.answered || 0) + 1; if (ok) S.dex.correct = (S.dex.correct || 0) + 1;
    if (!ok) {
      S.wrong.push({ id: q.i, bank: q.bank, gate: g.no, q: q.q, a: q.a, t: q.t, o: q.o || null, e: q.e, src: q.src, ut: q.ut, std: q.std });
      if (S.wrong.length > 60) S.wrong = S.wrong.slice(-60);
    }
    audioPlay(ok ? 'ok' : 'no');
    save();
  }
  function nextDuel(g) {
    var du = S.run.duel;
    if (!du.answered) return;
    if (du.idx + 1 < du.qs.length) { du.idx++; du.picked = null; du.answered = false; save(); renderStory(); return; }
    du.done = true;
    var n = du.qs.length, c = du.correct, perfect = c === n, pass = c >= n - 1;
    if (perfect) { S.run.duelBonus = 2; S.run.factPass = true; addClue('g' + g.no + '_duel', '결투에서 얻은 통찰'); addTrust(1); }
    else if (!pass) { S.run.factPass = false; addLantern(-1); }
    else { S.run.duelBonus = 0; S.run.factPass = false; }
    afterEffectCheck(); save(); renderStory();
  }

  /* ── B4 반전 ── */
  function b4Html(g) {
    var h = beatTag('B4 · 반전');
    h += '<div class="twist-banner">반전!</div>';
    h += '<p class="narr">' + storyHtml(g.twist) + '</p>';
    if (g.quote) h += '<div class="quote">' + storyHtml(g.quote) + '</div>';
    h += '<div class="btn-row"><button type="button" class="btn primary" id="b4-next">계속 →</button></div>';
    return h;
  }

  /* ── B5 갈림 판정 ── */
  function forkBonus(g) { return (S.run.firstMod || 0) + (S.run.duelBonus || 0) + companionBonus() + (S.run.lanternBurn ? 1 : 0) - woundPenalty(); }
  function forkSafeEffect(f) {
    /* 안전 선택의 효과: 배려·교감·약속·지혜·나눔·보호·결심·신중·다정 → 신뢰 +1, 그 외(기록·추리·증거·신호) → 단서 +1 */
    return /배려|교감|약속|지혜|나눔|보호|결심|신중|다정/.test(f.mark) ? 'trust' : 'clue';
  }
  function b5Html(g) {
    var r = S.run;
    var h = beatTag('B5 · 갈림 판정 — 목표 ' + g.b5Target);
    if (!r.fork) {
      var bonus = forkBonus(g);
      h += '<div class="qmeta"><span class="chip gold">주사위 목표 ' + g.b5Target + '</span><span class="chip">지금 보정 +' + bonus + '</span>' +
        (!r.lanternUsed ? '<button type="button" class="hud-btn" id="fork-burn" aria-pressed="' + (!!r.lanternBurn) + '" ' + (S.sheet.lantern <= 0 ? 'disabled' : '') + '>등불 태우기 (+1) — 등불 1</button>' : '<span class="badge lock">등불 태우기 사용함</span>') + '</div>';
      h += '<div class="choices">';
      g.fork.forEach(function (f, i) {
        var badges = '';
        if (f.dice) badges = '<span class="badge dice">주사위 · d6 ' + sgn(bonus) + ' ≥ ' + g.b5Target + ' (' + pSuccess(g.b5Target, bonus) + '%)</span><span class="badge risk">실패 상처 · 성공 신뢰 +1</span>';
        else badges = '<span class="badge safe">안전 · 자동</span>' + (forkSafeEffect(f) === 'trust' ? '<span class="badge">신뢰 +1</span>' : '<span class="badge">단서 +1</span>');
        h += '<button type="button" class="choice" data-fork="' + i + '"><span class="key">' + (i + 1) + '</span><span><span class="ctext">' + storyHtml(f.label) + '</span><span class="cbadges">' + badges + '</span></span></button>';
      });
      h += '</div>';
      return h;
    }
    /* 굴림 대기 or 결과 */
    var f = g.fork[r.fork.idx];
    if (r.fork.dice && !r.fork.rolled) {
      h += '<p class="narr"><strong>' + (r.fork.idx + 1) + '</strong> · ' + storyHtml(f.label) + '</p>';
      h += diceBoxHtml({ target: g.b5Target, bonus: forkBonus(g), rows: diceRows(g, 'fork'), idPrefix: 'fork' });
      return h;
    }
    var effs = [];
    if (r.fork.dice) {
      if (r.fork.success) { effs.push(eff('trust', '신뢰 +1')); if (r.fork.crit) effs.push(eff('clue', '자연 6 · 별빛 한 점 — 보너스 단서')); }
      else { effs.push(eff('loss', r.fork.fumble ? '자연 1 · 풍덩! 상처 1칸' : '실패 — 상처 1칸')); }
    } else {
      effs.push(r.fork.effKind === 'trust' ? eff('trust', '신뢰 +1') : eff('clue', '단서 · 항해 메모 (' + f.mark + ')'));
    }
    h += '<div class="dice-box">' + (r.fork.dice ? '<div class="dice-row"><div class="die" aria-hidden="true">' + dieFace(r.fork.d) + '</div><div><div class="dice-math">d6=' + r.fork.d + ' ' + sgn(r.fork.bonus) + ' = ' + r.fork.total + (r.fork.success ? ' ≥ ' + g.b5Target + ' · 성공!' : ' < ' + g.b5Target + ' · ' + (r.fork.fumble ? '풍덩!' : '실패')) + '</div>' +
      (r.fork.crit ? '<div class="dice-sub"><span class="badge crit">자연 6 · 별빛 한 점</span></div>' : '') + '</div></div>' : '') +
      '<p class="narr">' + storyHtml(r.fork.text) + '</p>' + effHtml(effs) +
      '<div class="btn-row"><button type="button" class="btn primary" id="b5-next">계속 →</button></div></div>';
    return h;
  }
  function doForkRoll(g) {
    var r = S.run;
    var bonus = forkBonus(g);
    if (r.lanternBurn && !r.lanternUsed) { addLantern(-1); r.lanternUsed = true; }
    var die = $('#fork-die'); if (die) { die.classList.add('rolling'); die.innerHTML = dieFace(1 + Math.floor(Math.random() * 6)); }
    audioPlay('dice');
    setTimeout(function () {
      var d = 1 + Math.floor(Math.random() * 6);
      var total = d + bonus, fumble = d === 1, crit = d === 6, success = !fumble && total >= g.b5Target;
      var f = g.fork[r.fork.idx];
      var effs = [];
      if (success) { addTrust(1); if (crit) { if (S.sheet.trust < 5) addTrust(1); else addClue('starlight_dot_fork_' + g.no, '별빛 한 점'); } }
      else { var w = addWound(); if (fumble) w = addWound() || w; r.forkWound = w; }
      r.fork.rolled = true; r.fork.d = d; r.fork.bonus = bonus; r.fork.total = total; r.fork.success = success; r.fork.fumble = fumble; r.fork.crit = crit;
      r.fork.text = success ? f.success : f.fail; r.fork.route = success ? 'high' : 'low';
      if (success) { r.firstMod = 0; r.duelBonus = 0; r.lanternBurn = false; }
      afterEffectCheck(); save(); audioPlay(success ? 'ok' : 'no');
      renderStory();
    }, reduceMotion() ? 30 : 560);
  }
  function chooseFork(g, idx) {
    var r = S.run, f = g.fork[idx];
    if (f.dice) { r.fork = { idx: idx, dice: true, rolled: false, success: false }; save(); renderStory(); return; }
    var kind = forkSafeEffect(f);
    if (kind === 'trust') addTrust(1); else addClue('g' + g.no + '_fork' + idx, '항해 메모 (' + f.mark + ')');
    r.fork = { idx: idx, dice: false, rolled: true, success: true, effKind: kind, text: f.label, route: f.route || 'safe' };
    r.firstMod = 0; r.duelBonus = 0; r.lanternBurn = false;
    save(); audioPlay('click'); renderStory();
  }

  /* ── B6 마음 거울 ── */
  function pickV5(g) {
    var band = S.grade <= 4 ? '3-4' : '5-6';
    var tags = g.mirror.hiddenTags.concat(g.mirror.specialTags);
    var pool = V5.q.filter(function (q) { return q.gb === band && q.tg.some(function (t) { return tags.indexOf(t) >= 0; }); });
    var fresh = pool.filter(function (q) { return S.asked.indexOf('v5:' + q.i) < 0; });
    if (fresh.length === 0) { fresh = pool; }
    shuffle(fresh);
    return fresh[0];
  }
  function b6Html(g) {
    var r = S.run;
    if (!r.mirror) { r.mirror = { q: pickV5(g), picked: null, tag: null, bias: null }; save(); }
    var m = r.mirror, q = m.q;
    var h = beatTag('B6 · 마음 거울');
    h += '<p class="narr">' + storyHtml(g.mirror.situation) + '</p>';
    h += '<div class="mirror-q">' + esc(g.mirror.question) + '</div>';
    h += '<div class="line"><span class="who">마음 거울 문항 · ' + esc(q.sub) + ' · ' + esc(q.gb) + '학년군</span><span class="v5q">' + fmtMathHtml(q.q) + '</span></div>';
    h += '<div class="v5opts">' + q.o.map(function (o, i) {
      var cls = 'v5opt' + (m.picked === i ? ' picked' : '');
      return '<button type="button" class="' + cls + '" data-v5="' + i + '" ' + (m.picked !== null ? 'disabled' : '') + '><span class="n">' + (i + 1) + '</span><span>' + fmtMathHtml(o) + '</span></button>';
    }).join('') + '</div>';
    if (m.picked !== null) {
      var reply = g.mirror.replies[m.bias] || '';
      var biasLabel = { hidden: '숨은 마음 (히든 성향)', special: '뜨거운 마음 (특별 성향)', normal: '차분한 마음 (일반 성향)' }[m.bias];
      h += '<div class="verdict ok"><div class="vh">고른 마음의 결 · ' + esc(m.tag) + ' — ' + esc(biasLabel) + '</div>' +
        '<div class="exp">' + storyHtml(q.e) + '</div>' +
        '<div class="quote">' + storyHtml(g.keeperLine.speaker + ': ' + reply) + '</div></div>';
      h += '<div class="btn-row"><button type="button" class="btn primary" id="b6-next">마음 거울 닫기 →</button></div>';
    }
    return h;
  }
  function chooseV5(g, idx) {
    var m = S.run.mirror; if (!m || m.picked !== null) return;
    m.picked = idx; m.tag = m.q.tg[idx];
    m.bias = g.mirror.hiddenTags.indexOf(m.tag) >= 0 ? 'hidden' : (g.mirror.specialTags.indexOf(m.tag) >= 0 ? 'special' : 'normal');
    S.asked.push('v5:' + m.q.i); S.dex.v5Seen = S.dex.v5Seen || []; if (S.dex.v5Seen.indexOf(m.q.i) < 0) S.dex.v5Seen.push(m.q.i);
    if (m.bias !== 'normal') addTrust(1);
    save(); audioPlay(m.bias === 'normal' ? 'click' : 'clue'); renderStory();
  }

  /* ── B7 엔딩 ── */
  function b7Html(g) { return endingHtml(g); }
  function computeEnding(g) {
    var r = S.run, bias = r.mirror ? r.mirror.bias : 'normal';
    var factPass = !!r.factPass, mem = !!r.memoryGate;
    var diceSuccess = !!(r.fork && r.fork.dice && r.fork.success);
    var diceFail = !!(r.fork && r.fork.dice && !r.fork.success);
    var tier;
    if (g.no === 10) {
      if (mem && factPass) tier = 'special';
      else if (S.sheet.companions.length >= 4 && S.branchSuccess >= 2 && bias === 'hidden') tier = 'hidden';
      else if (diceFail) tier = 'quirky';
      else tier = 'normal';
    } else {
      if (mem || (bias === 'special' && factPass)) tier = 'special';
      else if (bias === 'hidden' && !diceFail) tier = 'hidden';
      else if (diceFail) tier = 'quirky';
      else tier = 'normal';
    }
    return { tier: tier, bias: bias, factPass: factPass, mem: mem, diceSuccess: diceSuccess, diceFail: diceFail };
  }
  function finalizeEnding(g) {
    var r = S.run;
    if (r.ending) return;
    var c = computeEnding(g);
    var e = g.endings.filter(function (x) { return x.tier === c.tier; })[0] || g.endings[0];
    r.ending = { endingId: e.id, tier: e.tier, title: e.title, summary: e.summary, bookLine: e.bookLine, label: e.label, bias: c.bias, factPass: c.factPass, mem: c.mem, diceSuccess: c.diceSuccess, route: r.fork ? r.fork.route : '' };
    if (!r.rewardsApplied) {
      r.rewardsApplied = true;
      /* 보상 적용 */
      var newItem = addItem(g.souvenir.id);
      (e.grantFlags || []).forEach(addFlag);
      if (e.tier === 'special') addTrust(1);
      if (g.no <= 9 && (e.tier === 'special' || S.sheet.trust >= 3)) {
        if (S.sheet.companions.indexOf(g.no) < 0) S.sheet.companions.push(g.no);
      }
      if (g.no === 6) addLantern(1); /* 등대 불빛 */
      if (g.no === 9) { addLantern(2); addHp(2); S.sheet.wounds = []; } /* 01-09 쉼터 회복 */
      if (g.no === 10) {
        S.themeCleared = true; addFlag('arc1_key_sound_bottle');
        S.themeEnding = { tier: e.tier, title: e.title.replace(/^\[2장 연결\]\s*/, ''), summary: e.summary, bookLine: e.bookLine, endingId: e.id };
        S.titles = IT.titles.filter(function (t) { return titleEarned(t.key); }).map(function (t) { return t.key; });
        S.mainTitle = (GR.titleRules.filter(function (t) { return titleEarned(t.key); })[0] || GR.titleRules[GR.titleRules.length - 1]).key;
        S.dex.runs = (S.dex.runs || 0) + 1;
      }
      if (!S.cleared[g.no - 1]) S.cleared[g.no - 1] = true;
      S.results[g.no] = { tier: e.tier, endingId: e.id, title: e.title, route: r.fork ? r.fork.route : '', bias: c.bias, factPass: c.factPass, mem: c.mem, diceSuccess: c.diceSuccess };
      if (S.dex.endingsSeen.indexOf(e.id) < 0) S.dex.endingsSeen.push(e.id);
      S.history.push({ gate: g.no, tier: e.tier, title: e.title });
      S.gate = Math.min(10, g.no + 1);
      audioPlay('win');
    }
    save();
  }
  function titleEarned(key) {
    if (key === 'storm') return S.branchSuccess >= 4;
    if (key === 'starlight') return S.sheet.trust >= 4 && S.branchSuccess >= 2;
    if (key === 'warm') return IT.endings.filter(function (e) { return e.tier === 'quirky' && S.dex.endingsSeen.indexOf(e.id) >= 0; }).length >= 3;
    if (key === 'first') return S.themeCleared;
    return false;
  }
  var TIER_LABEL = { normal: '일반 결말', hidden: '숨은 결말', quirky: '엉뚱 결말', special: '특별 결말' };
  function tierLabel(t) { return TIER_LABEL[t] || t; }
  function endingHtml(g) {
    var r = S.run, e = r.ending;
    if (!e) { finalizeEnding(g); e = r.ending; }
    var h = beatTag('B7 · 엔딩 카드 — ' + pad2(g.no) + ' ' + g.place);
    if (g.no === 10 && S.themeEnding) {
      h += '<div class="climax-art">' + imgBox('climax_01_10.webp', 'climax-art', '01-10 클라이맥스') + '</div>';
    }
    h += '<div class="ending-card ' + esc(e.tier) + '">';
    h += '<span class="ending-tier tier-' + esc(e.tier) + '">' + tierLabel(e.tier) + (g.no === 10 ? ' · 제1장 대결말' : '') + '</span>';
    h += '<div class="ending-title">' + esc(g.no === 10 ? e.title.replace(/^\[2장 연결\]\s*/, '') : e.title) + '</div>';
    h += '<div class="ending-sum">' + storyHtml(e.summary) + '</div>';
    if (e.bookLine) h += '<div class="ending-book">항해일지 · ' + storyHtml(e.bookLine) + '</div>';
    h += '<div class="ending-rewards"><span class="reward-item"><span class="ri">' + imgBox(g.souvenir.img, 'ri', g.souvenir.name.slice(0, 2)) + '</span>기념품 · ' + esc(g.souvenir.name) + '</span>';
    if (e.tier === 'special') h += '<span class="chip violet">신뢰 +1</span>';
    if (g.no <= 9 && hasCompanion(g.no)) h += '<span class="chip teal">동료 합류 · ' + esc(g.keeper.short) + '</span>';
    if (g.no === 6) h += '<span class="chip amber">등대 불빛 · 등불 +1</span>';
    if (g.no === 9) h += '<span class="chip teal">쉼터 회복 · 체력 +2 · 등불 +2 · 상처 치료</span>';
    h += '</div>';
    h += '<div class="map-note">별빛 항해도에 길이 그어졌다 — ' + esc(g.place) + (g.no < 10 ? ' → ' + esc(gate(g.no + 1).place) : ' → 별 모양 창문') + '</div>';
    h += '</div>';

    if (g.no === 10) {
      var te = S.themeEnding || e;
      h += '<div class="ending-card ' + esc(te.tier) + '"><span class="ending-tier tier-' + esc(te.tier) + '">제1장 대결말 · ' + esc((IT.themeEndings.filter(function (x) { return x.tier === te.tier; })[0] || {}).label || '') + '</span>';
      h += '<div class="ending-title">' + esc(te.title) + '</div><div class="ending-sum">' + storyHtml(te.summary) + '</div></div>';
      if (S.mainTitle) {
        var mt = IT.titles.filter(function (t) { return t.key === S.mainTitle; })[0];
        h += '<div class="card soft"><div class="card-title">항해사 칭호 · ' + esc(mt.label) + '</div><div class="card-sub">' + esc(mt.line) + '</div></div>';
      }
      h += '<div class="card soft"><div class="card-title">다음 항로 — 12 심해 탐험 《바다 밑에서 울린 초인종》</div><div class="card-sub">되살아난 파도 소리의 가장 깊은 울림이 바닷속으로 가라앉고, 깊은 해저에서 「딩동!」 초인종이 울린다. 그리고 — 전설의 보물항 부두, 고래등 해도소의 문이 열렸다!</div>' +
        '<div class="btn-row" style="margin-top:10px"><button type="button" class="btn primary" id="end-mapshop">고래등 해도소 열기 →</button><button type="button" class="btn" id="end-record">여정 기록</button><button type="button" class="btn" id="end-map">항해도</button></div></div>';
    } else {
      var nx = g.no + 1;
      h += '<div class="btn-row"><button type="button" class="btn primary" id="end-next">다음 관문 — ' + pad2(nx) + ' ' + esc(gate(nx).place) + ' →</button><button type="button" class="btn" id="end-map">항해도로</button></div>';
      if (S.branches['b' + g.no] === undefined) {
        var br = GR.branches.filter(function (b) { return b.after === g.no; })[0];
        if (br) h += '<div class="dice-sub">떠나기 전에 지도에서 분기 거점 「' + esc(br.name) + '」을 살펴볼 수 있어요 (' + esc(br.needText) + ').</div>';
      }
    }
    return h;
  }
  function badHtml(kind) {
    var title = kind === 'lantern' ? '안개에 삼켜진 등불' : '지친 항해사';
    var txt = kind === 'lantern'
      ? '등불이 모두 꺼지자 하얀 안개가 사방을 덮쳤다. 앞이 보이지 않는다… 잠시 숨을 고르고 다시 불을 붙여야 한다.'
      : '체력이 바닥나 무릎이 꺾였다. 파도 소리마저 멀게 들린다… 잠시 숨을 고르고 다시 일어서야 한다.';
    return '<div class="ending-card bad-card"><span class="ending-tier tier-quirky">배드 엔딩</span><div class="ending-title">' + esc(title) + '</div><div class="ending-sum">' + esc(txt) + '</div>' +
      '<div class="effects"><span class="eff loss">등불 ' + S.sheet.lantern + '</span><span class="eff loss">체력 ' + S.sheet.hp + '</span><span class="eff loss">상처 ' + S.sheet.wounds.length + '칸</span></div>' +
      '<div class="btn-row"><button type="button" class="btn primary" id="bad-restart">숨을 고르고 다시 걷기 (등불 2 · 체력 2 · 상처 치료)</button></div></div>';
  }

  /* ── 비트 바인딩 ── */
  function bindBeat(el, g, ph) {
    var r = S.run;
    if (r.bad) {
      var br = $('#bad-restart', el); if (br) br.addEventListener('click', function () {
        S.sheet.lantern = 2; S.sheet.hp = 2; S.sheet.wounds = []; save(); enterGate(g.no, r.replay);
      });
      return;
    }
    if (ph === 'B7' || r.step >= g.rhythm.length) {
      var en = $('#end-next', el); if (en) en.addEventListener('click', function () { audioPlay('dice'); var nx = g.no + 1; travelFx(g.place, gate(nx).place, nx, function () { enterGate(nx); }); });
      var em = $('#end-map', el); if (em) em.addEventListener('click', function () { S.run = null; save(); show('map'); });
      var er = $('#end-record', el); if (er) er.addEventListener('click', function () { S.run = null; save(); show('record'); });
      var ems = $('#end-mapshop', el); if (ems) ems.addEventListener('click', function () { S.run = null; save(); show('mapshop'); });
      return;
    }
    if (ph === 'B1') {
      $$('[data-choice]', el).forEach(function (b) {
        b.addEventListener('click', function () {
          var k = b.dataset.choice;
          if (k === 'D' && S.sheet.clues.length === 0) return;
          if (k === 'M') {
            if (!memoryGateState(g).open) return;
            r.choiceKey = 'M'; r.memoryGate = true; addClue('g' + g.no + '_M', g.clues.M); addTrust(1);
            r.first = { resolved: true, key: 'M', text: g.memory.text, effs: [] };
            afterEffectCheck(); audioPlay('clue');
          } else {
            r.choiceKey = k; r.first = null;
          }
          r.step++; save(); renderStory();
        });
      });
      return;
    }
    if (ph === 'B2') {
      var autoBtn = $('#b2-auto', el); if (autoBtn) autoBtn.addEventListener('click', function () { resolveFirstAuto(g); renderStory(); });
      var nextBtn = $('#b2-next', el); if (nextBtn) nextBtn.addEventListener('click', function () { advance(); });
      var rollBtn = $('#first-roll', el); if (rollBtn) rollBtn.addEventListener('click', function () { doFirstRoll(g); });
      var burnBtn = $('#first-burn', el); if (burnBtn) burnBtn.addEventListener('click', function () {
        if (r.lanternUsed) return;
        r.lanternBurn = !r.lanternBurn; save(); renderStory();
      });
      return;
    }
    if (ph === 'B3') {
      var du = ensureDuel(g);
      if (!du.done) {
        $$('[data-q]', el).forEach(function (b) {
          b.addEventListener('click', function () {
            var v = b.dataset.q; answerDuel(g, (v === 'O' || v === 'X') ? v : +v); renderStory();
          });
        });
        var qn = $('#q-next', el); if (qn) qn.addEventListener('click', function () { nextDuel(g); });
        return;
      }
      var b3n = $('#b3-next', el); if (b3n) b3n.addEventListener('click', function () { advance(); });
      return;
    }
    if (ph === 'B4') {
      var b4n = $('#b4-next', el); if (b4n) b4n.addEventListener('click', function () { advance(); });
      return;
    }
    if (ph === 'B5') {
      var fb = $('#fork-burn', el); if (fb) fb.addEventListener('click', function () { if (r.lanternUsed) return; r.lanternBurn = !r.lanternBurn; save(); renderStory(); });
      $$('[data-fork]', el).forEach(function (b) { b.addEventListener('click', function () { chooseFork(g, +b.dataset.fork); }); });
      var fr = $('#fork-roll', el); if (fr) fr.addEventListener('click', function () { doForkRoll(g); });
      var b5n = $('#b5-next', el); if (b5n) b5n.addEventListener('click', function () { advance(); });
      return;
    }
    if (ph === 'B6') {
      $$('[data-v5]', el).forEach(function (b) { b.addEventListener('click', function () { chooseV5(g, +b.dataset.v5); }); });
      var b6n = $('#b6-next', el); if (b6n) b6n.addEventListener('click', function () { r.step++; save(); renderStory(); });
      return;
    }
  }
  function doFirstRoll(g) {
    var r = S.run;
    var die = $('#first-die'); if (die) { die.classList.add('rolling'); die.innerHTML = dieFace(1 + Math.floor(Math.random() * 6)); }
    audioPlay('dice');
    setTimeout(function () {
      var d = 1 + Math.floor(Math.random() * 6);
      resolveFirstDice(g, d); audioPlay(r.first.ok ? 'ok' : 'no'); renderStory();
    }, reduceMotion() ? 30 : 560);
  }

  /* HUD 모달 */
  function openCluesModal() {
    var list = S.sheet.clues.length ? S.sheet.clues.map(function (c) { return '<span class="chip gold">' + esc(c.label) + '</span>'; }).join('') : '<span class="card-sub">아직 모은 단서가 없어요.</span>';
    openModal('<div class="modal-h"><h3>단서 수첩 (' + S.sheet.clues.length + ')</h3><button class="btn small" data-close="1">닫기</button></div><div class="badge-row" style="display:flex;flex-wrap:wrap;gap:6px">' + list + '</div><p class="card-sub">기지(D) 선택은 단서 1개를 내어놓고 다음 주사위를 키워요. 희귀 단서(위험·비밀 거점)는 기억의 문을 여는 열쇠.</p>');
  }
  function openCompanionsModal() {
    var list = IT.companions.map(function (c) {
      var got = hasCompanion(c.no);
      return '<div class="dex-cell ' + (got ? 'got' : 'locked') + '"><span class="ico">' + imgBox(c.img, 'ico', c.name) + '</span><span><span class="nm">' + (got ? esc(c.name) : '???') + '</span><span class="meta" style="display:block">' + (got ? esc(c.full) + ' · ' + esc(c.line) : '신뢰 3↑ 또는 특별 결말로 합류') + '</span></span></div>';
    }).join('');
    openModal('<div class="modal-h"><h3>동료 (' + S.sheet.companions.length + ' / 9)</h3><button class="btn small" data-close="1">닫기</button></div><div class="dex-grid">' + list + '</div><p class="card-sub">동료 1명마다 주사위 보정 +1 (최대 +2). 01-10 히든 대결말은 동료 4명 이상 · 위험 거점 성공 2회 이상 · 마음 거울 숨은 성향이 조건이에요.</p>');
  }

  /* 별빛 항해도 시트 모달 */
  function openSheetMap() {
    openModal('<div class="modal-h"><h3>별빛 항해도 2.0</h3><button class="btn small" data-close="1">닫기</button></div>' + mapMarkup({ big: false }) +
      '<div class="map-legend-bar"><span class="legend-dot"><i style="background:#f2c56b"></i>지나온 길</span><span class="legend-dot"><i style="background:#bfe3ff;opacity:.5"></i>남은 길</span><span class="legend-dot"><i style="background:#ff9b7a"></i>위험(!)</span><span class="legend-dot"><i style="background:#b9a8ff"></i>비밀(?)</span><span class="legend-dot"><i style="background:#8fe0b4"></i>완료</span></div>' +
      '<div id="sheetmap-info" class="card-sub">핀을 눌러 그 관문의 기록을 보세요.</div>', function (m) {
        bindMapPins(m, function (no) {
          var res = S.results[no];
          var info = $('#sheetmap-info', m);
          info.innerHTML = '<b>' + pad2(no) + ' ' + esc(gate(no).place) + '</b> — ' + (S.cleared[no - 1] ? ('완료 · ' + tierLabel(res ? res.tier : 'normal') + ' · ' + esc(res ? res.title : '')) : (no === nextGateNo() ? '도전 가능' : '아직 닫혀 있어요'));
        });
        $$('[data-mapshop]', m).forEach(function (b) { b.addEventListener('click', function () { $('#sheetmap-info', m).innerHTML = S.themeCleared ? '<b>고래등 해도소</b> — 보물항 부두의 해도 가게가 열려 있어요.' : '<b>보물항 부두 어딘가</b> — 01-10을 지나면 문이 열려요.'; }); });
      });
  }

  /* ────────────────────────────── 여정 기록 (도감) ────────────────────────────── */
  function renderRecord() {
    var el = $('#scr-record');
    var h = '';
    var mt = IT.titles.filter(function (t) { return t.key === S.mainTitle; })[0];
    h += '<div class="card"><div class="section-h"><h3>여정 기록</h3><span class="n">관문 ' + clearedCount() + ' / 10 · 결말 ' + S.dex.endingsSeen.length + ' / 40</span></div>';
    h += '<div class="cover-stats" style="margin-top:6px"><span class="chip gold">칭호 · ' + esc(mt ? mt.label : '아직 없음') + '</span><span class="chip">기념품 ' + S.sheet.items.length + '/10</span><span class="chip">동료 ' + S.sheet.companions.length + '/9</span><span class="chip">신뢰 ' + S.sheet.trust + '/5</span><span class="chip">학습 정답 ' + (S.dex.correct || 0) + ' / ' + (S.dex.answered || 0) + '</span><span class="chip">항해 ' + (S.dex.runs || 0) + '회 완주</span></div></div>';

    h += '<div class="section-h"><h3>기념품 10</h3><span class="n">' + S.sheet.items.length + ' / 10</span></div><div class="dex-grid">';
    IT.souvenirs.forEach(function (s) {
      var got = hasItem(s.id);
      h += '<div class="dex-cell ' + (got ? 'got' : 'locked') + '"><span class="ico">' + (got ? imgBox(s.img, 'ico', s.name.slice(0, 2)) : '') + '</span><span><span class="nm">' + (got ? esc(s.name) : '???') + '</span><span class="meta" style="display:block">' + pad2(s.no) + ' ' + esc(gate(s.no).place) + '</span></span></div>';
    });
    h += '</div>';

    h += '<div class="section-h"><h3>관문 결말 도감 40</h3><span class="n">' + S.dex.endingsSeen.length + ' / 40</span></div>';
    h += '<div class="card">';
    G.gates.forEach(function (g) {
      h += '<div style="display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-bottom:1px solid var(--shell-line)">';
      h += '<div style="width:40px;height:40px;flex:0 0 40px;border-radius:12px;overflow:hidden;border:1px solid var(--shell-line)">' + imgBox(g.isle, '', g.place) + '</div>';
      h += '<div style="flex:1 1 auto;min-width:0"><div style="font-weight:800;font-size:14px">' + pad2(g.no) + ' ' + esc(g.place) + '</div><div class="dex-grid" style="grid-template-columns:repeat(2,minmax(0,1fr));margin-top:6px;gap:6px">';
      g.endings.forEach(function (e) {
        var seen = S.dex.endingsSeen.indexOf(e.id) >= 0;
        h += '<div class="dex-cell ' + (seen ? 'got' : 'locked') + '" style="min-height:0;padding:8px;background:rgba(255,255,255,.04)"><span><span class="tier-tag tier-' + e.tier + '">' + tierLabel(e.tier) + '</span><span class="nm" style="display:block;font-size:13px">' + (seen ? esc(e.title) : '???') + '</span></span></div>';
      });
      h += '</div></div></div>';
    });
    h += '</div>';

    h += '<div class="section-h"><h3>제1장 대결말 4</h3><span class="n">' + (S.themeCleared ? '열림' : '01-10에서 확정') + '</span></div><div class="dex-grid">';
    IT.themeEndings.forEach(function (e) {
      var seen = S.dex.endingsSeen.indexOf(e.id) >= 0;
      h += '<div class="dex-cell ' + (seen ? 'got' : 'locked') + '"><span><span class="tier-tag tier-' + e.tier + '">' + tierLabel(e.tier) + '</span><span class="nm" style="display:block">' + (seen ? esc(e.title) : '???') + '</span><span class="meta" style="display:block">' + (seen ? esc(e.bookLine || '') : '조건을 쌓아 열어요') + '</span></span></div>';
    });
    h += '</div>';

    h += '<div class="section-h"><h3>동료 9</h3><span class="n">' + S.sheet.companions.length + ' / 9</span></div><div class="dex-grid">';
    IT.companions.forEach(function (c) {
      var got = hasCompanion(c.no);
      h += '<div class="dex-cell ' + (got ? 'got' : 'locked') + '"><span class="ico">' + (got ? imgBox(c.img, 'ico', c.name) : '') + '</span><span><span class="nm">' + (got ? esc(c.name) : '???') + '</span><span class="meta" style="display:block">' + (got ? esc(c.full) : pad2(c.no) + ' ' + esc(c.line)) + '</span></span></div>';
    });
    h += '</div>';

    h += '<div class="section-h"><h3>항해사 칭호 4</h3><span class="n">자동 판정</span></div><div class="dex-grid">';
    IT.titles.forEach(function (t) {
      var got = (S.mainTitle === t.key) || (S.titles || []).indexOf(t.key) >= 0;
      h += '<div class="dex-cell ' + (got ? 'got' : 'locked') + '"><span><span class="nm">' + (got ? esc(t.label) : '???') + (S.mainTitle === t.key ? ' <span class="chip gold sm">대표 칭호</span>' : '') + '</span><span class="meta" style="display:block">' + esc(t.cond || '') + '</span></span></div>';
    });
    h += '</div>';

    h += '<div class="section-h"><h3>오답 노트</h3><span class="n">' + S.wrong.length + '문항</span></div>';
    if (!S.wrong.length) h += '<div class="card-sub">틀린 문항이 없어요. 결투가 끝나면 틀린 문항의 해설이 여기에 담겨요.</div>';
    else {
      h += S.wrong.slice().reverse().map(function (w) {
        var ans = w.t === 'OX' ? (w.a === 'O' ? '○ 맞아요' : '× 아니에요') : (w.o ? ('ABCD'[w.a] + '. ' + w.o[w.a]) : w.a);
        return '<div class="wrong-item" style="margin-bottom:8px"><div class="wq">' + fmtMathHtml(w.q) + '</div><div class="wa">정답 · ' + fmtMathHtml(ans) + '</div><div class="wa">' + fmtMathHtml(w.e) + '</div><div class="wa">출처 · ' + esc(w.src || '') + (w.ut ? ' · ' + esc(w.ut) : '') + '</div></div>';
      }).join('');
    }
    el.innerHTML = h;
  }

  /* ────────────────────────────── 거점 의뢰소 01 「고래등 해도소」 ────────────────────────────── */
  var msView = { mode: 'board', job: null, step: 0, choice: null, result: null, picked: false };
  function msRank() { var rank = 0; if (S.mapshop.success >= 8 && clearedCount() >= 4) rank = 2; else if (S.mapshop.success >= 3) rank = 1; return rank; }
  function msEnsureToday() {
    var tk = todayKey();
    if (S.mapshop.stampsDate !== tk) { S.mapshop.stampsDate = tk; S.mapshop.stampsUsed = 0; save(); }
  }
  function msStampsLeft() { return Math.max(0, 2 - (S.mapshop.stampsUsed || 0)); }
  function msP(job, ch) {
    var rank = msRank();
    var rankB = [0, 5, 10][rank];
    var linkB = Math.min(20, 4 * clearedCount());
    var primary = Object.keys(ch.stat)[0];
    var statB = Math.min(10, Math.floor((S.mapshop.stats[primary] || 0) / 10));
    var base = Math.min(60, 25 + rankB + linkB + statB);
    var great = Math.min(75, base + (ch.moodKey === 'clever' ? 10 : ch.moodKey === 'bold' ? 15 : 0) + (job.greatBonus || 0));
    var mishap = ch.moodKey === 'clever' ? 5 : (ch.moodKey === 'bold' ? 10 : 0);
    return { great: great, mishap: mishap, base: base };
  }
  function renderMapshop() {
    var el = $('#scr-mapshop');
    var MS = GR.mapshop;
    if (!S.themeCleared) {
      el.innerHTML = '<div class="card"><div class="card-title">거점 의뢰소 01 · 「' + esc(MS.name) + '」</div><div class="card-sub">보물항 부두 입구, 고래 등 위 등대 마을의 첫 번째 창고 옆.</div>' +
        '<div class="mapshop-hero" style="margin-top:10px"><div class="msfg"><h2>안개 너머의 불빛이 보인다…</h2><div class="sign">01-10 전설의 보물항을 지나면 부두의 해도 가게 문이 열려요. (01-10의 결말을 아끼기 위해 지금은 안개 너머로 보여요.)</div></div></div>' +
        '<p class="narr" style="margin-top:10px">시험 문제 0 · 타이머 0 · 정답/오답 0 — 해도 조각 세 장 중 한 장을 고르면 그 조각이 오늘의 항로가 됩니다.</p>' +
        '<div class="btn-row" style="margin-top:10px"><button type="button" class="btn" id="ms-go-map">모험 지도로</button></div></div>';
      var gm = $('#ms-go-map', el); if (gm) gm.addEventListener('click', function () { show('map'); });
      return;
    }
    msEnsureToday();
    var MSJ = MS.jobs;
    var h = '';
    var bgOk = !IMG_ST || !IMG_ST.have || IMG_ST.have.indexOf(MS.bg) >= 0;
    h += '<div class="mapshop-hero">' + (bgOk ? '<img class="msbg" src="img/new/' + esc(MS.bg) + '" alt="" onerror="this.style.display=\'none\'">' : '') + '<div class="msfg">';
    h += '<div class="cover-kicker"><span class="chip violet">거점 의뢰소 01</span><span class="chip">시험 0문제</span><span class="chip gold">' + esc(MS.ranks[msRank()].name) + '</span></div>';
    h += '<h2>' + esc(MS.name) + '</h2><div class="sign">“' + esc(MS.sign) + '”</div></div></div>';

    if (msView.mode === 'job') { h += msJobHtml(); el.innerHTML = h; bindMapshop(el); return; }

    /* 현황 */
    h += '<div class="card"><div class="section-h"><h3>오늘의 해도</h3><span class="n">오늘의 의뢰 도장 ' + (2 - msStampsLeft()) + ' / 2</span></div>';
    h += '<div class="cover-stats" style="margin:6px 0"><span class="chip">성공 ' + S.mapshop.success + '회</span><span class="chip">의뢰 ' + S.mapshop.tries + '회</span><span class="chip teal">연동 +' + Math.min(20, 4 * clearedCount()) + '%p (완료 관문 ' + clearedCount() + ')</span><span class="chip gold">대성공 확률 상한 75%</span></div>';
    h += '<div class="stats-bars">' + ['꼼꼼함', '재치', '용기', '정직', '배려'].map(function (k) {
      var v = S.mapshop.stats[k] || 0;
      return '<div class="statbar"><span>' + k + ' <b>' + v + '</b></span><span class="bar"><i style="width:' + Math.min(100, v * 3) + '%"></i></span></div>';
    }).join('') + '</div></div>';

    /* 게시판 */
    h += '<div class="section-h"><h3>의뢰 게시판</h3><span class="n">' + (msStampsLeft() > 0 ? '종이를 톡 떼어 가세요' : '오늘은 다 떼어 갔어요') + '</span></div>';
    h += '<div class="board">';
    MS.board.forEach(function (b) {
      var state = b.state, note = b.note, clickable = false;
      if (b.key === 'general') { state = msStampsLeft() > 0 ? 'open' : 'done'; clickable = state === 'open'; }
      if (b.key === 'special') { if (msRank() >= 1) { state = msStampsLeft() > 0 ? 'open' : 'done'; clickable = state === 'open'; note = '단골 승급 완료'; } }
      var pcls = { general: '', special: 'gold', gold: 'gold2', career: 'violet' }[b.key] || '';
      var cls = 'paper ' + pcls + (clickable ? '' : ' locked');
      h += '<button type="button" class="' + cls + '" data-job="' + (clickable ? b.job : '') + '" ' + (clickable ? '' : 'disabled') + '>' +
        '<span class="pp">' + esc(b.paper) + '</span><span class="pt">' + esc(b.title) + '</span><span class="pm">' + esc(b.key === 'general' ? '사회·해도 · 꼼꼼함·재치' : (b.key === 'special' ? '사회·해도 · 꼼꼼함·재치·용기' : note)) + '</span>' +
        '<span class="pstate">' + (clickable ? '톡 — 떼어 가기 →' : (state === 'done' ? '오늘은 마쳤어요' : (state === 'reserved' ? '예약 슬롯' : note))) + '</span></button>';
    });
    if (msStampsLeft() <= 0) h += '<div class="btn-row" style="margin-top:8px"><button type="button" class="btn small" id="ms-nextday">시연용 · 내일로 (오늘의 의뢰 도장 새로고침)</button></div>';
    h += '</div>';

    /* 작업대(공작소) · 행상인 · 소문 */
    h += '<div class="card"><div class="card-title">공작소 조각</div><div class="frag-row" style="margin-top:8px">' + MS.fragments.map(function (f) {
      var n = S.mapshop.frags[f.key] || 0;
      return '<span class="frag"><span class="ficon">' + imgBox(f.icon, 'ficon', '조각') + '</span>' + esc(f.name) + ' × ' + n + '</span>';
    }).join('') + '</div>';
    h += '<div class="card-sub" style="margin-top:6px">대성공이면 공작소 조각을 얻어요. 「' + esc(MS.magnet.name) + '」 = 해도 나침반 조각 2 + 별빛 돛 조각 1.</div>';
    if (S.mapshop.magnet) h += '<div class="chip violet" style="margin-top:8px">완성 · ' + esc(MS.magnet.name) + ' (2층 전시관에 붙일 수 있어요)</div>';
    else {
      var can = (S.mapshop.frags.frag_voyage_compass || 0) >= 1 && (S.mapshop.frags.frag_voyage_star_sail || 0) >= 1;
      h += '<div class="btn-row" style="margin-top:8px"><button type="button" class="btn small" id="ms-craft" ' + ((S.mapshop.frags.frag_voyage_compass || 0) >= 2 && (S.mapshop.frags.frag_voyage_star_sail || 0) >= 1 ? '' : 'disabled') + '>공작소에서 융합하기</button></div>';
    }
    h += '</div>';

    var ped = MS.peddlers[dayIndex() % MS.peddlers.length];
    h += '<div class="card"><div class="card-title">오늘의 떠돌이 행상인 · ' + esc(ped.name) + '</div><div class="card-sub">아바타 탭 앞마당에 불시 방문한 문지기 행상인 · 제안: ' + esc(ped.offer) + '</div><div class="bubble" style="margin-top:8px">' + esc(ped.line) + '</div></div>';

    if (S.mapshop.rumors.length) {
      h += '<div class="card"><div class="card-title">소문 쪽지 (' + S.mapshop.rumors.length + ')</div>' + S.mapshop.rumors.map(function (r) { return '<div class="bubble" style="margin-top:6px">' + esc(r.line) + '</div>'; }).join('') + '</div>';
    }
    if (S.mapshop.journals.length) {
      h += '<div class="card"><div class="card-title">해프닝 일지</div><div class="cover-stats" style="margin-top:6px">' + S.mapshop.journals.map(function (j) { return '<span class="chip">' + esc(j) + '</span>'; }).join('') + '</div></div>';
    }

    /* NPC */
    h += '<div class="card"><div class="npc-row"><span class="npc-ava">' + imgBox('npc_jinam.webp', 'npc-ava', '지남') + '</span><div style="flex:1 1 auto;min-width:0"><div class="card-title">해도지기 지남</div><div class="card-sub">보물항 토박이 해도 제작자</div><div class="bubble" style="margin-top:6px">' + esc(msRank() >= 1 ? MS.npcs[0].lines[2] : MS.npcs[0].lines[0]) + '</div></div></div>';
    h += '<div class="npc-row" style="margin-top:10px"><span class="npc-ava">' + imgBox('keeper_dalbo.webp', 'npc-ava', '달보') + '</span><div style="flex:1 1 auto;min-width:0"><div class="card-title">쉼터지기 달보</div><div class="card-sub">해도소 옆 꽃잎 찻상</div><div class="bubble" style="margin-top:6px">' + esc(MS.npcs[1].lines[0]) + '</div></div></div></div>';

    el.innerHTML = h;
    bindMapshop(el);
  }
  function msJobHtml() {
    var MS = GR.mapshop, job = MS.jobs[msView.job], ch = msView.choice;
    var h = '<div class="card job-panel">';
    h += '<div class="section-h"><h3>' + esc(job.title) + '</h3><span class="n">' + esc(job.tag) + ' · ' + esc(job.meta) + '</span></div>';
    if (msView.step === 0) {
      h += '<div class="npc-row"><span class="npc-ava">' + imgBox('npc_jinam.webp', 'npc-ava', '지남') + '</span><div class="bubble">' + esc(job.intro) + '</div></div>';
      h += '<div class="bubble">' + esc(job.situation) + '</div>';
      h += '<div class="card-sub">해도 조각 세 장 — 어느 것을 골라도 길이 돼요. 시험 문제도 정답도 없어요.</div>';
      h += '<div class="job-choices">' + job.choices.map(function (c, i) {
        var P = msP(job, c);
        return '<button type="button" class="job-choice" data-mschoice="' + i + '"><span class="pc-ico">' + ['波', '星', '帆'][i] + '</span><span style="flex:1 1 auto;min-width:0"><span class="jl">' + esc(c.piece) + ' — ' + esc(c.mood) + '</span><span class="jd">' + esc(c.label) + '</span>' +
          '<span class="cbadges" style="display:flex;flex-wrap:wrap;gap:4px;margin-top:6px"><span class="badge dice">대성공 ' + P.great + '% · 해프닝 ' + P.mishap + '%</span>' + Object.keys(c.stat).map(function (k) { return '<span class="badge">' + k + ' +' + c.stat[k] + '</span>'; }).join('') + '</span></span></button>';
      }).join('') + '</div>';
      h += '<div class="btn-row"><button type="button" class="btn" id="ms-back-board">게시판으로</button></div>';
    } else {
      var r = msView.result;
      var res = job.results[r.outcome];
      h += '<div class="bubble">' + esc(job.choices[msView.choiceIdx].line) + '</div>';
      h += '<div class="roll-result ' + (r.outcome === 'great' ? 'great' : (r.outcome === 'ok' ? 'ok' : 'mishap')) + '">';
      h += '<div class="qmeta"><span class="chip gold">' + esc(res.label) + '</span><span class="chip">' + esc(job.choices[msView.choiceIdx].piece) + ' · ' + esc(job.choices[msView.choiceIdx].mood) + '</span>' + (r.crit ? '<span class="chip teal">수석 대성공 +2</span>' : '') + '</div>';
      h += '<p class="narr">' + esc(res.text) + '</p>';
      h += '<div class="effects">' + Object.keys(job.choices[msView.choiceIdx].stat).map(function (k) { return '<span class="eff trust">' + k + ' +' + job.choices[msView.choiceIdx].stat[k] + '</span>'; }).join('');
      if (r.fragGained) h += '<span class="eff clue">공작소 조각 · ' + esc(MS.fragments.filter(function (f) { return f.key === r.fragGained; })[0].name) + ' +1</span>';
      if (r.journal) h += '<span class="eff">해프닝 일지 · ' + esc(r.journal) + '</span>';
      if (r.rumor) h += '<span class="eff clue">소문 쪽지 · ' + esc(r.rumor.label) + '</span>';
      h += '</div>';
      if (r.rumor) h += '<div class="bubble">' + esc(r.rumor.eventText) + '</div>';
      h += '</div>';
      if (msRank() >= 1) {
        h += '<div class="bubble">지남: “' + esc(job.regularLines[0]) + '”' + (job.regularChoice ? ' <span class="card-sub">— ' + esc(job.regularChoice.q) + ' ' + esc(job.regularChoice.a) + '</span>' : '') + '</div>';
      }
      h += '<div class="btn-row"><button type="button" class="btn primary" id="ms-back-board">게시판으로 돌아가기</button><button type="button" class="btn" id="ms-go-record2">여정 기록</button></div>';
    }
    h += '</div>';
    return h;
  }
  function bindMapshop(el) {
    $$('[data-job]', el).forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.dataset.job; if (!k) return;
        if (msStampsLeft() <= 0) { toast('오늘의 의뢰 도장을 다 썼어요. 내일 새 의뢰가 붙어요.'); return; }
        b.classList.add('torn'); audioPlay('click');
        setTimeout(function () { msView = { mode: 'job', job: k, step: 0, choice: null, result: null }; renderMapshop(); }, reduceMotion() ? 10 : 260);
      });
    });
    var bb = $('#ms-back-board', el); if (bb) bb.addEventListener('click', function () { msView = { mode: 'board' }; renderMapshop(); });
    var gr = $('#ms-go-record2', el); if (gr) gr.addEventListener('click', function () { show('record'); });
    $$('[data-mschoice]', el).forEach(function (b) {
      b.addEventListener('click', function () { msChoose(+b.dataset.mschoice); });
    });
    var nd = $('#ms-nextday', el); if (nd) nd.addEventListener('click', function () { S.mapshop.stampsDate = ''; S.mapshop.stampsUsed = 0; save(); renderMapshop(); toast('내일이 되었어요 — 도장 2칸이 새로 찼어요'); });
    var craft = $('#ms-craft', el); if (craft) craft.addEventListener('click', function () {
      if ((S.mapshop.frags.frag_voyage_compass || 0) >= 2 && (S.mapshop.frags.frag_voyage_star_sail || 0) >= 1) {
        S.mapshop.frags.frag_voyage_compass -= 2; S.mapshop.frags.frag_voyage_star_sail -= 1; S.mapshop.magnet = true; save(); audioPlay('win');
        toast('공작소 완성 — 보물항 해도 마그넷!'); renderMapshop();
      } else toast('조각이 조금 더 필요해요 (해도 나침반 조각 2 · 별빛 돛 조각 1)');
    });
  }
  function msChoose(idx) {
    var MS = GR.mapshop, job = MS.jobs[msView.job], ch = job.choices[idx];
    var P = msP(job, ch);
    var rnd = Math.random() * 100;
    var outcome = rnd < P.mishap ? 'mishap' : (rnd < P.mishap + P.great ? 'great' : 'ok');
    var res = job.results[outcome];
    /* 성향 */
    Object.keys(ch.stat).forEach(function (k) { S.mapshop.stats[k] = (S.mapshop.stats[k] || 0) + ch.stat[k]; });
    S.mapshop.stampsUsed = (S.mapshop.stampsUsed || 0) + 1;
    S.mapshop.tries = (S.mapshop.tries || 0) + 1;
    if (outcome !== 'mishap') S.mapshop.success = (S.mapshop.success || 0) + 1;
    var result = { outcome: outcome, fragGained: null, journal: null, rumor: null, crit: false };
    if (outcome === 'great' && res.frag) { S.mapshop.frags[res.frag] = (S.mapshop.frags[res.frag] || 0) + 1; result.fragGained = res.frag; }
    if (res.journal) { S.mapshop.journals.push(res.journal); result.journal = res.journal; }
    /* 돌발 이벤트 */
    (job.events || []).forEach(function (ev) {
      if (result.rumor) return;
      if (Math.random() < ev.p) {
        var w = MS.whispers.filter(function (w) { return w.key === ev.rumor; })[0];
        if (w) { S.mapshop.rumors.push({ key: w.key, line: w.line }); if (S.mapshop.rumors.length > 3) S.mapshop.rumors.shift(); result.rumor = { label: ev.label, eventText: ev.text, line: w.line }; }
      }
    });
    save(); audioPlay(outcome === 'great' ? 'win' : (outcome === 'ok' ? 'ok' : 'no'));
    msView = { mode: 'job', job: msView.job, step: 1, choiceIdx: idx, result: result };
    renderMapshop();
  }

  /* ────────────────────────────── 시작 ────────────────────────────── */
  function boot() {
    document.body.dataset.screen = 'cover';
    show('cover');
  }
  boot();

  /* 테스트/검증용 인터페이스 (읽기 전용 노출 최소) */
  window.ANGAE_APP = {
    state: function () { return S; },
    pSuccess: pSuccess,
    fmtMathHtml: fmtMathHtml
  };
})();

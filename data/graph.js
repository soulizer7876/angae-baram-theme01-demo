/* 「안개바람」 01 대항해시대 독립판 — 분기 그래프 · 거점 의뢰소 01 「고래등 해도소」 · 칭호/대결말 조건 · 이미지 슬롯 */
window.GRAPH = {
  /* ── 지도(별빛 항해도 2.0) — cover.webp 1672×941 px 기준 ─────────────── */
  mapSize: [1672, 941],
  gates: [
    { no: 1,  place: '산호초 만',        x: 285,    y: 768,   isle: 'isle_coral.webp' },
    { no: 2,  place: '안개 해협',        x: 284.2,  y: 649.3, isle: 'isle_fog.webp' },
    { no: 3,  place: '바닷새 절벽',      x: 428,    y: 272,   isle: 'isle_cliff.webp' },
    { no: 4,  place: '유리 바다',        x: 578,    y: 440,   isle: 'isle_mirror.webp' },
    { no: 5,  place: '해적의 만',        x: 800,    y: 690,   isle: 'isle_pirate.webp' },
    { no: 6,  place: '별빛 등대',        x: 1036.6, y: 385.8, isle: 'isle_lighthouse.webp' },
    { no: 7,  place: '빙하 해협',        x: 975,    y: 222,   isle: 'isle_glacier.webp' },
    { no: 8,  place: '황금 군도',        x: 1322,   y: 418,   isle: 'isle_golden.webp' },
    { no: 9,  place: '고요한 등대 쉼터',  x: 1178.8, y: 574,   isle: 'isle_shelter.webp' },
    { no: 10, place: '전설의 보물항',    x: 1337.6, y: 244.7, isle: 'isle_harbor.webp' }
  ],
  /* 본선 간선: [from, to] — 지나온 길은 금빛 실선으로 누적된다 */
  edges: [[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10]],

  /* ── 분기 거점 6 (위험 4 · 비밀 1 · 쉼터 1) ───────────────────────────── */
  branches: [
    { id: 'b1', after: 2, name: '유령선 101호 비밀 선창', kind: 'risk', icon: '⚠', x: 358, y: 566,
      needText: '안개 구멍 종 또는 등불 1',
      intro: '101호 문 뒤에 잠긴 비밀 선창. 안개 구멍 종을 가볍게 흔들면 배 안쪽 진동이 길을 알려 준다. (등불을 낸다면 등불 1을 태워 어둠을 밝힌다.)',
      target: 5, bonus: 1, bonusFrom: '안개 구멍 종',
      success: { text: '비밀 선창 문이 철컥 열리며 낡은 손님 명부가 나온다. 바닷새와 해적이 나란히 적혀 있다!', clue: 'two_guests', clueLabel: '101호의 두 손님', trust: 1 },
      fail: { text: '선창 사다리가 삐걱 무너지며 바닥 물웅덩이에 풍덩! 젖은 망토가 몸에 달라붙는다.', wound: 1, lantern: -1 } },
    { id: 'b2', after: 4, name: '거울 아래 물결길', kind: 'secret', icon: '❓', x: 650, y: 512,
      needText: '동료 은결과 함께',
      intro: '은결이 수면 아래를 손가락으로 짚는다. 물결이 갈라지며 거울 아래로 이어진 오솔길이 드러난다.',
      target: 5, bonus: 0, bonusFrom: '',
      success: { text: '물결길 끝에서 원래 별빛 등대가 반짝이던 불빛의 색을 확인했다. 푸른빛에 금가루가 섞여 있다!', clue: 'orig_light', clueLabel: '원래 불빛의 색', trust: 0 },
      fail: { text: '물결이 다시 닫히며 발목까지 잠긴다. 등불이 물에 젖어 불꽃이 한 줄기 줄었다.', lantern: -1 } },
    { id: 'b3', after: 6, name: '등대 렌즈 톱니층', kind: 'risk', icon: '⚠', x: 1096, y: 306,
      needText: '등불 1을 태워 입장',
      intro: '등대 렌즈 뒤 톱니층은 캄캄하다. 손에 든 등불을 기울여 톱니 사이를 살핀다.',
      target: 5, bonus: 1, bonusFrom: '등불의 온기', costLantern: 1,
      success: { text: '멈춰 선 세 박자 톱니를 찾아 제자리에 끼웠다. 렌즈가 한 번 반짝이며 등불이 환해진다!', clue: 'gear_beat', clueLabel: '세 박자 톱니', lantern: 1 },
      fail: { text: '톱니가 헛돌며 손가락을 찔렀다. 렌즈 틈에 끼어 간신히 빠져나온다.', hp: -1 } },
    { id: 'b4', after: 7, name: '얼음 아래 동굴', kind: 'risk', icon: '⚠', x: 884, y: 150,
      needText: '얼음 음표 귀마개 보유',
      intro: '얼음 음표 귀마개를 낀 채 얼음 아래 동굴로 미끄러져 들어간다. 동굴 벽면에서 멜로디가 은은하게 울린다.',
      target: 5, bonus: 0, bonusFrom: '',
      success: { text: '동굴 깊은 곳에서 얼어붙은 노래 한 소절을 꺼냈다. 몸도 따뜻해진다!', clue: 'ice_song', clueLabel: '얼음 속 노래', hp: 1 },
      fail: { text: '얼음 기둥이 쩍 갈라지며 솜털 같은 눈가루가 쏟아졌다. 사방이 하얗다.', wound: 1 } },
    { id: 'b5', after: 8, name: '열 개의 가짜 황금 병', kind: 'secret', icon: '❓', x: 1420, y: 452,
      needText: '동료 금돌과 함께',
      intro: '금돌이 모래 언덕을 가리킨다. "보물 고래의 콧노래가 잠든 진짜 병은 겉이 투박하고 김이 서린단다. 하나만 골라 보게."',
      target: 4, bonus: 0, bonusFrom: '',
      pick: [
        { key: 'shiny', label: '금빛 보석이 박힌 병', hint: '번쩍번쩍' },
        { key: 'plain', label: '김이 서린 투박한 병', hint: '묵직한 진동', bonus: 1 },
        { key: 'note',  label: '작은 음표가 새겨진 병', hint: '가볍다' }
      ],
      success: { text: '투박한 병을 열자 안에서 고래의 콧노래가 잔잔히 흘러나온다. 진짜 황금 병을 찾았다!', clue: 'golden_bottle', clueLabel: '진짜 황금 병', trust: 1 },
      fail: { text: '병이 모래로 팡 터지며 발이 모래 늪에 푹 빠졌다. 간신히 빠져나왔다.', hp: -1 } },
    { id: 'b6', after: 9, name: '꽃잎 찻상', kind: 'rest', icon: '🍵', x: 1150, y: 676,
      needText: '언제든',
      intro: '달보가 꽃잎 차를 한 잔 따라 준다. "배 띄우기 전엔 꼭 여기서 차 한 잔 마시고 가요."',
      rest: { text: '따뜻한 꽃잎 차를 마시자 몸속까지 그림이 돈다. 등불이 한 줄기 더 환해졌다.', lantern: 1, hp: 1 } }
  ],

  /* ── 거점 의뢰소 01 「고래등 해도소」 ─────────────────────────────── */
  mapshop: {
    openAfterGate: 10,
    name: '고래등 해도소',
    sub: '보물항 부두 해도 창구',
    sign: '길은 파도가 알려 주고, 우리는 그걸 종이에 옮긴다.',
    bg: 'bg_mapshop_01.webp',
    npcs: [
      { id: 'jinam', name: '지남', role: '해도지기 (신규 조연)', img: 'npc_jinam.webp', fb: '지남',
        lines: ['어서 오게. 오늘 파도가 ‘북서쪽이 좀 거칠다’고 귀띔하더군. 해도 한 장 발라 볼 텐가?',
                '지도는 뻥을 치면 안 되지. 안 가 본 길은 점선으로 그려 두는 거야 — 점선은 ‘나중에 가 볼 길’이라는 뜻이거든.',
                '허허, 눈은 나빠도 손은 안 늙었어. 자, 여기 해도 조각 세 장 중에 하나만 골라 보게.'] },
      { id: 'dalbo', name: '달보', role: '쉼터지기 (꽃잎 찻상)', img: 'isle_shelter.webp', useKeeper: 'keeper_dalbo.webp', fb: '달보',
        lines: ['배 띄우기 전엔 꼭 여기서 차 한 잔 마시고 가요. 차가 식을 동안 해도가 길을 익혀 준대요.',
                '어제 밤에는 별똥별이 열 개 넘게 떨어졌어요. 해도지기님이 그걸 보고 또 지도를 고치셨겠죠?',
                '고래님 등 위의 등대 불빛이 세 번 깜빡이면, 새 바람이 분다는 신호랍니다.'] }
    ],
    board: [
      { key: 'general', paper: '일반 종이', title: '안개 해협 첫 뱃길', job: 'voyage_sea_route', state: 'open', note: '상시' },
      { key: 'special', paper: '금테 두른 종이', title: '별 모양 창문 너머 해도', job: 'voyage_star_window', state: 'lock', note: '단골 승급 후' },
      { key: 'gold', paper: '황금 종이', title: '1인 1역 황금 의뢰', job: null, state: 'lock', note: '교사가 1인 1역을 체크하면 하루 1장' },
      { key: 'career', paper: '보라 종이', title: '진로 체험 의뢰 (해양·항해사)', job: null, state: 'reserved', note: 'v0.2.1 예약 슬롯' }
    ],
    jobs: {
      voyage_sea_route: {
        key: 'voyage_sea_route', title: '안개 해협 첫 뱃길', tag: '일반 의뢰', paper: 'general',
        meta: '사회·해도 · 꼼꼼함·재치',
        intro: '어서 오게! 소리가 돌아온 뒤로 보물항에 배가 다시 들어오기 시작했어. 그런데 첫 손님이 난처한 표정이지 뭔가 — 안개 해협으로 가는 뱃길을 아무도 못 그린다더군. 해도 조각 세 장 중에 한 장 골라 줄 텐가?',
        situation: '손님은 안개 해협의 낡은 배 여관으로 안개 구멍 종 부품을 실어 가는 우편선 선장. 해협은 아직 안개가 짙다. 해도 조각이 세 장뿐이라, 어느 쪽 길을 고르면 좋을지 아직 분명하지 않다.',
        choices: [
          { key: 'A', piece: '오래된 파도 표시 조각', mood: '든든', moodKey: 'steady', label: '파도 표시 조각으로 잔잔한 물결을 따라 그릴게요 — 세 박자 파도 리듬대로!', stat: { 꼼꼼함: 2, 재치: 1 }, line: '지남: “호오, 파도 박자까지 옮겨 적다니, 이건 뱃사람의 지도구먼.”' },
          { key: 'B', piece: '별표시 조각', mood: '기발', moodKey: 'clever', label: '별표시 조각으로 별자리 길잡이를 넣을게요 — 갈매기들이 가는 쪽으로 점선을!', stat: { 재치: 2, 꼼꼼함: 1 }, line: '갈매기 한 마리가 해도 위를 빙글 돌다 별표 위에 앉는다.' },
          { key: 'C', piece: '해적 표시 조각', mood: '모험', moodKey: 'bold', label: '해적 표시 조각으로 안개 속을 뚫는 모험 항로를 낼게요 — 종소리만 따라가면 돼요!', stat: { 용기: 2, 재치: 1 }, line: '지남: “거긴 내가 아직 점선도 못 그린 길인데…! 자, 조심조심.”' }
        ],
        results: {
          great: { label: '대성공', text: '해도가 파닥 펼쳐지자 안개 해협 위로 은빛 항로가 반짝 떠올랐다. 선장이 신이 나서 ‘이거면 종 부품도 무사히 가겠어요!’ 갓 잡은 생선 한 마리를 신선한 해도 종이로 말아 주셨다.', frag: 'frag_voyage_compass' },
          ok: { label: '성공', text: '해도의 접힌 모서리를 맞추니 물길이 가지런히 이어졌다. 지남: ‘이 정도면 안개 속에서도 안 헤매겠구먼.’', frag: null },
          mishap: { label: '해프닝', text: '해도를 거꾸로 펼쳐 보이는 바람에 선장이 배를 보물항 쪽으로 돌렸다가 다시 돌아왔다. 지남: ‘내 눈 탓인가, 손 탓인가… 아무튼 돌아왔으니 됐지!’ 항구가 웃음바다.', frag: null, journal: '거꾸로 편 해도' }
        },
        events: [
          { p: 0.08, label: '수상한 손님', text: '망토 쓴 손님이 해도 조각을 유심히 보며 수군댄다. “행상인 수레에… 아직 못 그린 바다 지도가 실려 있다던데?”', rumor: 'rumor_voyage_whale' },
          { p: 0.03, label: '낡은 쪽지', text: '해도 상자 밑에서 젖은 쪽지가 나온다 — “안개 해협, 종소리 세 번”', rumor: 'rumor_voyage_cart' }
        ],
        regularLines: ['오늘은 해도가 술술 그려지는 날이군. 자네가 오니까 그렇지.', '달보가 끓인 꽃잎 차, 한 모금 마시고 갈 텐가?'],
        regularChoice: { q: '지남 씨, 이 점선 길 끝은 어디예요?', a: '에헴… 안개 너머일지도 모르지. 행상인이 그 너머를 안다더군.' },
        greatBonus: 0
      },
      voyage_star_window: {
        key: 'voyage_star_window', title: '별 모양 창문 너머 해도', tag: '특별 의뢰', paper: 'special',
        meta: '사회·해도 · 꼼꼼함·재치·용기',
        intro: '자네, 01-09에서 읽은 그 편지 기억하나? ‘북쪽 별 모양 창가에서’라고 적혀 있던 편지 말일세. 그 창문으로 가는 길을 그려 달라는 부탁이 방금 들어왔어. 아홉 문지기의 기억을 이어 붙이면 그 길이 보인다더군.',
        situation: '해도 위에 아홉 개의 문지기 기념품 자리가 비어 있다 — 산호 우표, 안개 구멍 종, 깃털 우편 가방, 유리 물결 거울, 해적의 웃음 금니, 세 박자 별빛등, 얼음 음표 귀마개, 고래 등 금메달, 꽃잎 찻잔. 이 중 한 자리를 골라 길을 이어야 한다. (아직 못 만난 문지기의 자리는 점선으로 남는다.)',
        choices: [
          { key: 'A', piece: '세 박자 별빛등 자리', mood: '든든', moodKey: 'steady', label: '세 박자 별빛등 자리를 채울게요 — 세 박자 박자에 맞춰 항로를 그리면 돼요.', stat: { 꼼꼼함: 2, 정직: 1 }, line: '지남: “맞아! 01-06 별빛 등대지기 새나의 세 박자. 그 박자 위에 길을 얹으면 별 모양 창문이 반짝할 걸세.”' },
          { key: 'B', piece: '꽃잎 찻잔 자리', mood: '든든', moodKey: 'steady', label: '꽃잎 찻잔 자리를 채울게요 — 달보가 알려 준 ‘작은 파도 한 줄’을 길로 삼아요.', stat: { 배려: 2, 꼼꼼함: 1 }, line: '달보가 찻잔을 살짝 들어 보이며 웃는다: “그 추신, 제가 기억하고 있죠. 작고 다정한 파도 한 줄이면 충분하다고요.”' },
          { key: 'C', piece: '해적의 웃음 금니 자리', mood: '모험', moodKey: 'bold', label: '해적의 웃음 금니 자리를 채울게요 — 제일 시끄럽고 넓은 길로 가 볼게요!', stat: { 용기: 2, 재치: 1 }, line: '지남: “하하, 외눈별의 웃음소리라니! 그 호탕함이 해도 위에 얹히면 파도가 놀랄 걸세.”' }
        ],
        results: {
          great: { label: '대성공', text: '아홉 자리가 한 줄로 이어지며 해도가 별 모양으로 빛났다. 지남이 새 필통에서 ‘별창문 해도’ 도장을 찍어 주었다: ‘이건 지도가 아니라 항해 일기구먼. 앞으로 네가 이 길을 이끌게.’', frag: 'frag_voyage_star_sail' },
          ok: { label: '성공', text: '해도의 점선이 별 모양으로 곱게 이어졌다. 달보가 꽃잎 차를 한 잔 더 따라 주며 ‘길을 아는 사람은 마음도 넓어져요’ 하고 웃었다.', frag: null },
          mishap: { label: '해프닝', text: '별 모양 창문 자리에 해도를 대 보다가, 바람에 해도가 접혀 종이배가 돼 퐁당 떠 버렸다. 지남이 웃으며 ‘그래도 배는 만들어졌네!’ 하고 건져 올렸다.', frag: null, journal: '해도 종이배' }
        },
        events: [
          { p: 0.08, label: '수상한 손님', text: '행상인의 수레바퀴 자국이 보물항 부두에서 끊겼다 — 수레에 별 모양 돛이 실려 있다.', rumor: 'rumor_voyage_whale' }
        ],
        regularLines: ['자네가 그린 해도는 내일 아침 배에 실려 나갈 걸세. 부디 파도가 다정하길.'],
        regularChoice: null,
        greatBonus: 5, greatCap: 75
      }
    },
    whispers: [
      { key: 'rumor_voyage_whale', line: '“보물 고래 등 위에 행상인의 수레가 올라갔다는 소문이야. 수레에 별 모양 돛이 실려 있대.”' },
      { key: 'rumor_voyage_cart',  line: '“행상인 수레바퀴에 물풀이 묻어 있었어 — 오늘 안개 해협 쪽에서 왔다더라.”' }
    ],
    fragments: [
      { key: 'frag_voyage_compass', name: '해도 나침반 조각', icon: 'chart_piece_a.webp', fb: '조각' },
      { key: 'frag_voyage_star_sail', name: '별빛 돛 조각', icon: 'chart_piece_b.webp', fb: '조각' }
    ],
    magnet: { key: 'magnet_voyage_sea_chart', name: '보물항 해도 마그넷', need: { frag_voyage_compass: 2, frag_voyage_star_sail: 1 } },
    ranks: [
      { key: 'apprentice', name: '고래등 해도소 견습', needSuccess: 0, needGates: 0 },
      { key: 'regular', name: '고래등 해도소 단골', needSuccess: 3, needGates: 0 },
      { key: 'master', name: '바람길 수석 해도지기', needSuccess: 8, needGates: 4 }
    ],
    peddlers: [
      { no: 1, name: '루아', line: '“산호 우표 아직 갖고 있네? 나랑 반짝이는 조개랑 바꿀래?”', offer: '물물교환' },
      { no: 2, name: '무루', line: '“안개 속에서 건진 종 한 짝… 오늘은 비싸게 사 줄게.”', offer: '더 좋은 가격 매입' },
      { no: 3, name: '끼룩', line: '“내 깃털 우편 가방, 오늘만 특별 가격이야!”', offer: '희귀 소품 판매' },
      { no: 4, name: '은결', line: '“물결 거울에 비친 길을 나눠 줄게.”', offer: '물물교환' },
      { no: 5, name: '외눈별', line: '“하! 이 금니만 한 물건인데… 내 해적 보물과 바꾸지 않겠나?”', offer: '물물교환 · 희귀 소품' },
      { no: 6, name: '새나', line: '“세 박자 별빛등, 별가루가 제법 남았어.”', offer: '희귀 소품 판매' },
      { no: 7, name: '포포', line: '“얼음 음표 귀마개 있지? 내 눈사람 조각이랑 바꿔!”', offer: '물물교환' },
      { no: 8, name: '금돌', line: '“허허, 오늘은 내가 좋은 값을 쳐 주지.”', offer: '더 좋은 가격 매입' },
      { no: 9, name: '달보', line: '“꽃잎 차 한 잔, 오늘은 제가 대접할게요.”', offer: '희귀 소품 판매' },
      { no: 10, name: '온', line: '“고래 등 위의 바람이 오늘은 다정하구나.”', offer: '희귀 소품 판매' }
    ]
  },

  /* ── 항해사 칭호 4 (자동 판정) ───────────────────────────────────────── */
  titleRules: [
    { key: 'storm',     label: '폭풍 항해사',     check: { branchSuccess: 4 }, line: '폭풍 앞에서도 물러서지 않고 비밀 길을 찾아낸 항해사.' },
    { key: 'starlight', label: '별빛 항해사',     check: { trust: 4, branchSuccess: 2 }, line: '별빛처럼 길을 밝히며 바다의 목소리를 되찾은 항해사.' },
    { key: 'warm',      label: '따뜻한 항해사',   check: { quirkyEndings: 3 }, line: '웃음과 해프닝으로 온 바다를 따뜻하게 만든 항해사.' },
    { key: 'first',     label: '첫 항해의 증인',   check: {}, line: '소리 잃은 바다를 건너 별 모양 창문까지 닿은 첫 항해의 증인.' }
  ],

  /* ── 규칙 상수 ───────────────────────────────────────────────────────── */
  rules: {
    start: { lantern: 4, hp: 4, trust: 0, lanternMax: 6, hpMax: 6, wounds: 2, companionBonusMax: 2 },
    b5Targets: { 1: 3, 2: 4, 3: 4, 4: 5, 5: 4, 6: 5, 7: 4, 8: 5, 9: 3, 10: 6 },
    duelCount: { 5: 3, 10: 3 },
    bossGates: [5, 10],
    saveKey: 'angae_voyage_theme01_v1',
    mapshopKey: 'angae_voyage_mapshop01_v1'
  },

  /* ── 이미지 슬롯(통합 단계에서 검증할 14장) ───────────────────────────── */
  imageSlots: {
    new: [
      { file: 'keeper_kkiruk.webp', kind: 'alpha', spec: '1:1 · 1000×1000 · 투명', use: '01-03 문지기 끼룩 초상' },
      { file: 'isle_cliff.webp', kind: 'alpha', spec: '1:1 · 400×400 · 투명', use: '바닷새 절벽 섬 문양' },
      { file: 'item_01_coral_stamp.webp', kind: 'alpha', spec: '1:1 · 400×400 · 투명', use: '기념품 ① 분홍 산호 우표' },
      { file: 'item_02_mist_bell.webp', kind: 'alpha', spec: '1:1 · 400×400 · 투명', use: '기념품 ② 안개 구멍 종' },
      { file: 'item_03_feather_mailbag.webp', kind: 'alpha', spec: '1:1 · 400×400 · 투명', use: '기념품 ③ 깃털 우편 가방' },
      { file: 'item_04_glass_wave_mirror.webp', kind: 'alpha', spec: '1:1 · 400×400 · 투명', use: '기념품 ④ 유리 물결 거울' },
      { file: 'item_05_pirate_gold_tooth.webp', kind: 'alpha', spec: '1:1 · 400×400 · 투명', use: '기념품 ⑤ 해적의 웃음 금니' },
      { file: 'item_06_three_beat_lamp.webp', kind: 'alpha', spec: '1:1 · 400×400 · 투명', use: '기념품 ⑥ 세 박자 별빛등' },
      { file: 'item_07_ice_note_earmuffs.webp', kind: 'alpha', spec: '1:1 · 400×400 · 투명', use: '기념품 ⑦ 얼음 음표 귀마개' },
      { file: 'item_08_whale_back_medal.webp', kind: 'alpha', spec: '1:1 · 400×400 · 투명', use: '기념품 ⑧ 고래 등 금메달' },
      { file: 'item_09_petal_teacup.webp', kind: 'alpha', spec: '1:1 · 400×400 · 투명', use: '기념품 ⑨ 꽃잎 찻잔' },
      { file: 'item_10_mail_cloak.webp', kind: 'alpha', spec: '1:1 · 400×400 · 투명', use: '기념품 ⑩ 별빛 우편선 망토' },
      { file: 'climax_01_10.webp', kind: 'opaque', spec: '16:9 · 1536×864 · 불투명', use: '01-10 클라이맥스 일러스트' },
      { file: 'bg_mapshop_01.webp', kind: 'opaque', spec: '16:9 · 1536×864 · 불투명', use: '고래등 해도소 배경' }
    ],
    optional: [
      { file: 'npc_jinam.webp', kind: 'alpha', spec: '1:1 · 1000×1000 · 투명', use: '해도지기 지남 초상' },
      { file: 'chart_piece_a.webp', kind: 'alpha', spec: '1:1 · 400×400 · 투명', use: '해도 조각 A 오래된 파도 표시' },
      { file: 'chart_piece_b.webp', kind: 'alpha', spec: '1:1 · 400×400 · 투명', use: '해도 조각 B 별표시' },
      { file: 'chart_piece_c.webp', kind: 'alpha', spec: '1:1 · 400×400 · 투명', use: '해도 조각 C 해적 표시' }
    ],
    reuse: ['cover.webp','keeper_lua.webp','keeper_muru.webp','keeper_eungyeol.webp','keeper_opyeol.webp','keeper_saena.webp','keeper_popo.webp','keeper_geumdol.webp','keeper_dalbo.webp','keeper_on.webp','isle_coral.webp','isle_fog.webp','isle_mirror.webp','isle_pirate.webp','isle_lighthouse.webp','isle_glacier.webp','isle_golden.webp','isle_shelter.webp','isle_harbor.webp']
  }
};

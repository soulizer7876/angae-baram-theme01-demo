/* 안개바람 테마 목차 — 성좌 N개 자동 대응 (slot = 표시 순서, no = 테마 번호)
   · 테마 추가 = themes/themeNN.js + themes/NN/img/ + 이 목록에 한 줄
   · 성좌 추가 = THEME_CONSTELLATIONS에 한 줄 + THEME_INDEX에 그 성좌의 테마 줄들 (로비 탭·성좌 미니맵 자동 생성)
   · enabled:false / state:'coming-soon' 슬롯은 표지에서 '준비 중' 실루엣으로만 보이고, 파일을 요청하지 않는다.
   · saveKey: 그 테마의 localStorage 진행 키 (테마팩 meta.saveKey와 같은 값) · motif: 로비 성좌 미니맵 중심 문양
   · 성좌 1 〈나침반의 별〉 01~05 · 성좌 2 〈씨앗의 별〉 06~10 · 성좌 3 〈모래시계의 별〉 11~15 · 성좌 4 〈열쇠의 별〉 16~20 · 성좌 5 〈톱니의 별〉 21~25 (미래와 기계의 궤도 · 13·20·07·02·32)
   · 01~25 · 5개 성좌 전량 열림 (25/25) — 제1~5성좌 25테마 모두 open */
window.THEME_CONSTELLATIONS = [
  { id: 'constellation_01_compass', order: 1, name: '제1성좌 〈나침반의 별〉', star: '✦', motif: 'compass', state: 'open' },
  { id: 'constellation_02_seed',    order: 2, name: '제2성좌 〈씨앗의 별〉',   star: '✦', motif: 'seed',    state: 'open' },
  { id: 'constellation_03_hourglass', order: 3, name: '제3성좌 〈모래시계의 별〉', star: '✦', motif: 'hourglass', state: 'open', bg: 'img/constellations/bg_constellation_03_hourglass.webp' },
  { id: 'constellation_04_key', order: 4, name: '제4성좌 〈열쇠의 별〉', star: '✦', motif: 'key', state: 'open', bg: 'img/constellations/bg_constellation_04_key.webp' },
  { id: 'constellation_05_gear', order: 5, name: '제5성좌 〈톱니의 별〉', star: '✦', motif: 'gear', state: 'open', bg: 'img/constellations/bg_constellation_05_gear.webp' }
];

window.THEME_INDEX = [
  { slot: '01', no: '01', origThemeNo: '01', key: 'voyage_2026',     label: '대항해시대', chapterTitle: '별빛 우편선과 소리를 삼킨 유리병', constellation: 'constellation_01_compass', order: 1, displayOrder: '01', file: 'themes/theme01.js', base: 'themes/01/img/', enabled: true,  state: 'open',        saveKey: 'angae_voyage_theme01_v1' },
  { slot: '02', no: '12', origThemeNo: '12', key: 'deep_sea',        label: '심해 탐험',  chapterTitle: '바다 밑에서 울린 초인종',      constellation: 'constellation_01_compass', order: 2, displayOrder: '02', file: 'themes/theme02.js', base: 'themes/02/img/', enabled: true,  state: 'open',        saveKey: 'angae_theme02_v1' },
  { slot: '03', no: '31', origThemeNo: '31', key: 'mermaid_kingdom', label: '인어 왕국',  chapterTitle: '노래를 삼킨 진주와 마지막 음', constellation: 'constellation_01_compass', order: 3, displayOrder: '03', file: 'themes/theme03.js', base: 'themes/03/img/', enabled: true,  state: 'open',        saveKey: 'angae_theme03_v1' },
  { slot: '04', no: '18', origThemeNo: '18', key: 'sky_kingdom',     label: '하늘 왕국',  chapterTitle: '비행선 13번의 빈자리',        constellation: 'constellation_01_compass', order: 4, displayOrder: '04', file: 'themes/theme04.js', base: 'themes/04/img/', enabled: true,  state: 'open',        saveKey: 'angae_theme04_v1' },
  { slot: '05', no: '38', origThemeNo: '38', key: 'wind_kingdom',    label: '바람의 왕국', chapterTitle: '바람이 빌려 간 목소리',      constellation: 'constellation_01_compass', order: 5, displayOrder: '05', file: 'themes/theme05.js', base: 'themes/05/img/', enabled: true,  state: 'open',        saveKey: 'angae_theme05_v1' },

  { slot: '06', no: '05', origThemeNo: '05', key: 'dino_era',          label: '공룡시대', chapterTitle: '발 달린 알의 대이동',       constellation: 'constellation_02_seed', order: 1, displayOrder: '06', file: 'themes/theme06.js', base: 'themes/06/img/', enabled: true,  state: 'open',        saveKey: 'angae_theme06_v1' },
  { slot: '07', no: '16', origThemeNo: '16', key: 'jungle_expedition', label: '정글 탐험', chapterTitle: '강을 거슬러 달리는 폭포', constellation: 'constellation_02_seed', order: 2, displayOrder: '07', file: 'themes/theme07.js', base: 'themes/07/img/', enabled: true,  state: 'open',        saveKey: 'angae_theme07_v1' },
  { slot: '08', no: '14', origThemeNo: '14', key: 'desert_expedition', label: '사막 탐험', chapterTitle: '그늘을 파는 밤시장',       constellation: 'constellation_02_seed', order: 3, displayOrder: '08', file: 'themes/theme08.js', base: 'themes/08/img/', enabled: true,  state: 'open', saveKey: 'angae_theme08_v1' },
  { slot: '09', no: '15', origThemeNo: '15', key: 'polar_expedition',  label: '극지 탐험', chapterTitle: '눈밭에 찍힌 별 발자국',     constellation: 'constellation_02_seed', order: 4, displayOrder: '09', file: 'themes/theme09.js', base: 'themes/09/img/', enabled: true,  state: 'open',        saveKey: 'angae_theme09_v1' },
  { slot: '10', no: '17', origThemeNo: '17', key: 'volcano_expedition', label: '화산 탐험', chapterTitle: '산 아래에서 울린 앙코르!', constellation: 'constellation_02_seed', order: 5, displayOrder: '10', file: 'themes/theme10.js', base: 'themes/10/img/', enabled: true,  state: 'open', saveKey: 'angae_theme10_v1' },

  { slot: '11', no: '06', origThemeNo: '06', key: 'ancient_ruins',     label: '고대유적',     chapterTitle: '하늘로 내리는 비',        constellation: 'constellation_03_hourglass', order: 1, displayOrder: '11', file: 'themes/theme11.js', base: 'themes/11/img/', enabled: true,  state: 'open',        saveKey: 'angae_theme11_v1' },
  { slot: '12', no: '21', origThemeNo: '21', key: 'ancient_egypt',     label: '고대 이집트',  chapterTitle: '태양 고양이의 긴 그림자', constellation: 'constellation_03_hourglass', order: 2, displayOrder: '12', file: 'themes/theme12.js', base: 'themes/12/img/', enabled: true,  state: 'open', saveKey: 'angae_theme12_v1' },
  { slot: '13', no: '08', origThemeNo: '08', key: 'medieval_knights',  label: '중세 기사',    chapterTitle: '결투장에 핀 데이지',      constellation: 'constellation_03_hourglass', order: 3, displayOrder: '13', file: 'themes/theme13.js', base: 'themes/13/img/', enabled: true,  state: 'open',        saveKey: 'angae_theme13_v1' },
  { slot: '14', no: '09', origThemeNo: '09', key: 'joseon_era',        label: '조선시대',     chapterTitle: '그림 밖으로 나온 까치',    constellation: 'constellation_03_hourglass', order: 4, displayOrder: '14', file: 'themes/theme14.js', base: 'themes/14/img/', enabled: true,  state: 'open',        saveKey: 'angae_theme14_v1' },
  { slot: '15', no: '22', origThemeNo: '22', key: 'time_travel',       label: '시간 여행',    chapterTitle: '도망친 1분과 안개바람의 밤', constellation: 'constellation_03_hourglass', order: 5, displayOrder: '15', file: 'themes/theme15.js', base: 'themes/15/img/', enabled: true, state: 'open', saveKey: 'angae_theme15_v1' },

  { slot: '16', no: '04', origThemeNo: '04', key: 'detective_club',    label: '탐정단',    chapterTitle: '그림자를 훔친 사진사',   constellation: 'constellation_04_key', order: 1, displayOrder: '16', file: 'themes/theme16.js', base: 'themes/16/img/', enabled: true, state: 'open', saveKey: 'angae_theme16_v1' },
  { slot: '17', no: '03', origThemeNo: '03', key: 'magic_school',      label: '마법학교',  chapterTitle: '수요일이 도망쳤다',     constellation: 'constellation_04_key', order: 2, displayOrder: '17', file: 'themes/theme17.js', base: 'themes/17/img/', enabled: true, state: 'open', saveKey: 'angae_theme17_v1' },
  { slot: '18', no: '10', origThemeNo: '10', key: 'halloween_event',   label: '핼러윈',    chapterTitle: '열세 번째 종소리',     constellation: 'constellation_04_key', order: 3, displayOrder: '18', file: 'themes/theme18.js', base: 'themes/18/img/', enabled: true, state: 'open', saveKey: 'angae_theme18_v1' },
  { slot: '19', no: '11', origThemeNo: '11', key: 'santa_event',       label: '크리스마스', chapterTitle: '선물 상자에 갇힌 내일', constellation: 'constellation_04_key', order: 4, displayOrder: '19', file: 'themes/theme19.js', base: 'themes/19/img/', enabled: true, state: 'open', saveKey: 'angae_theme19_v1' },
  { slot: '20', no: '19', origThemeNo: '19', key: 'fairy_tale_kingdom', label: '동화 왕국', chapterTitle: '악당이 달아난 책',     constellation: 'constellation_04_key', order: 5, displayOrder: '20', file: 'themes/theme20.js', base: 'themes/20/img/', enabled: true, state: 'open', saveKey: 'angae_theme20_v1' },

  { slot: '21', no: '13', origThemeNo: '13', key: 'steampunk',         label: '스팀펑크',   chapterTitle: '시간표에 없는 0번 열차',     constellation: 'constellation_05_gear', order: 1, displayOrder: '21', file: 'themes/theme21.js', base: 'themes/21/img/', enabled: true, state: 'open', saveKey: 'angae_theme21_v1' },
  { slot: '22', no: '20', origThemeNo: '20', key: 'robot_city',       label: '로봇 도시',  chapterTitle: '로봇들의 첫 쉬는 시간',     constellation: 'constellation_05_gear', order: 2, displayOrder: '22', file: 'themes/theme22.js', base: 'themes/22/img/', enabled: true, state: 'open', saveKey: 'angae_theme22_v1' },
  { slot: '23', no: '07', origThemeNo: '07', key: 'cyber_future',     label: '사이버 미래', chapterTitle: '도시에서 사라진 0번 버스', constellation: 'constellation_05_gear', order: 3, displayOrder: '23', file: 'themes/theme23.js', base: 'themes/23/img/', enabled: true, state: 'open', saveKey: 'angae_theme23_v1' },
  { slot: '24', no: '02', origThemeNo: '02', key: 'space_2027',       label: '우주 탐험',  chapterTitle: '두 번째 달이 부화한다',     constellation: 'constellation_05_gear', order: 4, displayOrder: '24', file: 'themes/theme24.js', base: 'themes/24/img/', enabled: true, state: 'open', saveKey: 'angae_theme24_v1' },
  { slot: '25', no: '32', origThemeNo: '32', key: 'celestial_kingdom', label: '천공 왕국', chapterTitle: '거꾸로 내리는 비와 그 방의 창문', constellation: 'constellation_05_gear', order: 5, displayOrder: '25', file: 'themes/theme25.js', base: 'themes/25/img/', enabled: true, state: 'open', saveKey: 'angae_theme25_v1' }
];

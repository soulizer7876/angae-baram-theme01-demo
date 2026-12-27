/* 안개바람 테마 목차 — 성좌 N개 자동 대응 (slot = 표시 순서, no = 테마 번호)
   · 테마 추가 = themes/themeNN.js + themes/NN/img/ + 이 목록에 한 줄
   · 성좌 추가 = THEME_CONSTELLATIONS에 한 줄 + THEME_INDEX에 그 성좌의 테마 줄들 (로비 탭·성좌 미니맵 자동 생성)
   · enabled:false / state:'coming-soon' 슬롯은 표지에서 '준비 중' 실루엣으로만 보이고, 파일을 요청하지 않는다.
   · saveKey: 그 테마의 localStorage 진행 키 (테마팩 meta.saveKey와 같은 값) · motif: 로비 성좌 미니맵 중심 문양
   · 성좌 1 〈나침반의 별〉 01~05 (열림) · 성좌 2 〈씨앗의 별〉 06~10 (열림 5/5) */
window.THEME_CONSTELLATIONS = [
  { id: 'constellation_01_compass', order: 1, name: '제1성좌 〈나침반의 별〉', star: '✦', motif: 'compass', state: 'open' },
  { id: 'constellation_02_seed',    order: 2, name: '제2성좌 〈씨앗의 별〉',   star: '✦', motif: 'seed',    state: 'open' }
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
  { slot: '10', no: '17', origThemeNo: '17', key: 'volcano_expedition', label: '화산 탐험', chapterTitle: '산 아래에서 울린 앙코르!', constellation: 'constellation_02_seed', order: 5, displayOrder: '10', file: 'themes/theme10.js', base: 'themes/10/img/', enabled: true,  state: 'open', saveKey: 'angae_theme10_v1' }
];

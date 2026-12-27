/* 안개바람 테마 목차 — 성좌 1 〈나침반의 별〉 5슬롯 (slot = 표시 순서, no = 테마 번호)
   · 테마 추가 = themes/themeNN.js + themes/NN/img/ + 이 목록에 한 줄
   · enabled:false 슬롯은 표지에서 '준비 중' 실루엣으로만 보이고, 파일을 요청하지 않는다. */
window.THEME_CONSTELLATIONS = [
  { id: 'constellation_01_compass', order: 1, name: '제1성좌 〈나침반의 별〉', star: '✦', state: 'open' }
];

window.THEME_INDEX = [
  { slot: '01', no: '01', key: 'voyage_2026',     label: '대항해시대', chapterTitle: '별빛 우편선과 소리를 삼킨 유리병', constellation: 'constellation_01_compass', order: 1, file: 'themes/theme01.js', base: 'themes/01/img/', enabled: true,  state: 'open' },
  { slot: '02', no: '12', key: 'deep_sea',        label: '심해 탐험',  chapterTitle: '바다 밑에서 울린 초인종',      constellation: 'constellation_01_compass', order: 2, file: 'themes/theme02.js', base: 'themes/02/img/', enabled: true,  state: 'open' },
  { slot: '03', no: '31', key: 'mermaid_kingdom', label: '인어 왕국',  chapterTitle: '노래를 삼킨 진주와 마지막 음', constellation: 'constellation_01_compass', order: 3, file: 'themes/theme03.js', base: 'themes/03/img/', enabled: true,  state: 'open' },
  { slot: '04', no: '18', key: 'sky_kingdom',     label: '하늘 왕국',  chapterTitle: '비행선 13번의 빈자리',        constellation: 'constellation_01_compass', order: 4, file: 'themes/theme04.js', base: 'themes/04/img/', enabled: true,  state: 'open' },
  { slot: '05', no: '38', key: 'wind_kingdom',    label: '바람의 왕국', chapterTitle: '바람이 빌려 간 목소리',      constellation: 'constellation_01_compass', order: 5, file: 'themes/theme05.js', base: 'themes/05/img/', enabled: true,  state: 'open' }
];

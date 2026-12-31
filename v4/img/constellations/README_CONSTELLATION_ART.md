# 🌌 성좌 대문 수채화 천문도 배경 — 제작·확장 가이드

> 대상: 「안개바람」 성좌 대문(성좌 미니맵) 천문도 배경
> 위치: `work/beta_adventure_theme01_standalone/img/constellations/`
> 기준일: 2026-12-27 KST · **에셋 생성·검수 완료 단계** (`js/`·`css/`·`data/`·`themes/` 미연결, 공개 저장소 무변경)

---

## 1. 산출 파일 (완료 2장)

| 파일 | 성좌 | 테마 슬롯 | 해상도 | 모드 | 용량 | 품질 | SHA-256 |
|---|---|---|---|---|---|---|---|
| `bg_constellation_01_compass.webp` | 제1성좌 〈나침반의 별〉 | `01`~`05` | 1536×864 | RGB 불투명 | **254.5 KB** | q91 | `b7f018a3dcc4a621cc851af12fc460be752f571c8f0f54fdfa5aef0796667965` |
| `bg_constellation_02_seed.webp` | 제2성좌 〈씨앗의 별〉 | `06`~`10` | 1536×864 | RGB 불투명 | **233.9 KB** | q91 | `c2a76aacb198e4824d583bad2ce5af1f1ee3f452fee88072f98b1dfc24aad9dc` |
| `bg_constellation_03_hourglass.webp` | 제3성좌 〈모래시계의 별〉 | `11`~`15` | 1536×864 | RGB 불투명 | **129.4 KB** | q82 | `32779998c03b8f1ef37bcc270c72d73ad73ecfb9414158486f11154c4c793467` |
| `bg_constellation_04_key.webp` | 제4성좌 〈열쇠의 별〉 | `16`~`20` | 1536×864 | RGB 불투명 | **250.6 KB** | q91 | `4bafd63ce10173d0032dad450fb22821006f2b91a40d94f14779e235ede13c3e` |

- 합계 **868.4 KB** (4장) · 16:9. 01·02는 목표 용량 180~280 KB(q91), 03은 브리프 지정 q82로 129.4 KB(같은 q82로 01·02를 저장하면 130.9~141.1 KB), 04는 시리즈 참고 범위 180~280 KB를 맞춘 q91 250.6 KB(중앙 60 %의 작은 별 점 314개 정리 포함).
- 생성 원본 1344×756 PNG → LANCZOS 업스케일(동일 16:9) → WebP. 원본·도구·MANIFEST: 01·02 `work/beta_adventure_constellation_art/`, 03 `work/beta_adventure_c3_assets/constellations/`, 04 `work/beta_adventure_c4_assets/constellations/` (`src/`, `tools/`, `MANIFEST.json`; QA `QA_CONSTELLATION_C1_C2_C3.jpg` → `QA_CONSTELLATION_C1_C2_C3_C4.jpg`, `qa/mock_overlay_03.png` · `qa/mock_overlay_04.png`). 03은 같은 폴더에, 04는 `work/beta_adventure_c4_assets/bg/`·`constellations/`·`img/constellations/` 3곳에 같은 바이트 사본 보관.

### 1-1. 장면 요약

| 파일 | 팔레트 | 천문 장식 | 외곽 실루엣(모서리·가장자리 전용) |
|---|---|---|---|
| `01_compass` | 밤바다 네이비→딥틸→바다 청록 `#061826 → #0d3a49 → #1c5c6e`, 황동 금 `#e6c27a` | 은하수 별가루 소용돌이(외곽 1/3), 황동 천문 동심 고리·눈금(글자 없음), 하단 중앙 부분 잘림 황금 나침반 장미(장식 전용) | 회중나침반(글자 없는 크림 다이얼), 범선, 파도, 등대, 해도 두루마리, 닻, 구름 |
| `02_seed` | 밤하늘 인디고→에메랄드→따뜻한 호박빛 `#0b1430 → #0e3b3a → amber`, 황동 금 | 은하수 별가루 소용돌이 + 에메랄드·보랏빛 오로라 리본(외곽 1/3), 황동 천문 고리·궤도 눈금(글자 없음), 얇은 금빛 천문도 테두리 | 새싹 씨앗, 덩굴, 잎맥 잎, 씨앗 꼬투리, 고사리, 민들레 홀씨, 연기 피어오르는 작은 화산과 호박빛 불씨 |
| `03_hourglass` | 자정 네이비→인디고 + 자줏빛 황혼→모래빛 금 외곽 `#071226 → #101a44 → #3a2140 / sand-gold`, 황동 금 | 은하수 별가루 소용돌이 + 은빛 안개바람 리본(외곽 1/3), 황동 천문 궤적 링·시계 톱니 눈금(글자·숫자 없음) | 황동 모래시계(모래 발광), 고대 석조 기둥 열, 작은 하얀 데이지, 한옥 처마 실루엣, 떠도는 시계 톱니 |
| `04_key` | 딥 미드나이트 블루→빙은 스틸 블루→프로스티 라벤더 `#081730 → #1d5a86 → #8f7fc4`, 황동 금 | 은하수 별가루 소용돌이 + 빙은빛 안개 리본(외곽 1/3), 황동 천문 궤적 링·열쇠 톱니/자물쇠 눈금(글자·숫자 없음) | 황동 열쇠 고리·별 모양 고리 열쇠·자물쇠·톱니(좌하), 펼친 빈 동화책·깃펜·돋보기·황동 카메라(하단), 호박 등불·별사탕·리본(우하), 자물쇠 고리 링(우상) |

---

## 2. 화풍·구도 공통 규격 — `angae_watercolor_starchart_v1`

- **화풍**: 01풍 수채화 동화(제1·2성좌 배경 `bg_02~10_*.webp`·클라이맥스와 동일 계열) — 겹겹의 반투명 수채 워시 + 가는 잉크·금빛 필선 + 별가루 발광 포인트.
- **구도 규칙(가장 중요)**: **중앙 60 %**(1536×864 기준 x 307~1229, y 173~691)는 *어둡고 차분한 밤하늘 여백*. 장식·고리·실루엣은 전부 외곽 30 %(가장자리·모서리)에만, 작고 저채도로.
  - 실측 중앙 60 % 평균 휘도: `01_compass` **39.9** / `02_seed` **43.2** (p90 61.1 / 65.7) → 금빛 노드·연결선이 또렷하게 뜸.
- **금지(0건 확인)**: 글자·숫자·한자·영문·방위 글자(N/S/E/W)·룬·워터마크·서명·로고·UI 테두리.
- **시리즈 요소**: ① 딥톤 수채 밤하늘 + 가장자리 비네트 ② 황동 금 천문 고리·눈금(장식, 글자 없음) ③ 외곽 1/3 은하수 별가루 소용돌이 ④ 모서리 주제 실루엣 ⑤ 어두운 중앙 여백.
- **오버레이**: 이 배경 위에 `starMapHtml()`의 별 노드(01~05 / 06~10)와 금빛 연결선 SVG를 얹는다. 노드 점등 `0/5 → 5/5` 인터랙션은 그대로 유지.

---

## 3. 검수 기록 (2026-12-27)

- **직접 육안 검수**: 최종 WebP 2장을 `read_file`로 열어 확인 + 2~3× 확대 컷 12개(`work/beta_adventure_constellation_art/qa/`) 확인.
- **발견·수정 1건**: 1차 생성본(`src/bg_constellation_01_compass_v1_orig.png`)의 왼쪽 아래 회중나침반 다이얼에 작은 방위 글자(오른쪽 `E`, 왼쪽 `W` 계열)가 보였음.
  1. `images --edit` 2회로 제거 시도(`v2`, `v3`) → 미세 글자가 남음.
  2. 최종적으로 `tools/clean_dial.py`로 다이얼 링(반지름 23.5~30.8 px)의 글자·눈금 픽셀을 안쪽 크림색으로 재구성하고 바늘(빨강·파랑)만 보호 → **`v4`**(최종 빌드 소스). 확대 확인 결과 다이얼에 글자 0, 별·바늘 정상.
- **글자 검사**: 2장 전체 + 확대 컷(01: 나침반·나침반 장미·등대/두루마리/닻·모서리 4곳 / 02: 모서리 4곳) — 글자·숫자·워터마크 **0건**.
- **2장 시리즈 통일감**: 같은 워시 질감·같은 금선 두께·같은 별가루 밀도·같은 중앙 여백 규칙. 팔레트(네이비-틸 ↔ 인디고-에메랄드-호박)와 모서리 모티프만 교체.
- **오버레이 목업**: `qa/mock_overlay_01.png` · `qa/mock_overlay_02.png` — 권장 좌표(§4)에 5개 금빛 별 노드·연결선을 그려 가독성 확인(두 장 모두 중앙 여백에 깔끔하게 얹힘).
- **제3성좌 03 추가(같은 날 C3 배경 작업)**: `bg_constellation_03_hourglass.webp` — README §5-2 고정 3참조 + §5-3 공통 STYLE로 생성, 1536×864 q82 129.4 KB, 중앙 60 % 휘도 35.6/p90 64.0, 글자·숫자 0건(링·톱니·한옥 처마 3~4× 확대 확인), §4 안전 박스·5노드 자리 비어 있음(`work/beta_adventure_c3_assets/constellations/qa/mock_overlay_03.png`). 상세: `work/beta_adventure_c3_assets/bg/QA_REPORT.md`.
- **제4성좌 04 추가(2026-12-28 C4 배경 작업)**: `bg_constellation_04_key.webp` — README §5-2 고정 3참조 + §5-3 공통 STYLE로 생성(모티프 `key`), 1536×864 q91 250.6 KB, 중앙 60 % 휘도 40.5/p90 61.3, 중앙 60 % 상자(307~1229, 173~691)의 작은 별 점 314개를 중앙값 배경으로 정리(별 점 0), 글자·숫자 0건(열쇠 고리·별 열쇠·자물쇠·톱니·펼친 책·호박 등불·링 3~4× 확대 확인), §4 안전 박스·5노드 자리 비어 있음(`work/beta_adventure_c4_assets/constellations/qa/mock_overlay_04.png`). 상세: `work/beta_adventure_c4_assets/bg/QA_REPORT.md`.
- **무변경**: `themes/06`, `themes/10`, `data/`, `js/`, `css/`, 공개 저장소 `angae-baram-theme01-demo` 무변경.

---

## 4. 노드 오버레이 좌표 권장안 (1536×864 기준)

### 4-1. 안전 영역

- **권장 오버레이 박스**: x **384~1152**, y **216~648** (이미지의 25~75 % / 25~75 %) — 두 배경 모두 완전히 비어 있는 영역.
- **피해야 할 장식 위치** (겹치면 노드가 묻힘):
  - `01_compass`: 회중나침반 (60~215, 600~740) · 배·파도 (190~430, 720~864) · 하단 중앙 황금 나침반 장미 (600~930, 690~864) · 등대 (1010~1180, 700~864) · 해도 두루마리 (1190~1380, 700~864) · 닻 (1330~1460, 590~710) · 좌우 구름 (0~280, 470~590 / 1300~1536, 270~420) · 은하수 띠(좌상·우하 대각선 외곽).
  - `02_seed`: 좌상 씨앗·덩굴 (0~300, 0~330) · 우상 잎·꼬투리·고리 (1120~1536, 0~350) · 좌하 고리·새싹 (0~350, 540~864) · 우하 고사리·화산 (1020~1536, 440~864) · 상단 중앙 고리 (590~940, 0~140) · 하단 중앙 고리 (570~960, 740~864) · 얇은 금테(약 12 px).

### 4-2. 5성좌 노드 권장 좌표 (W자 별자리 — 현재 `STAR_POS` 비율 유지)

| 슬롯 | x (px) | y (px) | 비율 (x %, y %) | 비고 |
|---|---:|---:|---|---|
| 01 (또는 06) | **430** | **550** | 28.0 / 63.7 | 왼쪽 아래 별 |
| 02 (또는 07) | **600** | **370** | 39.1 / 42.8 | 왼쪽 위 별 |
| 03 (또는 08) | **768** | **470** | 50.0 / 54.4 | 가운데 별 (별자리 중심) |
| 04 (또는 09) | **936** | **370** | 60.9 / 42.8 | 오른쪽 위 별 |
| 05 (또는 10) | **1106** | **550** | 72.0 / 63.7 | 오른쪽 아래 별 |

- **중심 문양 자리**: (768, 430) 반지름 150~170 px (노드 03과 기존 `hub(180,92)`·`node3(180,104)`처럼 겹침 구도). 또는 노드 03을 중심 문양으로 대체.
- **스타일 권장**: 노드 지름 44~56 px(모바일 44 px 터치 히트 확보), 꺼진 별 `#17384a`→`#2c6072`, 켜진 별 radial `#fffbe8 → #f8d281 → #d98f2d`, halo `#ffe2a0`, 연결선 4~6 px `#ffe2a0`/`#f6c56b`(켜진 선만 발광).
- **주의(현재 엔진 viewBox)**: `starMapHtml()`의 viewBox `0 0 360 176`을 1536×864에 비례 확대하면 노드가 `(188,599) (435,304) (768,511) (1075,295) (1357,491)`이 되어 1·5번 별이 `01_compass`의 좌하 나침반·우측 닻 근처로 간다. 배경을 깔 때는 **① 위 권장 좌표로 `STAR_POS`(또는 1536×864 기준 좌표)를 교체**하거나 **② 배경을 16:9 `cover`로 깔고 viewBox를 `0 0 1536 864`(내부 요소 ×4.267)로 재설정**하는 편이 안전하다. (구현은 다음 통합 단계에서.)
- 모바일 크롭 대비: `.starmap` 카드 안에서 배경이 16:9 전체로 보이지 않고 잘리는 경우 `background-position: 50% 50%` 기준으로 중앙 60 % 안(§4-1)에 노드를 두면 안전하다.

---

## 5. 추후 제3~8성좌 배경 프롬프트 가이드

### 5-1. 파일·규격 규칙

- 저장 위치: 같은 폴더 `work/beta_adventure_theme01_standalone/img/constellations/`
- 파일명: `bg_constellation_<2자리>_<motif_key>.webp` (예: `bg_constellation_03_<motif>.webp` … `bg_constellation_08_<motif>.webp`)
- 규격: **1536×864 · RGB 불투명 WebP · 180~280 KB** · 생성 원본 1344×756 PNG를 `work/beta_adventure_constellation_art/src/`에 보존.

### 5-2. 화풍 참조(`--edit`) 3장 — 고정

1. `work/beta_adventure_theme01_standalone/themes/05/img/climax_38_10.webp` (수채화 동화 기준)
2. `work/beta_adventure_theme01_standalone/themes/01/img/cover.webp` (01풍 채도·화풍 기준)
3. `work/beta_adventure_c2_assets/bg/bg_09_polar.webp` (수채 배경 톤 기준)

### 5-3. 공통 STYLE 블록 (그대로 복사)

```text
A wide 16:9 landscape storybook watercolor illustration: an exquisite hand-painted antique celestial
star chart / astrolabe night-sky map. Match the rich hand-painted watercolor picture-book style of the
reference images: layered translucent watercolor washes, fine ink-and-pencil linework, luminous glowing
highlights, delicate antique brass-gold line accents, tiny sparkling starlight. This is a brand-new
composition — do not copy the layout, buildings, characters or scenes of the references.
COMPOSITION RULE: the central 60 percent of the picture must be CALM, DARK, QUIET and mostly empty deep-night
sky — only very faint soft watercolor washes and a few tiny dim pinpoint stars — leaving clear breathing room
for luminous star dots and golden connecting lines to be overlaid later. Every ornament, illustration,
silhouette and decorative element is small, low-contrast and confined to the outer margins, corners and
cropped edges around the calm central area. Soft dark vignette at the edges.
STRICT: absolutely no text, no letters, no alphabet characters, no East-Asian characters, no numbers,
no roman numerals, no compass direction letters, no runes, no glyphs, no handwriting, no signature,
no watermark, no logo, no UI, no frame border.
```

### 5-4. 성좌별 변수 표 (채울 것)

| 성좌 | 기능 키 | 모티프 | 워시 팔레트(3단) | 금선 포인트 | 모서리 실루엣 소재 |
|---|---|---|---|---|---|
| 01 나침반의 별 | `compass` | 나침반 | `#061826 → #0d3a49 → #1c5c6e` | 황동 금 `#e6c27a` | 나침반·배·등대·해도 두루마리·닻·파도·구름 |
| 02 씨앗의 별 | `seed` | 씨앗/싹 | `#0b1430 → #0e3b3a → amber` | 황동 금 + 호박빛 | 새싹·덩굴·잎맥·꼬투리·고사리·홀씨·작은 화산 |
| 03 (확정 후) | (TBD) | (TBD) | (TBD — 제안: 딥플럼·로즈·자정) | 황동 금 | (TBD) |
| 04 열쇠의 별 | `key` | 열쇠 | `#081730 → #1d5a86 → #8f7fc4` (딥블루·빙은·라벤더) | 황동 금 | 황동 열쇠 고리·별 열쇠·자물쇠·톱니, 돋보기·황동 카메라, 펼친 빈 동화책·깃펜, 호박 등불, 별사탕·리본 |
| 05 (확정 후) | (TBD) | (TBD) | (TBD — 제안: 버건디·잉크블루·주황) | 황동 금 | (TBD) |
| 06 (확정 후) | (TBD) | (TBD) | (TBD — 제안: 다크그린·모스·골드) | 황동 금 | (TBD) |
| 07 (확정 후) | (TBD) | (TBD) | (TBD — 제안: 미드나잇·사파이어·실버) | 황동 금 | (TBD) |
| 08 (확정 후) | (TBD) | (TBD) | (TBD — 제안: 흑보라·먹빛·금빛) | 황동 금 | (TBD) |

> 03~08 성좌의 정식 이름·모티프는 `data/themes_index.js` `THEME_CONSTELLATIONS`에 확정된 뒤 `motif`·팔레트를 그대로 옮긴다. 위 제안 팔레트는 **미확정 참고안**이다.
> 모티프가 나침반·시계·지도·간판처럼 **글자가 생기기 쉬운 물건**이면 반드시 "no letters, no numbers on the dial/face"를 넣고, 생성 후 확대 검수한다(§5-5).

### 5-5. 제3~8성좌 생성·검수 체크리스트

1. `images "<프롬프트>" --edit <ref1> --edit <ref2> --edit <ref3> --out work/beta_adventure_constellation_art/src/<key>.png`
2. `build_constellation_bg.py` SPECS에 항목 추가 → 1536×864 q 자동(≤280 KB, ≥180 KB) → WebP 저장
3. 최종 WebP를 `read_file`로 직접 열어 확인 + 모서리·글자 위험 부위 **2~3× 확대 컷** 확인
4. 글자·숫자·방위 글자·워터마크 **0건** (나침반 다이얼·지도·간판·깃발 주의)
5. 중앙 60 % 평균 휘도 대략 35~50, p90 ≤ 70 (오버레이 가독성)
6. 중앙 60 % 밖으로 장식이 넘어오지 않았는지, 안전 영역(§4-1)이 비어 있는지
7. 시리즈 요소 5종(§2) 모두 포함됐는지 · 01·02와 나란히 놓았을 때 톤 통일
8. `MANIFEST.json`(sha256·KB·q) 갱신, README 표에 한 줄 추가

---

## 6. 8성좌 총괄 대문(바깥 대문) 가이드

계층: **총괄 대문 (8성좌 전체)** → **성좌 대문 (5테마, 이 배경 01~08)** → **관문 지도 (10관문)**.

- **파일명 제안**: `work/beta_adventure_theme01_standalone/img/constellations/bg_constellation_all8.webp`
- **규격**: 01·02와 동일 — 1536×864 RGB WebP 180~280 KB, **글자 0건**, 중앙 60 % 여백.
- **톤 연결 원칙**:
  - 바탕은 01·02와 같은 딥 인디고-네이비 워시로 통일(성좌별 8색을 한 화면에 섞지 않는다).
  - 바깥 테두리 띠에 8성좌의 **모티프 문장(emblem)을 8개** 작은 금선 실루엣으로 배치 — 나침반·씨앗·(03~08 확정 모티프). 각 모티프 뒤에 그 성좌의 accent 광채를 아주 옅게.
  - 큰 황동 천문 고리·동심원은 01·02와 같은 규격으로 외곽에만, 은하수 별가루는 외곽 1/3에 크게 한 바퀴.
  - 중앙 60 %는 어둡고 차분하게 (8개 성좌 노드 + 연결선이 올라갈 자리).
- **8성좌 노드 권장 좌표** (안전 영역 x 307~1229, y 173~691 안의 타원 배치 · 중심 (768, 432), rx 300, ry 215, 시계 방향):

| 순서 | 각도 | x (px) | y (px) | 비율 (x %, y %) |
|---:|---:|---:|---:|---|
| 1 | -90° (위) | 768 | 217 | 50.0 / 25.1 |
| 2 | -45° | 980 | 280 | 63.8 / 32.4 |
| 3 | 0° (오른쪽) | 1068 | 432 | 69.5 / 50.0 |
| 4 | 45° | 980 | 584 | 63.8 / 67.6 |
| 5 | 90° (아래) | 768 | 647 | 50.0 / 74.9 |
| 6 | 135° | 556 | 584 | 36.2 / 67.6 |
| 7 | 180° (왼쪽) | 468 | 432 | 30.5 / 50.0 |
| 8 | 225° | 556 | 280 | 36.2 / 32.4 |

- **총괄 대문 프롬프트 템플릿** (공통 STYLE 블록 §5-3 그대로 붙임):

```text
A grand antique celestial chart for the gateway of eight constellations — the outermost cover of a
storybook star atlas. Deep night-sky indigo watercolor washes blooming from near-black midnight blue at
the edges through deep indigo and soft violet-teal toward the outer sky; the middle stays a calm, dark,
velvety night sky. A great slow swirl of the Milky Way made of fine gold and pearl stardust circles the
OUTER third of the sky. Faint thin antique brass-gold astronomical rings and armillary arcs, purely
decorative with no letters and no numbers, run along the margins and corners, partly cropped by the
edge. Arranged along the outer rim like a ring of medallions are eight small, low-contrast golden-line
emblem silhouettes of the eight constellation motifs: {모티프1}, {모티프2}, ..., {모티프8}, each with a
very faint soft glow of its own accent colour behind it. Palette: deep indigo-navy base with antique
brass gold linework and subtle accent glows. + (공통 STYLE 블록 §5-3)
```

- 확장 시 §5-5 체크리스트를 그대로 적용하고, 8성좌 노드 좌표는 위 표를 기준으로.

---

## 7. 재생성·재빌드 명령

```bash
# 1) 생성 (이미 src/ 에 있는 키는 건너뜀 — 재생성 시 해당 원본을 지우거나 이름을 바꿀 것)
python3 work/beta_adventure_constellation_art/tools/gen_constellation_bg.py
python3 work/beta_adventure_constellation_art/tools/gen_constellation_bg.py --only bg_constellation_02_seed

# 2) (제1성좌만) 다이얼 글자 정리: v2 → v4
python3 work/beta_adventure_constellation_art/tools/clean_dial.py

# 3) 1536×864 WebP 후처리 + MANIFEST
python3 work/beta_adventure_constellation_art/tools/build_constellation_bg.py
```

- `build_constellation_bg.py`는 `SPECS`의 `src`(01은 `bg_constellation_01_compass_v4.png`, 02는 `bg_constellation_02_seed.png`)를 읽는다.
- 산출물 참고 폴더: `work/beta_adventure_constellation_art/` — `MANIFEST.json`, `src/`(원본 PNG), `tools/`( 생성·정리·빌드 ), `qa/`(확대 컷·오버레이 목업).
- 참고 목업: `work/beta_adventure_constellation_art/qa/mock_overlay_01.png` · `mock_overlay_02.png`.

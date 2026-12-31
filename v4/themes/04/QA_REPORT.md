# 슬롯 04 · 18 하늘 왕국 — 신규 이미지 21장 QA 리포트 (2026-12-27 KST)

## 산출
- 최종: `work/beta_adventure_theme01_standalone/themes/04/img/` — 신규 21장만 작성(기존 `cover.webp`·`isle_*.webp` 10장은 08:40 병행 작업 산출물, 무변경)
  - `keeper_18_01.webp` ~ `keeper_18_10.webp` (768×768 RGBA 투명, 85.8–87.8KB, 총 869.6KB)
  - `souv_18_01.webp` ~ `souv_18_10.webp` (256×256 RGBA 투명, 30.1–33.2KB, 총 310.4KB)
  - `climax_18_10.webp` (1536×864 RGB 불투명, 252.6KB)
  - 총 21장 · 1,432.5KB (1.40MB) — 전 파일 target KB 범위 내(✓ 21/21)
- 매핑: `themes/04/MANIFEST_18_NEW.json` = `MANIFEST_04_NEW.json` 동일 사본(지시서 파일명 `MANIFEST_18_NEW.json` + 슬롯 01~03 관례 `MANIFEST_04_NEW.json` 둘 다 둠) (파일별 size/mode/kb/sha256/alpha_stats/gen_info·margin 기록, 동일 사본 `work/beta_adventure_theme04_img/MANIFEST_04_NEW.json`)
- QA 시트: `themes/04/qa_keepers_18.jpg` (1650×764), `themes/04/qa_souvenirs_18.jpg` (1450×684) (+ 사본 `work/beta_adventure_theme04_img/qa/`)
- 스캔: `themes/04/img_scan.json` — 32장(기존 cover·isle 11 + 신규 21), missing 0
- 생성 원본 PNG: `work/beta_adventure_theme04_img/src/` — 1024×1024(문지기·배지) / 1344×756(클라이맥스). 21/21 생성(실패·재시도 0).
- 도구: `work/beta_adventure_theme04_img/tools/gen_04.py` · `build_04.py` · `make_qa_04.py`

## 테마 04 원고 대조 (V5.2 정본 `raw_dl/P1_18_sky_kingdom_raw.md` · `appendix_tables.md`)
| 관문 | 문지기 → 초상 | 기념품(`item_id`) → 배지 |
|---|---|---|
| 18-01 공중 선착장 | 선착장펠리컨 펠 → `keeper_18_01` | 하늘 매듭 팔찌(`adv_18_01_sky_knot_bracelet`) → `souv_18_01` |
| 18-02 바람개비 섬 | 풍차토끼 휘오 → `keeper_18_02` | 열세 날개 바람개비(`adv_18_02_thirteen_blade_pinwheel`) → `souv_18_02` |
| 18-03 구름 등대 | 등대앨버트로스 비콘 → `keeper_18_03` | 구름구멍 랜턴(`adv_18_03_cloudhole_lantern`) → `souv_18_03` |
| 18-04 비행선 수리소 | 비행선정비공 라쿤 리벳 → `keeper_18_04` | 그림자 스패너(`adv_18_04_shadow_wrench`) → `souv_18_04` |
| 18-05 햇살 부유섬 | 부유섬거북 이슬 → `keeper_18_05` | 햇살 승선권(`adv_18_05_sunlight_ticket`) → `souv_18_05` |
| 18-06 안개 낀 하늘 길 | 안개 낀 하늘 길 안내자 → `keeper_18_06` | 안개 경적(`adv_18_06_mist_horn`) → `souv_18_06` |
| 18-07 별빛 기상 관측소 | 기상부엉이 발룬 → `keeper_18_07` | 별자리 항로판(`adv_18_07_constellation_chart`) → `souv_18_07` |
| 18-08 대륙간 공중 항구 | 항구그리핀 스카이 → `keeper_18_08` | 새소리 여행 가방(`adv_18_08_birdsong_suitcase`) → `souv_18_08` |
| 18-09 하늘 항구 다방 | 찻집구름고양이 밀키 → `keeper_18_09` | 공중 찻잔(`adv_18_09_sky_teacup`) → `souv_18_09` |
| 18-10 천공의 대항구 | 황금하늘고래 오라 → `keeper_18_10` (대륙 열쇠 `arc1_key_captain13_compass`) | 열세 번째 선장 모자(`adv_18_10_thirteenth_captain_hat`) → `souv_18_10` |
| 18-10 클라이맥스 | 《남은 선장 모자 하나와 구름벽을 가른 돌풍》 → `climax_18_10` | — |

## 육안 검수 (QA 시트 2장 · 클라이맥스 · 확대 컷 3장 직접 열어 확인)
- **화풍 통일**: `bg_04_sky_kingdom.webp` + `climax_31_10.webp` + themes/03 문지기(`keeper_31_02`·`keeper_31_05`)·배지(`souv_31_01`·`souv_31_06`)를 `--edit` 참조로 사용 → 수채 워시 + 가는 잉크 필선 + 하늘 파랑·구름 크림·일출 복숭아·황동 금빛 포인트가 01~03 테마와 일치.
- **글자/숫자/워터마크 0건**: 21장 확인. `souv_18_05` 햇살 승선권은 빈 크림색 중앙+해 문양만(글자 없음), `souv_18_07` 별자리 항로판은 점 13개+새 문양만(눈금 문자 없음), `climax_18_10` 비행선 돛·선체·깃발 어디에도 `13` 같은 숫자나 글자 없음(황금 별 문양으로 대체). 시계·간판류 없음.
- **손가락/해부**: 문지기 10장 정상 — 펠 날개·물갈퀴발 2, 휘오 앞발 2·긴 귀, 비콘 날개·다리 2, 리벳 앞발 1(스패너)·뒷발 2·줄무늬 꼬리, 이슬 네 다리, 안내자 손 2, 발룬 날개 2·발톱 2, 스카이 앞발 1(도장)·날개·사자 꼬리, 밀키 앞발 2(쟁반)·구름 꼬리, 오라 가슴지느러미 2·꼬리지느러미. 클라이맥스 꼬마 선장 새와 노란 병아리 4~5마리도 정상.
- **투명도**: 문지기·배지 20장 모두 모서리 알파 0, 투명 픽셀 32–69%, 경계 RGB bleed 처리 완료. 배지 10장 모두 둥근 황동+진주 메달리온으로 통일.
- **클라이맥스 장면**: 천공의 대항구(황금 구름 기둥·부유섬·열두 척 계류 비행선·파란 제복 선장들), 중앙에 별 문양이 빛나는 반투명 구름유리 비행선이 솟아오르고, 함교에 작은 크림·네이비 선장 모자를 쓴 꼬마 철새 선장과 노란 아기 철새들이 날개를 들고 서 있음. 왼쪽 위 황금하늘고래 오라가 별무늬를 띠고 감싸며 헤엄치고, 구름 아래 바다에 작은 황금 고래가 물보라를 뿜어 인사(18-10 특별 엔딩 직결). 비행선 뒤로 황금빛 첫 이륙 돌풍 물결이 대륙 쪽으로 쏟아지고 구름벽이 갈라지며, 일출 하늘·별가루·분홍 꽃잎이 흩날림 — 원고 18-10 클라이맥스와 일치.

## 참고
- `themes/04/img/`의 `cover.webp`·`isle_*.webp` 10장(08:40 생성)은 본 작업 범위 밖(병행 작업 산출물)이라 건드리지 않았고, MANIFEST_04_NEW.json은 신규 21장만 기록한다.
- `themes/theme01~03.js`·`themes/01~03/`·`data/themes_index.js`·`js/` 무변경.

# 슬롯 03 · 31 인어 왕국 — 신규 이미지 21장 QA 리포트 (2026-12-27 KST)

## 산출
- 최종: `work/beta_adventure_theme01_standalone/themes/03/img/` — 신규 21장만 작성(기존 `cover.webp`·`isle_*.webp` 11장은 다른 작업 산출물, 무변경)
  - `keeper_31_01.webp` ~ `keeper_31_10.webp` (768×768 RGBA 투명, 84.7–87.7KB, 총 866.4KB)
  - `souv_31_01.webp` ~ `souv_31_10.webp` (256×256 RGBA 투명, 26.9–33.0KB, 총 302.8KB)
  - `climax_31_10.webp` (1536×864 RGB 불투명, 245.6KB)
  - 총 21장 · 1,414.8KB (1.38MB) — 전 파일 target KB 범위 내(✓ 21/21)
- 매핑: `themes/03/MANIFEST_03_NEW.json` (파일별 size/mode/kb/sha256/alpha_stats/gen_info·margin 기록, 동일 사본 `work/beta_adventure_theme03_img/MANIFEST_03_NEW.json`)
- QA 시트: `themes/03/qa_keepers_31.jpg` (1650×764), `themes/03/qa_souvenirs_31.jpg` (1450×684) (+ 사본 `work/beta_adventure_theme03_img/qa/`)
- 스캔: `themes/03/img_scan.json` — 32장(기존 cover·isle 11 + 신규 21), missing 0
- 생성 원본 PNG: `work/beta_adventure_theme03_img/src/` — 1024×1024(문지기·배지) / 1344×756(클라이맥스). 클라이맥스는 1차본 `climax_31_10_orig_backup.png` 보존, 승선권 위 의사(疑似)글자 자국만 편집 제거 후 재빌드.
- 도구: `work/beta_adventure_theme03_img/tools/gen_03.py` · `build_03.py` · `make_qa_03.py`

## 테마 03 원고 대조 (V5.2 정본)
| 관문 | 문지기 → 초상 | 기념품(`item_id`) → 배지 |
|---|---|---|
| 31-01 진주 조개 정문 | 진주집게 펄크 → `keeper_31_01` | 진주 대문 열쇠(`adv_31_01_pearl_gate_key`) → `souv_31_01` |
| 31-02 물거품 산책로 | 물거품해파리 버블 → `keeper_31_02` | 일곱 거품 목걸이(`adv_31_02_seven_bubble_necklace`) → `souv_31_02` |
| 31-03 산호 아치 거리 | 산호해마 히포 → `keeper_31_03` | 메아리 산호 아치(`adv_31_03_echo_coral_arch`) → `souv_31_03` |
| 31-04 해초 그네 마당 | 해초수달 켈프 → `keeper_31_04` | 노래하는 그네(`adv_31_04_singing_swing`) → `souv_31_04` |
| 31-05 조개 껍데기 극장 | 노래고둥 송 → `keeper_31_05` | 자개 막 장식(`adv_31_05_nacre_curtain`) → `souv_31_05` |
| 31-06 진주 동굴 입구 | 동굴문어 인키 → `keeper_31_06` | 합창 진주 상자(`adv_31_06_chorus_pearl_box`) → `souv_31_06` |
| 31-07 은빛 물고기 정원 | 은빛물고기 실 → `keeper_31_07` | 은비늘 악보대(`adv_31_07_silver_scale_stand`) → `souv_31_07` |
| 31-08 해마 기사단 앞뜰 | 해마기사 브라이 → `keeper_31_08` | 해마 행진 나팔(`adv_31_08_seahorse_bugle`) → `souv_31_08` |
| 31-09 진주빛 물방울 쉼터 | 복어 방울 퍼프 → `keeper_31_09` | 물방울 요람(`adv_31_09_waterdrop_cradle`) → `souv_31_09` |
| 31-10 산호 궁전 대연회장 | 산호 궁전 대연회장 안내자 → `keeper_31_10` (대륙 열쇠 `arc1_key_last_note_pearl`) | 궁전 지휘봉(`adv_31_10_palace_baton`) → `souv_31_10` |
| 31-10 클라이맥스 | 《맨 끝자리의 기적과 구름을 뚫은 13번 승선권》 → `climax_31_10` | — |

## 육안 검수 (QA 시트 2장 · 클라이맥스 · 확대 컷 직접 열어 확인)
- **화풍 통일**: `bg_03_mermaid_kingdom.webp` + `climax_12_10.webp` + themes/02 문지기(`keeper_12_02`·`keeper_12_09`)·배지(`souv_12_01`·`souv_12_07`)를 `--edit` 참조로 사용 → 수채 워시 + 가는 잉크 필선 + 진주빛·산호 분홍·금빛 포인트가 01·02 테마와 일치.
- **글자/숫자/워터마크 0건**: 21장 확인. `souv_31_07` 악보대는 오선지+음표 기호(작은 글자 없음), `climax_31_10` 승선권은 1차본의 글자 비슷한 자국을 편집으로 지워 빈 금빛 승선권+진주+테두리 문양만 남김. 시계·간판류 없음.
- **손가락/해부**: 문지기 10장 정상 — 펄크 집게발 한 쌍, 수달 켈프 앞발 2·뒷발 2, 인어 안내자 손 2, 문어 인키 다리 정상, 해마 브라이 지느러미·꼬리 정상.
- **투명도**: 문지기·배지 20장 모두 모서리 알파 0, 투명 픽셀 32–77%, 경계 RGB bleed 처리 완료. 배지 10장 모두 둥근 황동+진주 메달리온으로 통일.
- **클라이맥스 장면**: 산호 궁전 대연회장(산호 샹들리에·조개 아치·진주 기둥), 맨 끝자리 작은 의자 위 하얀 아기 조개가 노래하는 모습과 옆의 인어 안내자(내려놓은 지휘봉), 인어 합창단·해마 기사단 나팔·은빛 물고기 떼·문어·복어·해파리·진주 합창 상자, 그리고 수면·구름을 뚫고 솟는 진주 빛줄기와 별밤의 금빛 승선권(빈 표)·작은 비행선까지 원고 31-10 클라이맥스와 일치.

## 참고
- `themes/03/img/`의 `cover.webp`·`isle_*.webp` 11장(08:19 생성)은 본 작업 범위 밖(병행 작업 산출물)이라 건드리지 않았고, MANIFEST_03_NEW.json은 신규 21장만 기록한다.
- `themes/theme02.js`·`themes/02/`·`data/themes_index.js`·`js/` 무변경.

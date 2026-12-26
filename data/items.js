/* 기념품 10 · 동료 9 · 관문 결말 40 · 테마 대결말 4 · 칭호 4 */
window.ITEMS = {
 "souvenirs": [
  {
   "no": 1,
   "gate": "g01",
   "name": "분홍 산호 우표",
   "id": "adv_01_01_coral_stamp",
   "img": "item_01_coral_stamp.webp"
  },
  {
   "no": 2,
   "gate": "g02",
   "name": "안개 구멍 종",
   "id": "adv_01_02_mist_bell",
   "img": "item_02_mist_bell.webp"
  },
  {
   "no": 3,
   "gate": "g03",
   "name": "깃털 우편 가방",
   "id": "adv_01_03_feather_mailbag",
   "img": "item_03_feather_mailbag.webp"
  },
  {
   "no": 4,
   "gate": "g04",
   "name": "유리 물결 거울",
   "id": "adv_01_04_glass_wave_mirror",
   "img": "item_04_glass_wave_mirror.webp"
  },
  {
   "no": 5,
   "gate": "g05",
   "name": "해적의 웃음 금니",
   "id": "adv_01_05_pirate_gold_tooth",
   "img": "item_05_pirate_gold_tooth.webp"
  },
  {
   "no": 6,
   "gate": "g06",
   "name": "세 박자 별빛등",
   "id": "adv_01_06_three_beat_lamp",
   "img": "item_06_three_beat_lamp.webp"
  },
  {
   "no": 7,
   "gate": "g07",
   "name": "얼음 음표 귀마개",
   "id": "adv_01_07_ice_note_earmuffs",
   "img": "item_07_ice_note_earmuffs.webp"
  },
  {
   "no": 8,
   "gate": "g08",
   "name": "고래 등 금메달",
   "id": "adv_01_08_whale_back_medal",
   "img": "item_08_whale_back_medal.webp"
  },
  {
   "no": 9,
   "gate": "g09",
   "name": "꽃잎 찻잔",
   "id": "adv_01_09_petal_teacup",
   "img": "item_09_petal_teacup.webp"
  },
  {
   "no": 10,
   "gate": "g10",
   "name": "별빛 우편선 망토",
   "id": "adv_01_10_starlight_mail_cloak",
   "img": "item_10_mail_cloak.webp"
  }
 ],
 "companions": [
  {
   "no": 1,
   "gate": "g01",
   "name": "루아",
   "full": "산호초 요정 루아",
   "img": "keeper_lua.webp",
   "line": "산호초 만"
  },
  {
   "no": 2,
   "gate": "g02",
   "name": "무루",
   "full": "안개 항해사 무루",
   "img": "keeper_muru.webp",
   "line": "안개 해협"
  },
  {
   "no": 3,
   "gate": "g03",
   "name": "끼룩",
   "full": "바닷새 탐험가 끼룩",
   "img": "keeper_kkiruk.webp",
   "line": "바닷새 절벽"
  },
  {
   "no": 4,
   "gate": "g04",
   "name": "은결",
   "full": "유리 바다 정령 은결",
   "img": "keeper_eungyeol.webp",
   "line": "유리 바다"
  },
  {
   "no": 5,
   "gate": "g05",
   "name": "외눈별",
   "full": "해적 선장 외눈별",
   "img": "keeper_opyeol.webp",
   "line": "해적의 만"
  },
  {
   "no": 6,
   "gate": "g06",
   "name": "새나",
   "full": "별빛 등대지기 새나",
   "img": "keeper_saena.webp",
   "line": "별빛 등대"
  },
  {
   "no": 7,
   "gate": "g07",
   "name": "포포",
   "full": "펭귄 길잡이 포포",
   "img": "keeper_popo.webp",
   "line": "빙하 해협"
  },
  {
   "no": 8,
   "gate": "g08",
   "name": "금돌",
   "full": "황금 거북 탐험가 금돌",
   "img": "keeper_geumdol.webp",
   "line": "황금 군도"
  },
  {
   "no": 9,
   "gate": "g09",
   "name": "달보",
   "full": "쉼터지기 달보",
   "img": "keeper_dalbo.webp",
   "line": "고요한 등대 쉼터"
  }
 ],
 "endings": [
  {
   "gate": 1,
   "id": "v01_g01_normal",
   "tier": "normal",
   "label": "일반",
   "title": "첫 파도의 박자",
   "summary": "밀랍 종이에 옮긴 파도 박자와 `분홍 산호 우표`를 챙겨 안개 해협으로 돛을 올린다.",
   "bookLine": "산호초 만에서 소리 없는 바다의 첫 파도 무늬를 지켜 냈다.",
   "grantFlag": "v01_wave_pattern",
   "grantFlags": [
    "v01_wave_pattern"
   ]
  },
  {
   "gate": 1,
   "id": "v01_g01_hidden",
   "tier": "hidden",
   "label": "히든",
   "title": "물방울에 남은 두 글자",
   "summary": "거품 속에서 꺼낸 \"생일\"이라는 목소리 덕분에, 편지가 단순 장난이 아니라 진짜 누군가의 간절한 부탁임을 처음 깨닫는다. (`추가 플래그: 세 박자 합창`)",
   "bookLine": "산호초 요정 루아와 세 박자 노래를 불러 물방울 악보의 비밀을 열었다.",
   "grantFlag": "v01_three_beat_song",
   "grantFlags": [
    "v01_wave_pattern",
    "v01_three_beat_song"
   ]
  },
  {
   "gate": 1,
   "id": "v01_g01_quirky",
   "tier": "quirky",
   "label": "엉뚱",
   "title": "무음 새우 댄스단장",
   "summary": "대장 게의 집게 엉킴과 비눗방울 쇼가 합쳐져 산호초 만 전체가 무음 댄스 배틀장이 됐다! 우승 상품으로 최상급 `분홍 산호 우표`를 받아 챙겼다.",
   "bookLine": "산호 동굴에서 집게발 게들과 엉뚱하고 신나는 무음 합창을 지휘했다.",
   "grantFlag": "v01_crab_friend",
   "grantFlags": [
    "v01_wave_pattern",
    "v01_crab_friend"
   ]
  },
  {
   "gate": 1,
   "id": "v01_g01_special",
   "tier": "special",
   "label": "특별",
   "title": "산호 우체국의 명예 우체부",
   "summary": "루아가 수첩에 산호 우체국 황금 인장을 찍어 준다. 앞으로 만날 바닷길 문지기들이 너를 초보가 아닌 정식 우편선 선장으로 대우한다!",
   "bookLine": "산호 우체국의 명예 배달부가 되어 여덟 바다 우편 항로의 첫 문을 열었다.",
   "grantFlag": "v01_honor_postman",
   "grantFlags": [
    "v01_wave_pattern",
    "v01_three_beat_song",
    "v01_honor_postman"
   ]
  },
  {
   "gate": 2,
   "id": "v01_g02_normal",
   "tier": "normal",
   "label": "일반",
   "title": "안개 너머의 점선",
   "summary": "은빛 소금 발자국이 바닷새 절벽으로 이어짐을 확인하고 `안개 구멍 종`을 받는다.",
   "bookLine": "안개 해협에서 구멍 뚫린 종소리를 따라 유령 우편선의 항로를 찾아냈다.",
   "grantFlag": "v01_mist_address",
   "grantFlags": [
    "v01_mist_address"
   ]
  },
  {
   "gate": 2,
   "id": "v01_g02_hidden",
   "tier": "hidden",
   "label": "히든",
   "title": "101호의 두 손님",
   "summary": "깃털과 깃발의 순서를 밝혀내어, 바닷새 끼룩이가 해적에게 누명을 쓰고 쫓기고 있다는 사실을 미리 알아낸다.",
   "bookLine": "유령 우편선의 비밀 선창에서 안개 등불 암호가 적힌 옛 편지를 건졌다.",
   "grantFlag": "v01_lantern_code",
   "grantFlags": [
    "v01_mist_address",
    "v01_ghost_hold",
    "v01_lantern_code"
   ]
  },
  {
   "gate": 2,
   "id": "v01_g02_quirky",
   "tier": "quirky",
   "label": "엉뚱",
   "title": "안개 속 티타임 특파원",
   "summary": "엎어진 찻잎이 바람을 타고 나침반 역할을 해 준 덕분에, 무루와 찻잎을 주워 먹으며(?) 바닷새 절벽 항로를 찾아냈다.",
   "bookLine": "안개 속 유령 여관에서 초대받지 않은 티타임을 즐기고 구멍 종을 받았다.",
   "grantFlag": "v01_mist_tea",
   "grantFlags": [
    "v01_mist_address",
    "v01_mist_tea"
   ]
  },
  {
   "gate": 2,
   "id": "v01_g02_special",
   "tier": "special",
   "label": "특별",
   "title": "구멍 종의 진짜 주인",
   "summary": "101호 비밀 선창에서 **'북쪽 별 모양 창문' 스케치 조각**을 먼저 발견하고, 무루에게 해협 비상 종소리 권한을 위임받는다.",
   "bookLine": "안개 구멍 종의 주인이 되어 해협의 안개 길을 밝히는 항해사가 되었다.",
   "grantFlag": "v01_lantern_code",
   "grantFlags": [
    "v01_mist_address",
    "v01_bell_owner",
    "v01_lantern_code"
   ]
  },
  {
   "gate": 3,
   "id": "v01_g03_normal",
   "tier": "normal",
   "label": "일반",
   "title": "깃털 우편선 출격",
   "summary": "편지 조각 정보와 `깃털 우편 가방`을 받아 들고 유리 바다로 항로를 잡는다.",
   "bookLine": "바닷새 절벽에서 세 봉투 중 진짜 생일 편지를 찾아 하늘 우편 가방에 넣었다.",
   "grantFlag": "v01_star_window_hint",
   "grantFlags": [
    "v01_star_window_hint"
   ]
  },
  {
   "gate": 3,
   "id": "v01_g03_hidden",
   "tier": "hidden",
   "label": "히든",
   "title": "어제 부친 편지의 비밀",
   "summary": "편지 봉투 구석의 소인을 해독해, 이 편지가 오늘이 아니라 **아주 오래전 첫 번째 여행자 시절에 쓰인 편지**임을 처음 눈치챈다!",
   "bookLine": "어제 부친 봉투 속에서 첫 번째 항해사가 창가의 아이에게 보낸 답장을 찾아냈다.",
   "grantFlag": "v01_yesterday_truth",
   "grantFlags": [
    "v01_star_window_hint",
    "v01_yesterday_truth"
   ]
  },
  {
   "gate": 3,
   "id": "v01_g03_quirky",
   "tier": "quirky",
   "label": "엉뚱",
   "title": "솜털 모자 명예 대장",
   "summary": "온몸에 하얀 깃털을 뒤집어쓴 모습이 절벽의 전설이 됐다. 갈매기 떼의 묵음 경례를 받으며 `깃털 우편 가방`을 챙겼다.",
   "bookLine": "솜털 모자를 쓴 채 갈매기들의 대장으로 추대되어 웃음바다 속에서 깃털 우편 가방을 받았다.",
   "grantFlag": "v01_cotton_hat",
   "grantFlags": [
    "v01_star_window_hint",
    "v01_cotton_hat"
   ]
  },
  {
   "gate": 3,
   "id": "v01_g03_special",
   "tier": "special",
   "label": "특별",
   "title": "하늘 우편대장의 약속",
   "summary": "대장 갈매기가 \"10관문에서 도움이 필요하면 언제든 부르라\"며 특별 깃털 호루라기 신호를 약속한다. (10관문 피날레 합류!)",
   "bookLine": "하늘 우편대장이 되어 갈매기들과 함께 북쪽 별창문으로 가는 첫 편지를 띄웠다.",
   "grantFlag": "v01_sky_post_chief",
   "grantFlags": [
    "v01_star_window_hint",
    "v01_yesterday_truth",
    "v01_sky_post_chief"
   ]
  },
  {
   "gate": 4,
   "id": "v01_g04_normal",
   "tier": "normal",
   "label": "일반",
   "title": "맑은 수면의 진실",
   "summary": "소리병이 스스로 움직이고 있다는 충격적 단서와 `유리 물결 거울`을 챙겨 해적의 만으로 향한다.",
   "bookLine": "유리 바다에서 뒤집힌 거울 문장을 읽고 물결 거울을 받았다.",
   "grantFlag": "v01_mirror_wave_read",
   "grantFlags": [
    "v01_mirror_wave_read"
   ]
  },
  {
   "gate": 4,
   "id": "v01_g04_hidden",
   "tier": "hidden",
   "label": "히든",
   "title": "뒤집힌 문장의 주인",
   "summary": "거울 문장을 완벽히 해독해, 유리병이 '누군가를 기쁘게 하려다 과욕을 부렸다'는 안개바람의 성질까지 간파한다.",
   "bookLine": "거울 속 또 다른 나와 눈을 맞추고 물밑에 숨은 별빛 등대의 천문 열쇠를 챙겼다.",
   "grantFlag": "v01_other_me",
   "grantFlags": [
    "v01_mirror_wave_read",
    "v01_other_me"
   ]
  },
  {
   "gate": 4,
   "id": "v01_g04_quirky",
   "tier": "quirky",
   "label": "엉뚱",
   "title": "거울 속 나와 가위바위보 무승부",
   "summary": "진지한 거울 미궁에서 물속의 나랑 가위바위보 삼세판 혈투를 벌이다 정령 은결을 빵 터지게 만들었다. 우정 기념 `유리 물결 거울` 획득!",
   "bookLine": "무지개 비눗방울 속에서 물속의 나와 가위바위보를 비기며 유리 물결 거울을 얻었다.",
   "grantFlag": "v01_bubble_rps",
   "grantFlags": [
    "v01_mirror_wave_read",
    "v01_bubble_rps"
   ]
  },
  {
   "gate": 4,
   "id": "v01_g04_special",
   "tier": "special",
   "label": "특별",
   "title": "두 기억이 비춘 항로",
   "summary": "안개바람이 유리병에 스며드는 잔상을 목격한 덕분에, 06관문 별빛 등대의 원래 불빛 색깔까지 미리 알게 된다!",
   "bookLine": "깃털로 깨진 유리 바다를 붙여 두 기억이 만든 새 항로와 별빛 등대의 불빛을 미리 보았다.",
   "grantFlag": "v01_two_memory_route",
   "grantFlags": [
    "v01_mirror_wave_read",
    "v01_other_me",
    "v01_two_memory_route"
   ]
  },
  {
   "gate": 5,
   "id": "v01_g05_normal",
   "tier": "normal",
   "label": "일반",
   "title": "허세의 끝, 동맹의 시작",
   "summary": "선장의 누명을 벗기고 `해적의 웃음 금니`와 별빛 등대 지름길을 챙겨 출항한다.",
   "bookLine": "해적의 만에서 허세 뒤에 숨은 선장의 사연을 이해하고 화해했다.",
   "grantFlag": "v01_eye_star_laugh",
   "grantFlags": [
    "v01_eye_star_laugh"
   ]
  },
  {
   "gate": 5,
   "id": "v01_g05_hidden",
   "tier": "hidden",
   "label": "히든",
   "title": "푸흡! 돌아온 첫 웃음",
   "summary": "표정 배틀로 외눈별의 첫 웃음소리를 되살려 내고, 소리병이 '억지로 가둔 소리는 주인이 진심으로 웃으면 조금씩 풀려난다'는 결정적 약점을 알아낸다!",
   "bookLine": "잃어버린 웃음을 되찾은 외눈별 선장의 진짜 웃음을 금니에 담아 받았다.",
   "grantFlag": "v01_restored_laugh",
   "grantFlags": [
    "v01_eye_star_laugh",
    "v01_restored_laugh"
   ]
  },
  {
   "gate": 5,
   "id": "v01_g05_quirky",
   "tier": "quirky",
   "label": "엉뚱",
   "title": "앵무새 선장 취임식",
   "summary": "앵무새가 선장 모자를 쓰고 선원들 간식 배급을 2배로 올리는 대참사(?)가 벌어졌다. 외눈별이 몰래 `해적의 웃음 금니`를 쥐여 주며 배 밖으로 밀어 줬다.",
   "bookLine": "앵무새가 새 선장이 된 해적선에서 왁자지껄한 합창과 함께 웃음 금니를 받았다.",
   "grantFlag": "v01_parrot_captain",
   "grantFlags": [
    "v01_eye_star_laugh",
    "v01_parrot_captain"
   ]
  },
  {
   "gate": 5,
   "id": "v01_g05_special",
   "tier": "special",
   "label": "특별",
   "title": "해적선 일일 부선장",
   "summary": "외눈별이 정식 동맹 깃발을 걸어 주며 \"보물항에서 신호만 보내면 축포 쏘러 달려가마!\"라고 약속한다. (10관문 피날레 합류!)",
   "bookLine": "해적선의 일일 부선장이 되어 되찾은 웃음소리와 함께 축포를 쏘아 올렸다.",
   "grantFlag": "v01_deputy_captain",
   "grantFlags": [
    "v01_eye_star_laugh",
    "v01_restored_laugh",
    "v01_deputy_captain"
   ]
  },
  {
   "gate": 6,
   "id": "v01_g06_normal",
   "tier": "normal",
   "label": "일반",
   "title": "다시 켜진 세 박자 등대",
   "summary": "유리병의 폭주 위기를 파악하고 `세 박자 별빛등`을 받아 빙하 해협으로 급히 출항한다.",
   "bookLine": "별빛 등대의 세 박자 불빛을 다시 켜고 세 박자 별빛등을 받았다.",
   "grantFlag": "v01_three_beat_light",
   "grantFlags": [
    "v01_three_beat_light"
   ]
  },
  {
   "gate": 6,
   "id": "v01_g06_hidden",
   "tier": "hidden",
   "label": "히든",
   "title": "창문 너머의 작은 책상",
   "summary": "망원경 너머로 '북쪽 별 모양 창문' 안쪽의 익숙한 책상 실루엣을 목격해, 이 모험이 먼 전설이 아니라 누군가의 진짜 방과 이어져 있음을 직감한다.",
   "bookLine": "별빛 등대에서 보낸 신호에 창가의 아이가 별빛 글씨로 답신을 보내 왔다.",
   "grantFlag": "v01_window_reply",
   "grantFlags": [
    "v01_three_beat_light",
    "v01_window_reply"
   ]
  },
  {
   "gate": 6,
   "id": "v01_g06_quirky",
   "tier": "quirky",
   "label": "엉뚱",
   "title": "반딧불이 디스코 등대",
   "summary": "반딧불이 천 마리가 등대 렌즈 안에서 신나게 춤을 춰서 밤바다 전체가 거대한 파티 조명이 됐다! 새나가 웃으며 `세 박자 별빛등`을 건넸다.",
   "bookLine": "반딧불이 떼가 렌즈 안에서 디스코 조명을 켜며 바다를 파티장으로 만든 밤을 보냈다.",
   "grantFlag": "v01_firefly_disco",
   "grantFlags": [
    "v01_three_beat_light",
    "v01_firefly_disco"
   ]
  },
  {
   "gate": 6,
   "id": "v01_g06_special",
   "tier": "special",
   "label": "특별",
   "title": "세 박자 빛의 교향곡",
   "summary": "세 박자 불빛 신호를 쏘아 올리자, 멀리 산호초 만과 해적의 만에서도 응답 불빛이 동시에 반짝인다! (10관문 피날레 대합창 조건!)",
   "bookLine": "첫 파도 무늬와 외눈별의 웃음을 세 박자 빛으로 엮어 등대의 비밀 서랍을 열었다.",
   "grantFlag": "v01_light_symphony",
   "grantFlags": [
    "v01_three_beat_light",
    "v01_light_symphony"
   ]
  },
  {
   "gate": 7,
   "id": "v01_g07_normal",
   "tier": "normal",
   "label": "일반",
   "title": "빙하의 첫 화음",
   "summary": "아기 펭귄과 얼음 음표를 모두 지키고 `얼음 음표 귀마개`를 챙겨 황금 군도로 향한다.",
   "bookLine": "빙하 해협에서 아기 펭귄들과 소리 상자를 구하고 얼음 음표 귀마개를 받았다.",
   "grantFlag": "v01_ice_harmony",
   "grantFlags": [
    "v01_ice_harmony"
   ]
  },
  {
   "gate": 7,
   "id": "v01_g07_hidden",
   "tier": "hidden",
   "label": "히든",
   "title": "고래의 콧노래 조각",
   "summary": "얼음 음표가 유리병을 달랠 **유일한 진정제**임을 깨닫고, 10관문에서 쓸 비밀 화음 단서를 확보한다.",
   "bookLine": "얼음 쉼표 아래 비밀 상자에서 보물 고래와 황금 거북의 오래된 그림을 찾아냈다.",
   "grantFlag": "v01_rest_box",
   "grantFlags": [
    "v01_ice_harmony",
    "v01_rest_box"
   ]
  },
  {
   "gate": 7,
   "id": "v01_g07_quirky",
   "tier": "quirky",
   "label": "엉뚱",
   "title": "펭귄 봅슬레이 1등",
   "summary": "천연 얼음 미끄럼틀과 빙판 배 타기에서 역대 최고 속도를 찍어 빙하 해협 봅슬레이 명예 챔피언이 됐다!",
   "bookLine": "천연 얼음 미끄럼틀에서 펭귄 봅슬레이 1등으로 골인해 얼음 음표 귀마개를 받았다.",
   "grantFlag": "v01_bobsled_first",
   "grantFlags": [
    "v01_ice_harmony",
    "v01_bobsled_first"
   ]
  },
  {
   "gate": 7,
   "id": "v01_g07_special",
   "tier": "special",
   "label": "특별",
   "title": "오로라 음표 다리",
   "summary": "빛으로 만든 오로라 다리 덕분에 포포와 아기 펭귄들이 \"보물항까지 에스코트할게!\" 하며 합류를 약속한다. (10관문 피날레 합류!)",
   "bookLine": "세 박자 별빛등으로 얼어붙은 음표를 녹여 하늘에 오로라 음표 다리를 놓았다.",
   "grantFlag": "v01_aurora_bridge",
   "grantFlags": [
    "v01_ice_harmony",
    "v01_aurora_bridge"
   ]
  },
  {
   "gate": 8,
   "id": "v01_g08_normal",
   "tier": "normal",
   "label": "일반",
   "title": "느린 걸음의 지혜",
   "summary": "가짜 황금의 유혹을 넘기고 `고래 등 금메달`과 보물항 문고리를 챙겨 쉼터로 향한다.",
   "bookLine": "황금 군도에서 금빛 유혹을 지나쳐 아기 고래를 돕고 고래 등 금메달을 받았다.",
   "grantFlag": "v01_whale_hum",
   "grantFlags": [
    "v01_whale_hum"
   ]
  },
  {
   "gate": 8,
   "id": "v01_g08_hidden",
   "tier": "hidden",
   "label": "히든",
   "title": "황금보다 무거운 문고리",
   "summary": "보물 고래가 왜 노래를 멈추고 보물항에 숨어 있었는지(소리병이 터질까 봐 자기 몸으로 감싸려 했다는 사실)를 금돌에게 미리 듣는다!",
   "bookLine": "아기 고래 그림자 아래 숨은 보물 상자에서 보물항의 열쇠 구멍을 찾아냈다.",
   "grantFlag": "v01_whale_shadow_treasure",
   "grantFlags": [
    "v01_whale_hum",
    "v01_whale_shadow_treasure"
   ]
  },
  {
   "gate": 8,
   "id": "v01_g08_quirky",
   "tier": "quirky",
   "label": "엉뚱",
   "title": "황금 모래성 건축 대상",
   "summary": "보물 찾다가 금돌과 손발이 척척 맞아 역대급 황금 모래성을 지어 버렸다! 금돌이 건축상 기념으로 `고래 등 금메달`을 목에 걸어 줬다.",
   "bookLine": "금돌과 함께 거대한 황금 모래성을 완성하고 최고 건축상으로 고래 등 금메달을 받았다.",
   "grantFlag": "v01_sandcastle",
   "grantFlags": [
    "v01_whale_hum",
    "v01_sandcastle"
   ]
  },
  {
   "gate": 8,
   "id": "v01_g08_special",
   "tier": "special",
   "label": "특별",
   "title": "고래와 나눈 오래된 약속",
   "summary": "금돌이 \"보물 고래한테 내 안부도 꼭 전해 주게\"라며, 10관문에서 보물 고래의 마음을 단번에 열 비밀 암호를 건넨다.",
   "bookLine": "얼음 음표 귀마개로 아기 고래의 콧노래를 깨워 보물항까지 함께 가는 약속을 맺었다.",
   "grantFlag": "v01_whale_promise",
   "grantFlags": [
    "v01_whale_hum",
    "v01_whale_promise"
   ]
  },
  {
   "gate": 9,
   "id": "v01_g09_normal",
   "tier": "normal",
   "label": "일반",
   "title": "열 줄의 바다 악보",
   "summary": "편지 뒷면의 진심을 깨닫고 `꽃잎 찻잔`을 품에 안은 채 최후의 항해를 준비한다.",
   "bookLine": "고요한 쉼터에서 01~08관문의 소리를 열 줄 악보로 이어 붙이고 꽃잎 찻잔을 받았다.",
   "grantFlag": "v01_completed_score",
   "grantFlags": [
    "v01_completed_score"
   ]
  },
  {
   "gate": 9,
   "id": "v01_g09_hidden",
   "tier": "hidden",
   "label": "히든",
   "title": "돌아온 꽃잎 소리",
   "summary": "찻잔 속에서 사박— 하고 꽃잎 떨어지는 아주 작은 소리가 들린다. 소리병의 폭주를 멈출 열쇠가 '거대한 소리'가 아닌 '작은 진심'임을 확신한다.",
   "bookLine": "찻잔에 돌아온 꽃잎 소리와 함께 보물항의 숨은 수로 지도를 떠올렸다.",
   "grantFlag": "v01_returned_petal",
   "grantFlags": [
    "v01_completed_score",
    "v01_returned_petal"
   ]
  },
  {
   "gate": 9,
   "id": "v01_g09_quirky",
   "tier": "quirky",
   "label": "엉뚱",
   "title": "코코아 수염 명탐정",
   "summary": "진지하게 추리를 끝냈는데 거울을 보니 윗입술에 완벽한 코코아 수염이! 달보가 웃으며 찍어 준 폴라로이드 사진과 `꽃잎 찻잔`을 챙겼다.",
   "bookLine": "졸다가 코코아 거품 수염이 된 채 달보와 웃음 가득한 폴라로이드를 남겼다.",
   "grantFlag": "v01_cocoa_mustache",
   "grantFlags": [
    "v01_completed_score",
    "v01_cocoa_mustache"
   ]
  },
  {
   "gate": 9,
   "id": "v01_g09_special",
   "tier": "special",
   "label": "특별",
   "title": "아홉 문지기의 초대장",
   "summary": "수첩 마지막 장에 산호초 만부터 황금 군도까지 여덟 문지기가 보낸 응원의 한 줄이 반짝이며 떠오른다!",
   "bookLine": "꽃잎이 가지로 돌아오는 기적 속에 아홉 문지기의 초대장을 받아 들었다.",
   "grantFlag": "v01_nine_keepers_invite",
   "grantFlags": [
    "v01_completed_score",
    "v01_returned_petal",
    "v01_nine_keepers_invite"
   ]
  },
  {
   "gate": 10,
   "id": "v01_g10_normal",
   "tier": "normal",
   "label": "일반",
   "title": "별창문에 닿은 파도",
   "summary": "온 바다에 소리가 돌아왔다! 보물 고래 온이 `별빛 우편선 망토`와 대륙 열쇠 1 `별빛 소리병`을 건네며 첫 항해의 완주를 축복한다.",
   "bookLine": "전설의 보물항에서 별 모양 창문을 열고 바다의 목소리를 되돌려 별빛 우편선 망토를 받았다.",
   "grantFlag": "v01_starlight_tide",
   "grantFlags": [
    "v01_starlight_tide"
   ]
  },
  {
   "gate": 10,
   "id": "v01_g10_hidden",
   "tier": "hidden",
   "label": "히든",
   "title": "아홉 문지기의 대합창",
   "summary": "멀리서 갈매기 떼(03)·해적선의 축포(05)·세 박자 등대 불빛(06)·펭귄 행렬(07)이 보물항으로 동시에 모여든다! 아홉 문지기가 한 목소리로 부르는 생일 축하 합창이 밤바다를 가득 메운다.",
   "bookLine": "아홉 문지기가 보물항에 모여 부르는 생일 노래 대합창 속에 별빛 우편선 망토를 걸쳤다.",
   "grantFlag": "v01_nine_keepers_chorus",
   "grantFlags": [
    "v01_starlight_tide",
    "v01_nine_keepers_chorus"
   ]
  },
  {
   "gate": 10,
   "id": "v01_g10_quirky",
   "tier": "quirky",
   "label": "엉뚱",
   "title": "고래 등 위의 시끌벅적 생일 파티",
   "summary": "해적 선장의 호탕한 웃음소리와 펭귄들의 물보라가 뒤섞여, 보물 고래 등 위에서 온 바다 친구들과 밤새 춤추는 생일 파티가 열렸다!",
   "bookLine": "보물 고래 온의 등 위에서 온 바다 친구들과 밤새 생일 파티를 즐겼다.",
   "grantFlag": "v01_whale_birthday_party",
   "grantFlags": [
    "v01_starlight_tide",
    "v01_whale_birthday_party"
   ]
  },
  {
   "gate": 10,
   "id": "v01_g10_special",
   "tier": "special",
   "label": "특별",
   "title": "[2장 연결] 심해로 울린 첫 메아리",
   "summary": "되살아난 파도 소리의 가장 깊은 울림 한 줄기가 보물항 아래 칠흑 같은 바닷속으로 가라앉는다. 그 순간, 깊은 해저 바닥에서—**「딩동!」** 하고 백 년 동안 잠들어 있던 정체불명의 초인종이 울리며 제1성좌 2번 테마 `12 심해 탐험`의 문이 열린다!",
   "bookLine": "열 줄의 바다 악보가 심해까지 메아리쳐 백 년 잠든 해저 궁전의 초인종을 울렸다.",
   "grantFlag": "v01_deep_sea_echo",
   "grantFlags": [
    "v01_starlight_tide",
    "v01_nine_keepers_chorus",
    "v01_deep_sea_echo"
   ]
  }
 ],
 "themeEndings": [
  {
   "id": "v01_g10_normal",
   "tier": "normal",
   "label": "일반",
   "title": "별창문에 닿은 파도",
   "summary": "온 바다에 소리가 돌아왔다! 보물 고래 온이 `별빛 우편선 망토`와 대륙 열쇠 1 `별빛 소리병`을 건네며 첫 항해의 완주를 축복한다.",
   "bookLine": "전설의 보물항에서 별 모양 창문을 열고 바다의 목소리를 되돌려 별빛 우편선 망토를 받았다.",
   "grantFlag": "v01_starlight_tide"
  },
  {
   "id": "v01_g10_hidden",
   "tier": "hidden",
   "label": "히든",
   "title": "아홉 문지기의 대합창",
   "summary": "멀리서 갈매기 떼(03)·해적선의 축포(05)·세 박자 등대 불빛(06)·펭귄 행렬(07)이 보물항으로 동시에 모여든다! 아홉 문지기가 한 목소리로 부르는 생일 축하 합창이 밤바다를 가득 메운다.",
   "bookLine": "아홉 문지기가 보물항에 모여 부르는 생일 노래 대합창 속에 별빛 우편선 망토를 걸쳤다.",
   "grantFlag": "v01_nine_keepers_chorus"
  },
  {
   "id": "v01_g10_quirky",
   "tier": "quirky",
   "label": "엉뚱",
   "title": "고래 등 위의 시끌벅적 생일 파티",
   "summary": "해적 선장의 호탕한 웃음소리와 펭귄들의 물보라가 뒤섞여, 보물 고래 등 위에서 온 바다 친구들과 밤새 춤추는 생일 파티가 열렸다!",
   "bookLine": "보물 고래 온의 등 위에서 온 바다 친구들과 밤새 생일 파티를 즐겼다.",
   "grantFlag": "v01_whale_birthday_party"
  },
  {
   "id": "v01_g10_special",
   "tier": "special",
   "label": "특별",
   "title": "[2장 연결] 심해로 울린 첫 메아리",
   "summary": "되살아난 파도 소리의 가장 깊은 울림 한 줄기가 보물항 아래 칠흑 같은 바닷속으로 가라앉는다. 그 순간, 깊은 해저 바닥에서—**「딩동!」** 하고 백 년 동안 잠들어 있던 정체불명의 초인종이 울리며 제1성좌 2번 테마 `12 심해 탐험`의 문이 열린다!",
   "bookLine": "열 줄의 바다 악보가 심해까지 메아리쳐 백 년 잠든 해저 궁전의 초인종을 울렸다.",
   "grantFlag": "v01_deep_sea_echo"
  }
 ],
 "titles": [
  {
   "key": "starlight",
   "label": "별빛 항해사",
   "cond": "신뢰 4 이상 · 위험·비밀 거점 2곳 이상 성공",
   "line": "별빛처럼 길을 밝히며 바다의 목소리를 되찾은 항해사."
  },
  {
   "key": "storm",
   "label": "폭풍 항해사",
   "cond": "위험 거점 4곳 이상 성공",
   "line": "폭풍 앞에서도 물러서지 않고 비밀 길을 찾아낸 항해사."
  },
  {
   "key": "warm",
   "label": "따뜻한 항해사",
   "cond": "엉뚱 엔딩 3개 이상 · 해프닝 다수",
   "line": "웃음과 해프닝으로 온 바다를 따뜻하게 만든 항해사."
  },
  {
   "key": "first",
   "label": "첫 항해의 증인",
   "cond": "기본 완주",
   "line": "소리 잃은 바다를 건너 별 모양 창문까지 닿은 첫 항해의 증인."
  }
 ],
 "wounds": [
  {
   "key": "wet_cloak",
   "name": "젖은 망토",
   "line": "물보라에 흠뻑 젖었다. 다음 주사위마다 보정 −1."
  },
  {
   "key": "broken_oar",
   "name": "부러진 노",
   "line": "노 한 짝이 부러졌다. 다음 주사위마다 보정 −1."
  },
  {
   "key": "cotton_hat",
   "name": "솜털 투성이",
   "line": "온몸에 솜털이 붙었다. 다음 주사위마다 보정 −1."
  }
 ]
};

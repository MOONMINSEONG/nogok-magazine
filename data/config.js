/* =====================================================================
   사이트 설정 (config.js)
   ---------------------------------------------------------------------
   여기서 바꾸는 것
   1) 카테고리 이름  → 메뉴 · 카드 라벨 · 카테고리 페이지에 한 번에 반영
   2) 에디터 프로필 사진
   3) 상세 페이지 색 패널 색
   4) 첫 화면 인트로 (Nok Nok, 노곡)와 메인 목록
   5) 유튜브 영상, 푸터, ABOUT 글

   ⚠️ 글자는 "큰따옴표" 안에, 항목 끝에는 쉼표(,)
   ⚠️ [입력 필요] / [확인 필요] 는 화면에 형광펜으로 보여요. 채우면 사라집니다.
   ===================================================================== */

const CONFIG = {

  /* ---------- 1. 기본 정보 ---------- */
  site: {
    name: "노곡농산",
    wordmark: "노곡농산 ✳",          // 로고 파일이 없을 때 보이는 글자 로고
    logo: "images/logo/logo.svg",      // 밝은 바탕용 로고 (넣으면 글자 로고 대신 보임)
    logoLight: "images/logo/logo-white.svg", // 사진 위에 올라가는 흰색 로고 (없으면 logo 사용)
    tagline: "잘 먹는 일에도, 취향이 있으니까.",

    instagram: { label: "@[입력 필요]", url: "" },
    phone: "010-9900-2835",
    email: "[입력 필요]",
    address: "강원도 삼척시 노곡면 하반천길 29",
    business: [
      { label: "상호", value: "노곡농산" },
      { label: "대표자", value: "정의훈" },   // 녹음 받아쓰기에서 옮긴 이름이에요. 한 글자씩 확인해 주세요.
      { label: "사업자등록번호", value: "[입력 필요]" },
      { label: "통신판매업 신고번호", value: "[입력 필요]" }
    ],
    copyright: "© 2026 NOGOK FARM. All rights reserved."
  },

  /* ---------- 2. 카테고리 (5개) ----------
     id   : 아티클의 category 칸에 적는 번호표. 바꾸지 마세요.
     name : 화면에 보이는 이름 (카드 썸네일 왼쪽 아래 흰 글씨). 이것만 바꾸면 돼요.
     en   : 메뉴·카테고리 페이지에 작게 나오는 설명                    */
  categories: [
    { id: "noknok", name: "NOK NOK", en: "농가 이야기" },
    { id: "recipe", name: "RECIPE", en: "레시피" },
    { id: "wellbeing", name: "WELLBEING", en: "웰빙" },
    { id: "namul", name: "NAMUL", en: "나물" },
    { id: "food", name: "FOOD", en: "먹는 이야기" }
  ],

  /* ---------- 3. 에디터 ----------
     아티클의 editor 이름과 똑같이 적고, 프로필 사진(정사각형)을 넣어요.
     사진이 없으면 이름 첫 글자가 동그라미 안에 보여요.               */
  editors: {
    "에디터 A": { avatar: "images/editors/editor-a.jpg" },
    "에디터 B": { avatar: "images/editors/editor-b.jpg" }
  },

  /* ---------- 4. 색 ----------
     panels   : 상세 페이지 아래 MORE STORIES 바탕색 (첫 번째 색)
     types    : 상세 페이지 오른쪽 패널의 기본 색 (아티클에 color를 적으면 그 색이 우선)
     메인 목록 바탕의 형광 연두는 css/style.css 맨 위 --sprout 에서 바꿔요.        */
  colors: {
    panels: ["#ceff3b", "#d2d5cc"],
    types: {
      origin: "#ceff3b",
      story: "#b4e04c",
      legacy: "#d2d5cc",
      playlist: "#ceff3b",
      artwork: "#171916",
      pamphlet: "#ceff3b",
      course: "#171916",
      specimen: "#ceff3b",
      journey: "#171916",
      silk: "#171916",
      builder: "#ceff3b",
      sound: "#171916",
      scratch: "#d2d5cc",
      scrolly: "#171916",
      dial: "#ceff3b"
    }
  },

  /* ---------- 5. 글 종류 ----------
     아티클의 type 칸. 상세 페이지 본문 모양이 type에 따라 바뀌어요.
     메뉴의 CORNER에서 종류별로 모아 볼 수 있어요.                          */
  types: {
    story:    { name: "노곡 스토리",      en: "NOGOK STORY" },  // 일반 읽을거리 (새 본문 조각을 자유롭게 섞어 써요)
    origin:   { name: "면의 유래",        en: "NOODLE ORIGIN" },
    playlist: { name: "누들 플레이리스트", en: "NOODLE PLAYLIST" },
    legacy:   { name: "면 레거시",        en: "NOODLE LEGACY" },
    artwork:  { name: "면 아트워크",      en: "NOODLE ARTWORK" },
    pamphlet: { name: "매거진 팜플렛",    en: "MAGAZINE PAMPHLET" },
    course:   { name: "누들 로드",        en: "NOODLE ROAD" },  // 협업 식당 맛집 코스
    /* 인터랙티브 카드 (js/formats.js) */
    specimen: { name: "나물 도감",        en: "SPECIMEN" },        // 표본 카드 뒤집기
    journey:  { name: "한 그릇 여정",     en: "JOURNEY" },         // 가로로 흘러가는 스크롤 이야기
    silk:     { name: "누들 드로잉",      en: "NOODLE DRAWING" },  // 그리는 대로 면발이 흐르는 드로잉
    builder:  { name: "한 그릇 빌더",     en: "BOWL BUILDER" },    // 나만의 한 그릇 만들기
    sound:    { name: "후루룩 사운드",    en: "SLURP PAD" },       // 키보드 소리 놀이
    scratch:  { name: "긁어 보기",        en: "SCRATCH" },         // 스크래치 카드
    scrolly:  { name: "숫자 스토리",      en: "BY THE NUMBERS" },  // 스크롤하면 숫자가 움직이는 이야기
    dial:     { name: "계절 다이얼",      en: "SEASON DIAL" }      // 돌려 보는 1년 달력
  },

  /* 메인 목록: 2열 카드(오른쪽 열은 아래로 내려서 지그재그), 모바일은 1열. 최신 글이 맨 위 */
  feed: {
    perPage: 12            // 한 페이지에 카드 몇 개까지
  },

  /* ---------- 6. 첫 화면 인트로 "Nok Nok, 노곡" ----------
     처음 온 사람에게만 보여요. 한 번 들어가면(또는 "그냥 들어가기") 다음부터는 바로 목록이 나와요.
     image : 닫힌 시골집 나무 대문(또는 한옥 문살) 사진. 가로로 긴 사진(1920 × 1080) 추천.
             가운데를 기준으로 좌우 반씩 문짝이 돼요. 사진이 없으면 나무 문살 그림이 대신 나와요.   */
  intro: {
    show: true,
    title: "Nok Nok, 노곡",
    sub: "똑똑, 산나물 마을의 문을 두드려 보세요.",
    knocks: ["똑,", "똑."],
    image: "images/intro-door.jpg",
    skip: "그냥 들어가기"
  },

  /* ---------- 유튜브 영상 ----------
     아티클 본문의 { type: "youtube", key: "mukbang" } 자리에 들어갈 영상 ID.
     영상 주소 https://www.youtube.com/watch?v=abc123XYZ 에서 v= 뒤의 abc123XYZ 만 적어요.
     비워 두면 "영상 자리"로 보여요. ⚠️ 영상 주인이 퍼가기를 허용한 영상만 넣으세요.   */
  youtube: {
    mukbang: "Xq9zE4BW5N4"   // 떵개떵 — 시원하고 매콤한 불냉면과 고기왕만두 먹방
  },

  /* ---------- 7. 푸터 맺음말 ---------- */
  closing: {
    eyebrow: "GANGWON, KOREA — NOGOK FARM",
    title: "다음 한 끼도,\n취향껏.",
    button: "오늘의 한 그릇 고르기",
    link: "shop.html"
  },

  /* ---------- 8. ABOUT ---------- */
  about: {
    eyebrow: "A LETTER FROM NOGOK",
    title: "좋은 맛은,\n좋은 풍경에서.",
    image: "images/articles/farm.jpg",
    story: "미식가를 사로잡은 산채 면 요리",
    letter: [
      "강원도 청정 산나물인 눈개승마와 곤드레를 직접 가공해 면발에 담았습니다.",
      "삼척시 노곡면 하반천에서 나물 농사를 짓고, 그 나물로 냉면과 막국수를 만듭니다. 육수와 양념장까지 직접 만들어요.",
      "산나물을 꼭 나물 반찬으로만 먹을 필요는 없으니까요. 노곡은 지역의 재료와 새로운 식탁이 만나는 장면을 생각합니다."
    ],
    facts: [
      { label: "어디서", text: "강원도 삼척시 노곡면 하반천. 3천 평 정도 되는 밭에서 곤드레와 눈개승마를 길러요." },
      { label: "누가", text: "식품회사에서 30년 가까이 일하다 귀농한 정의훈 대표. 회사에 있을 때 연구하고 개발한 걸 가지고 내려왔어요." },
      { label: "무엇을", text: "곤드레 냉면과 곤드레 막국수로 시작해, 눈개승마 냉면을 나중에 개발했어요. 육수와 양념장도 직접 만들어요." },
      { label: "언제부터", text: "귀농한 지 15년쯤. 곤드레 붐이 한창이던 때예요." },
      { label: "어떻게", text: "겨울에 면을 만들어 냉동창고에 보관하고, 냉면이 나가는 5~8월에 택배로 보내요. 지금까지는 먹어본 사람들의 입소문으로 팔아 왔어요." },
      { label: "다음은", text: "어수리를 준비하고 있고, 친환경 농사를 알리고 싶어요. 친환경 인증 여부 [확인 필요]" }
    ],
    interview: {
      quote: "다른 사람들은 퇴직해서 놀고 있는데, 저는 아직까지 활발하게 움직이고 있습니다.",
      by: "노곡농산 대표 정의훈"
    }
  },

  /* ---------- 9. SHOP 안내 문구 ---------- */
  shopNote: "노곡 냉면은 5~8월에 나가요. 겨울에 만들어 냉동창고에 보관해 두었다가, 주문이 오면 택배로 보내드려요."
};

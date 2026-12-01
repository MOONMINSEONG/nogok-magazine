/* =====================================================================
   제품 (products.js) — 기존 노곡 사이트(netlify)의 상품 정보를 옮겨 왔어요.
   ---------------------------------------------------------------------
   id       : 영어·숫자·하이픈만. 아티클의 products 칸에 적으면 그 글 아래 구매 버튼이 생겨요.
   price    : 숫자로 쓰면 "12,000원"으로 표시. 비우면("") [입력 필요]
   unit     : 가격 옆 단위 (예: "2인분")
   link     : 구매 페이지 주소(스마트스토어 등). 비우면 버튼이 잠겨요.
   image    : images/products/ 폴더의 정사각형(1:1) 사진
   ===================================================================== */

const PRODUCTS = [
  {
    id: "seungma",
    name: "눈개승마 냉면",
    english: "SEUNGMA COLD NOODLES",
    tag: "새로운 취향",
    price: 12000,
    unit: "2인분",
    link: "",
    buyLabel: "",
    image: "images/products/seungma.jpg",
    desc: "눈개승마를 담아, 조금 다른 한 그릇.",
    story: "낯선 이름의 산나물을 친숙한 냉면으로 만나보세요. 강원도의 눈개승마를 가공해 면발에 담은 노곡농산의 냉면입니다."
  },
  {
    id: "gondre",
    name: "곤드레 냉면",
    english: "GONDRE COLD NOODLES",
    tag: "익숙함의 재발견",
    price: 12000,
    unit: "2인분",
    link: "",
    buyLabel: "",
    image: "images/products/gondre.jpg",
    desc: "곤드레의 은은한 향을 시원하게.",
    story: "밥 위에서 익숙했던 곤드레를 이번에는 냉면으로. 산나물의 은은한 향과 시원한 한 그릇을 함께 즐겨보세요."
  },
  {
    id: "gondre-makguksu",
    name: "곤드레 막국수",
    english: "GONDRE MAKGUKSU",
    tag: "노곡의 첫 번째",
    price: "",
    unit: "",
    link: "",
    buyLabel: "",
    image: "images/products/gondre-makguksu.jpg",
    desc: "곤드레 냉면과 함께 노곡이 가장 먼저 만든 면.",
    story: "노곡농산은 곤드레로 먼저 시작했어요. 곤드레 냉면, 곤드레 막국수, 그다음이 눈개승마 냉면이에요. 구성과 가격 [입력 필요]"
  },
  {
    id: "broth",
    name: "냉면 육수",
    english: "COLD NOODLE BROTH",
    tag: "한 그릇의 완성",
    price: 5000,
    unit: "2팩",
    link: "",
    buyLabel: "",
    image: "images/products/broth.jpg",
    desc: "마지막 한 모금까지, 시원한 마무리.",
    story: "좋아하는 면과 고명을 골랐다면, 이제 육수를 더할 차례. 냉면 한 그릇에 어울리는 깔끔하고 시원한 맛의 전용 육수입니다."
  }
];

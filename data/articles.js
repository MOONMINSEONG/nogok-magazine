/* =====================================================================
   아티클 (articles.js)  ← 글 추가·수정은 이 파일에서만
   ---------------------------------------------------------------------
   메인 = 2열 카드 목록 (최신 날짜가 맨 위, 모바일은 1열)
   → 새 글은 아래 형식으로 하나 추가하면 끝!

   [아티클 한 개]
   {
     id: "farm",              // 영어·숫자·하이픈. 겹치면 안 됨 (주소: article.html?id=farm)
     issue: 1,                // (선택) 예전 VOL 번호. 상세 페이지에 VOL.01처럼 붙어요
     type: "story",           // story | origin | playlist | legacy | artwork | pamphlet | course ...
     category: "noknok",      // noknok | recipe | wellbeing | namul | food (이름은 config.js)
     series: "LOCAL LIFE",    // 상세 페이지 제목 위 작은 영문 (선택)
     title: "제목",            // \n 을 넣으면 상세 페이지에서 줄바꿈
     subtitle: "부제목",
     date: "2026. 11. 25",    // YYYY. MM. DD
     editor: "에디터 A",       // config.js의 editors와 같은 이름
     thumbnail: "images/articles/field.jpg",  // 카드·커버·상세 공통 사진 (세로 4:5 추천)
     cover: "",               // (선택) 커버 자리·상세 왼쪽에 다른 사진을 쓰고 싶을 때
     color: "",               // (선택) 상세 페이지 오른쪽 패널 색
     featured: false,         // (예전 VOL 커버 표시. 지금 메인에서는 안 써요)
     products: [],            // 글 아래 구매 버튼. 예) ["gondre"]
     productsTitle: "",       // (선택) 구매 버튼 칸 제목. 비우면 "이 글에 나온 한 그릇"
     body: [ ...본문 조각... ]
   }

   [본문 조각]
   { type: "p", text: "문단. **굵게**, \n 줄바꿈" }
   { type: "h", text: "소제목" }
   { type: "img", src: "사진", caption: "설명", title: "작품명(전시용)" }
   { type: "quote", text: "인용구", by: "말한 사람" }
   { type: "slide", src: "사진", title: "큰 글씨", text: "작은 글씨" }   ← pamphlet

   [새 본문 조각] (어느 type의 글에서나 써요. 예시는 아래 A~E 글)
   { type: "farmer", text: "농부의 한마디", by: "말한 사람" }          ← 손글씨 인용 박스
   { type: "summary", lines: ["첫 줄", "둘째 줄", "셋째 줄"] }         ← 글 끝 "한 줄 요약"
   { type: "flip", title, cards: [{ name, en, tone, image, rows: [{ label, text }] }] }  ← 뒤집는 비교 카드
   { type: "recipe", title, serves, ingredients: [...], steps: [...], tips: [...], source }    ← 레시피
   { type: "sources", items: ["출처"] }                                 ← 출처 목록
   { type: "stretch", text: "큰 글씨", labels: ["입", "공중", "그릇"] }  ← 스크롤하면 면이 늘어나요 (labels: 1/n 점선, 선택)
   { type: "thirds", src: "사진", labels: ["입", "공중", "그릇"], caption } ← 사진 위 1/3 점선
   { type: "vote", id: "투표-이름", question, options: [{ id, label, note }] }  ← 이 브라우저에만 저장
   { type: "youtube", key: "mukbang", caption }                         ← 영상 ID는 config.js youtube
   { type: "stack", unit: "그릇", done: "아직 안 질림", steps: [{ title, text }], end: { title, text, button, link } }

   playlist 글은 side · tracks, artwork 글은 exhibition, course(맛집 코스) 글은 course · stops 칸이 더 있어요.
   ⚠️ 조각·아티클 사이에는 쉼표(,)
   ===================================================================== */

const ARTICLES = [

  /* ═════════════════════════════════════════════
     NOK NOK, 노곡 — 2026년 12월 새 글 (A~E)
     사진은 모두 images/articles/ 의 자리만 잡아 두었어요. 목록은 README "이미지 교체 목록"
     ═════════════════════════════════════════════ */

  /* NOK NOK — 매거진의 인사 "Nok Nok, 노곡으로 오세요"
     노곡 이야기는 config.js의 ABOUT(사장님 인터뷰)에서 옮겼어요.
     문 사진: 문화재청(현 국가유산청), 공공누리 제1유형 — 출처 표시 필수 (아래 sources · 사진 설명에 있어요) */
  {
    id: "nok-nok",
    type: "story",
    category: "noknok",
    series: "NOK NOK",
    title: "Nok Nok,\n노곡으로 오세요",
    subtitle: "똑똑, 산나물 마을의 문을 두드려 보세요.",
    date: "2026. 12. 01",
    editor: "에디터 B",
    thumbnail: "images/articles/nok-nok.jpg",
    cover: "",
    color: "",
    featured: false,
    products: ["gondre", "seungma", "gondre-makguksu"],
    body: [
      { type: "p", text: "똑똑. 문을 두드리는 소리를 영어로 knock knock이라고 하죠. 노곡의 영어 이름 Nogok과 소리가 닮아서, 이 매거진의 인사를 **Nok Nok, 노곡**으로 정했어요." },
      { type: "img", src: "images/articles/nok-nok-door.jpg", caption: "닫힌 한옥 문살 문 (사진: 문화재청, 공공누리 제1유형)" },
      { type: "h", text: "문 너머에는, 하반천의 나물 밭" },
      { type: "p", text: "문을 열면 강원도 삼척시 노곡면 하반천이에요. 3천 평 정도 되는 밭에서 곤드레와 눈개승마를 길러요." },
      { type: "h", text: "문을 연 사람" },
      { type: "p", text: "노곡농산 대표는 식품회사에서 30년 가까이 일하다 귀농했어요. 곤드레 붐이 한창이던 15년쯤 전이에요. 회사에서 연구하고 개발한 걸 가지고 내려와 곤드레 냉면과 곤드레 막국수를 만들었고, 눈개승마 냉면은 나중에 개발했어요." },
      { type: "h", text: "문 안의 일 년" },
      { type: "p", text: "봄에는 나물을 거둬요. 겨울에는 그 나물로 면을 만들어 냉동창고에 보관해요. 냉면이 나가는 5~8월이 되면 택배로 보내요. 지금까지는 먹어 본 사람들의 입소문으로 팔아 왔어요." },
      { type: "h", text: "그래서, 노곡으로 오세요" },
      { type: "p", text: "이 매거진은 노곡의 문을 두드리는 이야기들이에요. 나물이 왜 면이 되었는지, 한 그릇을 어떻게 먹으면 맛있는지, 삼척에서 곤드레를 따라 하루를 보내는 법까지. 마음이 가는 이야기부터 하나씩 두드려 보세요." },
      { type: "p", text: "직접 찾아오고 싶다면 미리 전화로 물어봐 주세요. 010-9900-2835 · 밭·작업장 방문 가능 여부 [확인 필요]" },
      { type: "farmer", text: "[입력 필요] 사장님께 직접 받은 한마디를 넣어 주세요.", by: "노곡농산 대표" },
      { type: "summary", lines: ["Nok Nok은 노곡(Nogok)과 노크(knock)를 합친 매거진의 인사.", "문 너머에는 하반천 3천 평의 곤드레·눈개승마 밭이 있다.", "봄엔 나물을 거두고, 겨울엔 면을 만들고, 여름엔 보낸다."] },
      { type: "sources", items: ["문 사진: 문화재청(현 국가유산청), \"Doors of Head House and Gwangamdang of Ori Lee Won-ik\" (2016), 공공누리 제1유형 · Wikimedia Commons"] }
    ]
  },

  /* A · NAMUL — 왜 냉면에 나물을 넣었을까 */
  {
    id: "why-namul",
    type: "origin",
    category: "namul",
    series: "WHY NAMUL",
    title: "왜 냉면에\n나물을 넣었을까",
    subtitle: "반찬으로만 먹기 아까웠던 산나물, 매일 먹는 면에 담았어요.",
    date: "2026. 12. 01",
    editor: "에디터 A",
    thumbnail: "images/articles/why-namul.jpg",
    cover: "",
    color: "",
    featured: false,
    products: ["gondre", "seungma"],
    body: [
      { type: "p", text: "노곡면 산자락에는 봄마다 곤드레와 눈개승마가 올라와요. 데쳐서 무치고, 밥에 얹고, 그렇게 반찬으로만 먹기엔 아까웠어요. 그래서 매일 먹는 면에 담았습니다." },
      { type: "img", src: "images/articles/seungma-plant.jpg", caption: "꽃이 핀 눈개승마. 나물로는 봄에 올라오는 어린순을 먹어요 (사진: Qwert1234, CC BY-SA 3.0 · Wikimedia Commons, 가로로 잘라 사용)" },
      { type: "h", text: "색 — 회색 냉면 옆에 두면 바로 보여요" },
      { type: "p", text: "곤드레면은 은은한 쑥빛 초록, 눈개승마면은 그보다 짙은 녹갈색이에요. 흔히 보던 회색 냉면과 나란히 두면 한눈에 구분돼요." },
      { type: "h", text: "향 — 육수를 부어도 남아요" },
      { type: "p", text: "곤드레는 구수하고 순한 풀향, 눈개승마는 고소한 향이 나요. 차가운 육수를 부어도 향이 쉽게 묻히지 않아요." },
      { type: "h", text: "맛 — 담백하거나, 감칠맛 있거나" },
      { type: "p", text: "곤드레면은 담백하고 깔끔해요. 눈개승마는 '고기 맛 나는 나물'이라고 불릴 만큼 감칠맛이 있어요." },
      { type: "h", text: "식감 — 부드럽게 씹히는 결" },
      { type: "p", text: "나물의 섬유질 덕분에 면에 부드럽게 씹히는 결이 생겨요. 한 젓가락 길게 들어 올려 보면 알 수 있어요." },
      { type: "farmer", text: "[입력 필요] 사장님께 직접 받은 한마디를 넣어 주세요.", by: "노곡농산 대표" },
      {
        type: "flip",
        title: "곤드레 vs 눈개승마",
        cards: [
          {
            name: "곤드레면", en: "GONDRE", tone: "#8fa86a", image: "images/articles/flip-gondre.jpg",
            rows: [
              { label: "맛", text: "담백하고 깔끔해요" },
              { label: "식감", text: "부드럽게 씹히는 결" },
              { label: "향", text: "구수하고 순한 풀향" },
              { label: "어울리는 육수", text: "간장 육수 · 노곡 냉면 육수" }
            ]
          },
          {
            name: "눈개승마면", en: "SEUNGMA", tone: "#5e5a36", image: "images/articles/flip-seungma.jpg",
            rows: [
              { label: "맛", text: "'고기 맛 나는 나물'이라 불릴 만한 감칠맛" },
              { label: "식감", text: "부드럽게 씹히는 결" },
              { label: "향", text: "고소한 향" },
              { label: "어울리는 육수", text: "식초를 조금 줄인 간장 육수 · 노곡 냉면 육수" }
            ]
          }
        ]
      },
      { type: "summary", lines: ["반찬으로만 먹기 아까운 산나물을 면에 담았다.", "곤드레는 쑥빛에 순한 풀향, 눈개승마는 녹갈색에 고소한 감칠맛.", "나물 섬유질 덕분에 부드럽게 씹히는 결이 생긴다."] },
      { type: "sources", items: [
        "비교 카드 곤드레 사진: Hyeon-Jeong Suk, CC BY 2.0 · Wikimedia Commons \"Gondre.jpg\" (정사각형으로 잘라 사용)",
        "비교 카드 눈개승마 사진: Qwert1234, CC BY-SA 3.0 · Wikimedia Commons \"Aruncus dioicus var. kamtschaticus 2.JPG\" (정사각형으로 잘라 사용, 같은 라이선스)"
      ] }
    ]
  },

  /* B · RECIPE — 간장 육수에 곤드레면 */
  {
    id: "soy-broth-gondre",
    type: "story",
    category: "recipe",
    series: "ONE BOWL RECIPE",
    title: "한 그릇 맛있게 먹는 법:\n백종원식 간장 육수에 곤드레면",
    subtitle: "집에 있는 진간장으로 차가운 육수를 만들어 나물 면에 부어요.",
    date: "2026. 12. 01",
    editor: "에디터 B",
    thumbnail: "images/articles/soy-broth-gondre.jpg",
    cover: "",
    color: "",
    featured: false,
    products: ["gondre", "seungma"],
    productsTitle: "이 면 먹어보기",
    body: [
      { type: "p", text: "냉면 육수가 똑 떨어진 날, 진간장 한 병이면 충분해요. 달고 짜고 새콤한 간장 육수는 곤드레면의 풀향과 잘 어울려요." },
      { type: "img", src: "images/articles/soy-broth-kakesoba.jpg", caption: "참고 사진: 맑은 간장 국물에 담은 국수 한 그릇 (사진: 毒島みるく, CC0 · Wikimedia Commons)" },
      {
        type: "recipe",
        title: "간장 육수 곤드레면",
        serves: "2인분",
        ingredients: [
          "노곡농산 곤드레면 또는 눈개승마면 2인분",
          "물 500ml",
          "진간장 100g",
          "황설탕 35g",
          "맛술 30g",
          "식초 30g",
          "대파·청양고추 약간",
          "참기름",
          "얼음"
        ],
        steps: [
          "물 한 국자와 진간장, 황설탕, 맛술을 넣고 한 번 끓여요.",
          "남은 물을 섞고 냉장고에서 차게 식혀요.",
          "식초를 넣어요.",
          "면은 포장지에 적힌 시간대로 삶아 찬물에 비벼 헹궈요.",
          "그릇에 면과 얼음을 담고 육수를 부어요.",
          "대파와 청양고추를 올리고 참기름을 둘러요."
        ],
        tips: [
          "곤드레면은 간장 육수와 풀향이 잘 맞아요.",
          "눈개승마면이라면 식초를 조금 줄여도 좋아요."
        ],
        source: "백종원 '백종원의 요리비책' 간장냉국수 레시피를 응용"
      },
      { type: "summary", lines: ["진간장·황설탕·맛술을 한 번 끓이고, 물을 섞어 차게 식힌다.", "식초는 식힌 뒤에, 면은 찬물에 비벼 헹군다.", "곤드레면엔 그대로, 눈개승마면엔 식초를 조금 덜."] }
    ]
  },

  /* C · WELLBEING — 냉면으로 웰빙 챙기기
     ⚠️ 효능은 "~로 알려져 있다"까지만. 병을 막거나 고친다는 표현은 쓰지 마세요.
     웰빙 정의: WHO 헌장, Dodge 외(2012), Block 외(2011). 출처는 글 맨 아래 sources 칸 */
  {
    id: "wellbeing-naengmyeon",
    type: "story",
    category: "wellbeing",
    series: "LIGHT BOWL",
    title: "냉면으로\n웰빙 챙기기",
    subtitle: "웰빙은 몸과 마음, 관계의 균형. 냉면 한 그릇으로 그 균형을 맞춰 봐요.",
    date: "2026. 11. 30",
    editor: "에디터 A",
    thumbnail: "images/articles/wellbeing-bowl.jpg",
    cover: "",
    color: "",
    featured: false,
    products: ["gondre", "seungma"],
    body: [
      { type: "p", text: "웰빙이라고 하면 샐러드나 저염식부터 떠오르죠. 그런데 연구자들이 말하는 웰빙은 조금 더 넓어요. 냉면 이야기를 하기 전에, 웰빙이 뭔지부터 짧게 짚고 갈게요." },
      { type: "h", text: "웰빙이란?" },
      { type: "p", text: "세계보건기구(WHO) 헌장은 건강을 병이 없는 상태가 아니라 **신체적·정신적·사회적으로 온전히 좋은 상태**로 봐요. 웰빙은 이 세 가지를 함께 보는 말이에요." },
      { type: "p", text: "영국 연구진(Dodge 외, 2012)은 웰빙을 **내가 가진 자원과 내가 마주한 도전 사이의 균형점**으로 정의했어요. 자원도 도전도 몸, 마음, 관계 세 갈래예요. 도전이 자원보다 커지면 시소가 기울고, 자원을 채우면 다시 균형을 찾아요. 한 번 맞추면 끝나는 상태가 아니라 계속 맞춰 가는 상태라는 뜻이에요." },
      { type: "p", text: "음식에 대해서는 마케팅·공중보건 연구자들(Block 외, 2011)이 **음식 웰빙(food well-being)**이라는 개념을 내놓았어요. 음식과 맺는 **긍정적인 신체적·심리적·정서적·사회적 관계**라는 뜻이에요. 무엇을 참고 줄일지에만 집중하던 시선을, 음식이 삶 전체에서 하는 역할로 넓히자는 제안이에요." },
      { type: "quote", text: "영양소 한 접시를 먹으려고 식탁에 앉는 사람은 없다. 사람들은 몸의 영양과 함께 마음의 영양, 곧 위안과 즐거움, 사랑과 공동체를 찾는다.", by: "Block 외 (2011), 에디터 번역" },
      { type: "p", text: "그러니까 냉면으로 웰빙을 챙긴다는 건, 한 그릇 안에서 **몸**과 **마음**과 **관계**의 균형을 맞추는 일이에요. 하나씩 볼게요." },
      { type: "h", text: "몸 — 나물 한 줌, 고명 세 가지" },
      { type: "p", text: "곤드레는 식이섬유와 무기질이 들어 있는 산나물로 알려져 있고, 곤드레의 일반성분과 무기질 함량을 분석한 연구도 있어요(Lee 외, 2014). 노곡의 곤드레면에는 이 곤드레가 들어가요." },
      { type: "p", text: "여기에 채 썬 오이, 삶은 달걀 반 개, 새콤한 무절임을 올려 보세요. 채소와 단백질 고명이 더해지면 면만 먹을 때보다 한 그릇이 든든해져요." },
      { type: "img", src: "images/articles/wellbeing-jinju-naengmyeon.jpg", caption: "오이, 무, 달걀지단 등 고명을 푸짐하게 올린 진주식 비빔냉면 (참고 사진: chomjong, CC BY 2.0 · Wikimedia Commons)" },
      { type: "h", text: "알고 먹기 — 육수는 면을 적실 만큼만" },
      { type: "p", text: "음식 웰빙 연구에서는 **푸드 리터러시**도 중요하게 봐요. 영양 정보를 아는 데서 그치지 않고, 그 정보를 실제 식사 선택에 쓰는 힘이에요." },
      { type: "p", text: "냉면에서 꼭 알아 둘 정보는 나트륨이에요. 한국소비자원이 시판 간편식 냉면 10개 제품을 조사했더니 물냉면 1인분의 나트륨은 평균 1,999mg이었고, 그중 평균 83%가 육수에서 나왔어요. WHO는 성인 하루 나트륨 섭취를 2,000mg 미만으로 권고해요." },
      { type: "p", text: "그래서 육수는 면을 적실 만큼만 먹고 남기는 걸 권해요. 집에서 드실 땐 포장지의 영양성분표에서 나트륨도 한 번 확인해 보세요." },
      { type: "h", text: "마음 — 맛있게 먹는 즐거움도 웰빙" },
      { type: "p", text: "음식 웰빙 연구는 음식에서 얻는 **즐거움**을 이해하는 것도 중요하다고 말해요. 참고 줄이기만 하는 식사는 오래가지 못하니까요." },
      { type: "p", text: "차가운 육수 한 모금, 곤드레의 순한 풀향, 눈개승마의 고소한 향. 이번 한 그릇은 칼로리를 세기보다 맛을 느끼면서 드셔 보세요." },
      { type: "h", text: "관계와 계절 — 같이 먹는 한 그릇, 일 년 내내 제철 나물" },
      { type: "p", text: "음식은 혼자만의 일이 아니에요. 누구와, 어디서 온 재료로 먹는지도 음식 웰빙의 한 부분이에요(Block 외, 2011)." },
      { type: "p", text: "곤드레와 눈개승마는 봄에 노곡면 밭에서 나는 나물이에요. 봄 나물을 면으로 만들어 두었으니, 한여름에 가족과 둘러앉아 먹는 냉면 한 그릇에도 봄의 나물이 들어가요." },
      { type: "h", text: "균형 — 한 끼로 완벽해지지 않아도 돼요" },
      { type: "p", text: "웰빙이 시소 같은 균형이라면, 한 그릇이 완벽할 필요는 없어요. 오늘 육수를 조금 더 마셨다면 다음 끼니를 가볍게 하면 되고, 나물 고명을 한 줌 더 올리면 되니까요. 냉면 한 그릇도 그 균형을 맞추는 한 끼가 될 수 있어요." },
      { type: "farmer", text: "[입력 필요] 사장님께 직접 받은 한마디를 넣어 주세요.", by: "노곡농산 대표" },
      { type: "summary", lines: ["웰빙은 몸·마음·관계의 자원과 도전 사이에서 맞춰 가는 균형이다.", "몸은 나물과 고명으로 채우고, 나트륨이 몰린 육수는 면을 적실 만큼만.", "맛있게, 함께 먹는 즐거움도 음식 웰빙의 일부다."] },
      { type: "sources", items: [
        "세계보건기구(WHO) 헌장, 1946년 채택·1948년 발효. who.int/about/governance/constitution",
        "Dodge, R., Daly, A. P., Huyton, J., & Sanders, L. D. (2012). The challenge of defining wellbeing. International Journal of Wellbeing, 2(3), 222–235. doi:10.5502/ijw.v2i3.4",
        "Block, L. G. 외 (2011). From Nutrients to Nurturance: A Conceptual Introduction to Food Well-Being. Journal of Public Policy & Marketing, 30(1), 5–13. doi:10.1509/jppm.30.1.5",
        "Lee 외 (2014). Nutritional Components and Physiological Activities of Cirsium setidens Nakai. 한국식품영양과학회지, 43(6), 791–798. doi:10.3746/jkfn.2014.43.6.791",
        "WHO (2012). Guideline: Sodium intake for adults and children.",
        "한국소비자원, 시판 간편식 냉면 10개 제품 나트륨 조사 (세계일보 2026. 5. 31. 보도 기준)"
      ] }
    ]
  },

  /* D · FOOD — 냉면 면치기 */
  {
    id: "slurp-in-one",
    type: "story",
    category: "food",
    series: "HOW TO SLURP",
    title: "곤드레면, 끊지 말고\n한 번에 — 냉면 면치기",
    subtitle: "입안 1/3, 공중 1/3, 그릇 속 1/3. 후루룩, 길게.",
    date: "2026. 11. 30",
    editor: "에디터 B",
    thumbnail: "images/articles/slurp-in-one.jpg",
    cover: "",
    color: "",
    featured: false,
    products: ["gondre", "seungma"],
    body: [
      { type: "p", text: "면치기는 면을 끊지 않고 길게 빨아들이며 먹는 방법이에요. 면과 육수가 함께 들어오면서 입안에 향이 퍼져요." },
      { type: "h", text: "1/3 법칙" },
      { type: "p", text: "SBS '3대 천왕'에서 백종원이 소개한 '1/3 법칙'이 있어요. 면을 집어 올렸을 때 입안에 1/3, 공중에 1/3, 그릇 속에 1/3. 이 비율이면 끊기지 않고 끝까지 이어져요." },
      { type: "stretch", text: "끊지 말고,\n길게.", labels: ["입", "공중", "그릇"] },
      { type: "h", text: "나물 면이 면치기에 좋은 이유" },
      { type: "p", text: "곤드레면은 부드럽게 끊겨서 마지막이 깔끔해요. 눈개승마면은 빨아들일 때 고소한 향이 올라와요. 그리고 초록빛이라 사진에 예쁘게 나와요." },
      { type: "h", text: "잘하는 법" },
      { type: "p", text: "**1. 한 입 분량만 집기** — 욕심내면 중간에 끊겨요.\n**2. 그릇을 입 가까이** — 육수가 튀지 않아요.\n**3. 후루룩** — 망설이지 말고 한 번에.\n**4. 끝은 그릇 위에서 끊기** — 남은 면은 그릇으로." },
      { type: "p", text: "소리가 불편한 사람도 있으니 상황에 맞게 먹어요. 가위로 잘라 먹어도 괜찮아요. 맛있게 먹는 게 먼저예요." },
      { type: "vote", id: "slurp-style", question: "나의 면치기 스타일은?", options: [
        { id: "cut", label: "끊어 먹기", note: "한 입씩, 단정하게" },
        { id: "slurp", label: "면치기", note: "후루룩, 한 번에" },
        { id: "scissors", label: "가위파", note: "일단 자르고 시작" }
      ] },
      { type: "p", text: "끊지 말고, 길게. 노곡의 봄을 한 번에 들이마시세요." },
      { type: "summary", lines: ["면치기는 면과 육수를 함께 길게 빨아들이는 방법.", "입안 1/3, 공중 1/3, 그릇 속 1/3.", "소리가 불편한 자리라면 끊어 먹거나 가위로 잘라도 괜찮다."] }
    ]
  },

  /* E · FOOD — 몇 그릇을 먹어도, 냉면은 냉면
     ⚠️ 유튜버 사진은 넣지 않아요. 영상은 config.js → youtube.mukbang 에 영상 ID만 넣으면 공식 임베드로 나와요. */
  {
    id: "bowl-after-bowl",
    type: "story",
    category: "food",
    series: "ONE MORE BOWL",
    title: "몇 그릇을 먹어도,\n냉면은 냉면",
    subtitle: "차갑고, 새콤하고, 바꿔 먹을 수 있어서. 냉면이 질리지 않는 이유.",
    date: "2026. 11. 29",
    editor: "에디터 A",
    thumbnail: "images/articles/bowl-after-bowl.jpg",
    cover: "",
    color: "",
    featured: false,
    products: ["gondre", "seungma", "broth"],
    body: [
      { type: "p", text: "먹방 유튜버들은 냉면을 몇 그릇씩 쌓아 두고도 끝까지 맛있게 먹어요. 보는 사람도 궁금해져요. 왜 냉면은 질리지 않을까요?" },
      { type: "youtube", key: "mukbang", caption: "영상 출처: YouTube 떵개떵 채널" },
      {
        type: "stack",
        unit: "그릇",
        done: "아직 안 질림",
        steps: [
          { title: "나물 향이 그릇마다 달라요", text: "곤드레의 풀향, 눈개승마의 고소한 향. 같은 냉면이라도 그릇마다 느낌이 달라요." },
          { title: "차가운 온도가 입을 리셋해요", text: "한 젓가락 먹을 때마다 차가운 육수가 입안을 개운하게 정리해 줘요." },
          { title: "식초 산미가 다음 젓가락을 불러요", text: "새콤한 맛이 입맛을 다시 깨워요." },
          { title: "물냉면과 비빔냉면을 오가요", text: "시원한 물냉면, 매콤한 비빔냉면. 번갈아 먹으면 맛이 바뀌어요." }
        ],
        end: { title: "당신은 몇 그릇까지?", text: "곤드레 한 그릇, 눈개승마 한 그릇. 일단 두 그릇부터 시작해 볼까요.", button: "한 그릇 고르기", link: "shop.html" }
      },
      { type: "quote", text: "[입력 필요] 에디터 한마디", by: "에디터 A" },
      { type: "summary", lines: ["차가운 온도가 입을 개운하게 리셋한다.", "식초 산미, 물냉·비냉 오가기로 맛이 계속 바뀐다.", "나물 향 덕분에 그릇마다 느낌이 다르다."] }
    ]
  },

  /* ═════════════════════════════════════════════
     VOL.03 — 삼척 누들 로드
     ═════════════════════════════════════════════ */

  /* 커버 · 누들 로드 (삼척 곤드레 코스)
     ⚠️ 식당 정보는 2026년 11월 온라인 정보(카카오맵·테이블링·다이닝코드 등) 기준이에요.
        올리기 전에 가게에 영업시간·가격을 확인하고, 소개해도 되는지 허락을 받아 주세요.
     · pending: true  → "확인 중" 표시 (아직 이름을 모르는 가게)
     · example: true  → "예시" 표시
     · map            → 지도 링크 (카카오맵 주소를 그대로 붙여 넣으면 돼요)
     · source         → 정보 출처 (작게 표시돼요)                                        */
  {
    id: "noodle-road",
    issue: 3,
    type: "course",
    category: "food",
    series: "GONDRE ROAD · SAMCHEOK",
    title: "노곡 밭에서,\n삼척 곤드레 한 바퀴.",
    subtitle: "곤드레 밭에서 출발해 곤드레 냉면, 곤드레 만두, 곤드레 정식까지. 삼척에서 곤드레를 맛보는 하루 코스.",
    date: "2026. 11. 29",
    editor: "에디터 B",
    thumbnail: "images/articles/hero.jpg",
    cover: "",
    color: "",
    featured: true,
    products: ["gondre", "seungma", "gondre-makguksu"],
    course: {
      area: "강원도 삼척 (노곡면 → 바닷가 → 시내)",
      season: "5~8월 (냉면이 맛있는 계절)",
      move: "자동차 추천 [확인 필요]",
      notice: "식당 정보는 2026년 11월 온라인 정보 기준이에요. 영업시간·가격은 바뀔 수 있고, 겨울에는 냉면을 쉬는 집도 있어서 방문 전에 꼭 전화로 확인해 주세요. 노곡농산 면을 쓰는지는 가게마다 확인 중이에요."
    },
    body: [
      { type: "p", text: "곤드레는 노곡농산에서 가장 먼저 면이 된 나물이에요. 그 곤드레를 따라 삼척을 한 바퀴 돌아봤어요." },
      { type: "p", text: "출발은 곤드레가 자라는 하반천의 밭. 점심은 같은 노곡면에서 곤드레 냉면, 오후엔 바닷가에서 곤드레 고기만두, 저녁은 시내에서 곤드레 정식 한 상으로 마무리해요." }
    ],
    stops: [
      {
        time: "10:30", step: "START", line: "곤드레가 자라는 밭에서 출발", name: "노곡농산",
        concept: "곤드레·눈개승마 밭과 면 작업장",
        image: "images/articles/field.jpg",
        desc: "삼척시 노곡면 하반천, 3천 평 정도 되는 밭에서 곤드레와 눈개승마를 길러요. 겨울에는 이 나물로 면을 뽑아 냉동창고에 보관해 두었다가, 냉면이 나가는 5~8월에 택배로 보내요.",
        menu: [{ name: "곤드레 냉면" }, { name: "곤드레 막국수" }, { name: "눈개승마 냉면" }],
        address: "강원도 삼척시 노곡면 하반천길 29", hours: "방문 가능 여부 [확인 필요]", phone: "010-9900-2835",
        map: "https://map.kakao.com/link/search/삼척시 노곡면 하반천길 29",
        tip: "밭이나 작업장을 구경할 수 있는지는 미리 전화로 물어보세요. [확인 필요]"
      },
      {
        time: "12:00", step: "LUNCH", line: "곤드레 가루로 반죽한 면, 곤드레 냉면 한 그릇", name: "쉼터식당",
        concept: "곤드레냉면·곤드레막국수를 전문으로 하는 노곡면 식당",
        image: "images/articles/swimteo-sikdang.jpg",
        imageNote: "가게 허락을 받고 찍은 사진을 넣어 주세요",
        desc: "밭에서 나와 같은 노곡면 안에서 점심을 먹어요. 곤드레 분말을 넣어 반죽한 탱글탱글한 면으로 곤드레냉면과 곤드레막국수를 내는 집이에요. 면이 부족하다면 곤드레밥이나 백숙도 있어요.",
        menu: [
          { name: "곤드레냉면", noodle: "곤드레 분말 반죽 면" },
          { name: "곤드레막국수", noodle: "곤드레 분말 반죽 면" },
          { name: "곤드레밥" },
          { name: "백숙" }
        ],
        address: "강원 삼척시 노곡면 미근로 866 (노곡면 복지회관 인근)", hours: "매일 10:00~20:00 [확인 필요]", phone: "[확인 필요]",
        map: "https://map.kakao.com/link/search/삼척시 노곡면 미근로 866",
        source: "제공 자료 · 카카오맵 위치 (2026년 11월 확인)",
        tip: "겨울이나 방문 시기에 따라 냉면 메뉴를 쉬기도 해요. 가기 전에 꼭 전화로 확인하세요. 메뉴 가격과 노곡농산 면을 쓰는지는 [확인 필요]"
      },
      {
        time: "14:00", step: "SNACK", line: "바닷가에서, 곤드레 고기만두", name: "오시기식당",
        concept: "쏠비치 삼척 근처, 곤드레 고기만두와 물회를 내는 바닷가 식당",
        image: "images/articles/osigi-sikdang.jpg",
        imageNote: "가게 허락을 받고 찍은 사진을 넣어 주세요",
        desc: "냉면은 없지만, 곤드레를 만두소로 만날 수 있는 집이에요. 바다 쪽으로 넘어가 곤드레 고기만두와 메밀전을 간식처럼 나눠 먹어요. 배가 아직 든든하다면 전복물회로 바다 맛을 한 번 더.",
        menu: [
          { name: "곤드레 고기만두 (6개)", price: "5,000원" },
          { name: "메밀전", price: "[확인 필요]" },
          { name: "전복물회", price: "18,000원" },
          { name: "전복꼬막비빔밥", price: "16,000원" }
        ],
        address: "강원 삼척시 새천년도로 601-59 1층", hours: "09:30~20:20 (브레이크 15:00~16:30) · 수요일 휴무", phone: "0507-1346-1871",
        map: "https://place.map.kakao.com/1215518086",
        source: "카카오맵·다이닝코드·방문 후기 (2026년 11월 확인)",
        tip: "15:00~16:30은 브레이크 타임이에요. 그 전에 도착하거나 16:30 이후로 맞춰 가세요. 안내처마다 영업시간이 조금씩 달라서 [확인 필요]"
      },
      {
        time: "18:00", step: "DINNER", line: "이름부터 곤드레, 곤드레 정식 한 상", name: "곤드레식당",
        concept: "곤드레 정식과 생선구이를 내는 삼척 시내 한식집",
        image: "images/articles/gondre-sikdang.jpg",
        imageNote: "가게 허락을 받고 찍은 사진을 넣어 주세요",
        desc: "가게 이름부터 곤드레인 집이에요. 냉면 대신 정갈한 곤드레 정식이 대표 메뉴이고, 생선구이나 가자미회, 대게탕처럼 동해 쪽 메뉴도 함께 내요. 하루 코스의 마지막 한 상으로 딱이에요.",
        menu: [
          { name: "곤드레정식", price: "8,000원" },
          { name: "생선구이 (중)", price: "30,000원" },
          { name: "가자미회 (중)", price: "20,000원" },
          { name: "대게탕 (중)", price: "30,000원" }
        ],
        address: "강원 삼척시 봉황로 117 1층 (당저동 7-8)", hours: "매일 11:00~21:00 [확인 필요 — 12:00~19:00으로 안내된 곳도 있어요]", phone: "033-574-7585",
        map: "https://place.map.kakao.com/9651479",
        source: "제공 자료 · 카카오맵·테이블링·다이닝코드 (2026년 11월 확인)",
        tip: "저녁 늦게 가면 문을 닫았을 수도 있어요. 출발 전에 전화로 영업시간을 물어보세요. 노곡농산 곤드레를 쓰는지는 [확인 필요]"
      }
    ],
    /* 코스에 넣진 않았지만 같이 가 볼 만한 곳 */
    extras: {
      title: "삼척에서 곤드레 한 그릇 더",
      items: [
        {
          name: "뜰애", line: "곤드레돌솥밥정식이 있는 한식집",
          menu: "곤드레돌솥밥정식 [가격 확인 필요] · 홍합밥정식 18,000원",
          address: "강원 삼척시 갈천동 [상세 주소 확인 필요]", hours: "매일 10:00~16:00, 월요일 휴무",
          source: "핫식신 (2026년 11월 확인)"
        },
        {
          name: "골말식당", line: "곤드레밥과 산채비빔밥이 있는 신기면 식당",
          menu: "곤드레밥 10,000원 · 산채비빔밥 10,000원 · 감자전 6,000원",
          address: "강원 삼척시 신기면 환선로 868-5", hours: "일요일 휴무 · 영업시간 [확인 필요]",
          source: "다이닝코드·카카오맵 (2026년 11월 확인)"
        }
      ]
    }
  },

  /* 코너 1 · 긁어 보기 (type: "scratch") — 은박을 긁으면 다음 주인공이 나와요
     body = 긁기 전에 보이는 글 / reveal = 긁은 뒤에 나오는 글 */
  {
    id: "eosuri",
    issue: 3,
    type: "scratch",
    category: "namul",
    series: "NEXT INGREDIENT",
    title: "다음 주인공,\n긁어서 확인하세요.",
    subtitle: "곤드레, 눈개승마 다음으로 노곡이 준비하고 있는 산나물. 은박 아래에 있어요.",
    date: "2026. 11. 29",
    editor: "에디터 A",
    thumbnail: "images/articles/cover-scratch.jpg",
    cover: "",
    color: "",
    featured: false,
    products: [],
    body: [
      { type: "p", text: "곤드레, 눈개승마 다음으로 노곡농산이 준비하고 있는 산나물이 있어요. 정의훈 대표가 \"아주 상긋하고 향이 좋다\"고 소개한 나물이에요. 이름은 은박 아래에." }
    ],
    scratch: {
      title: "다음 주인공은?",
      hint: "마우스나 손가락으로 은박을 긁어 보세요. 절반쯤 긁으면 열려요.",
      cover: "여기를 긁어 보세요",
      kicker: "NEXT INGREDIENT",
      name: "어수리",
      latin: "Heracleum moellendorffii",
      line: "임금님 수라상에도 올랐다는 나물",
      drawing: "eosuri"
    },
    reveal: [
      { type: "h", text: "이름에 담긴 이야기" },
      { type: "p", text: "어수리는 깊은 산에서 자라는 미나리과의 산나물이에요. 수라상에 올라가는 귀한 나물이어서 어수리라는 이름이 붙었다고 전해져요." },
      { type: "quote", text: "임금님 수라상에도 올라갔다는 나물인데, 아주 상긋하고 향이 좋습니다.", by: "노곡농산 정의훈 대표" },
      { type: "img", src: "images/articles/eosuri.jpg", caption: "어수리 사진 자리" },
      { type: "h", text: "어떻게 먹을까" },
      { type: "p", text: "특유의 향과 산뜻한 맛 덕분에 생잎은 고기와 함께 쌈으로, 데쳐서는 나물로 먹어요. 뿌리는 '왕삼'이라는 별칭이 있을 만큼 귀하게 여겨진대요." },
      { type: "p", text: "어수리를 어떤 제품으로 만날 수 있을지는 [확인 필요 — 출시 시기·제품 형태]" }
    ]
  },

  /* 코너 2 · 숫자 스토리 (type: "scrolly") — 스크롤하면 숫자가 올라가고 그림이 바뀌어요
     steps 하나 = 화면 하나. value(숫자) 또는 big(글자), viz: ticks | field | months | leaves | ripple */
  {
    id: "nogok-numbers",
    issue: 3,
    type: "scrolly",
    category: "noknok",
    series: "BY THE NUMBERS",
    title: "숫자로 보는,\n노곡농산.",
    subtitle: "30년, 15년, 3천 평, 4개월. 스크롤을 내리면 숫자가 움직여요.",
    date: "2026. 11. 29",
    editor: "에디터 A",
    thumbnail: "images/articles/cover-scrolly.jpg",
    cover: "images/articles/field.jpg",
    color: "",
    featured: false,
    products: ["gondre", "seungma"],
    body: [
      { type: "p", text: "정의훈 대표 인터뷰에서 들은 숫자들을 모았어요. 천천히 스크롤해 보세요." }
    ],
    steps: [
      { kicker: "식품공장에서 보낸 시간", value: 30, unit: "년", label: "30년, 면 만드는 일", viz: "ticks", total: 45, base: 0, lit: 30, legend: "한 칸 = 1년",
        text: "대표는 식품공장에서 30년 가까이 일했어요. 면 만드는 데는 \"도가 텄다\"고 할 만큼요. 곤드레 면도 그때 연구해 둔 거래요." },
      { kicker: "귀농한 지", value: 15, unit: "년", label: "15년 전, 곤드레 붐", viz: "ticks", total: 45, base: 30, lit: 15, legend: "흰색 = 공장 30년 · 라임 = 귀농 15년",
        text: "귀농한 지는 15년쯤. 곤드레 붐이 한창이던 때, 퇴직하면 시골에서 농사도 짓고 이런 것도 해 보자던 생각을 그대로 옮겼어요." },
      { kicker: "하반천 밭 넓이", value: 3000, unit: "평", label: "3천 평의 초록", viz: "field", ratio: 1.39, legend: "흰 선 = 표준 축구장 2개 · 라임 = 노곡 밭",
        text: "하반천에 있는 밭은 3천 평 정도예요. 약 9,900㎡, 표준 축구장(105×68m)으로 치면 1.4개쯤.", note: "1평 = 약 3.3㎡로 계산했어요." },
      { kicker: "냉면이 나가는 기간", value: 4, unit: "개월", label: "5, 6, 7, 8월", viz: "months", months: [5, 6, 7, 8], dim: [12, 1, 2], legend: "라임 = 냉면이 나가는 달 · 점선 = 겨울, 면 작업 철",
        text: "냉면이 나가는 시기는 1년에 4개월 남짓. 그때 나갈 물량은 겨울철에 미리 만들어 냉동창고에 둬요." },
      { kicker: "노곡의 산나물", value: 3, unit: "가지", label: "2 + 1", viz: "leaves", names: ["곤드레", "눈개승마", "어수리"], lit: 2,
        text: "곤드레가 먼저, 눈개승마는 그다음. 그리고 지금은 어수리를 준비하고 있어요." },
      { kicker: "어떻게 팔았냐면", big: "입소문", unit: "", label: "먹어 본 사람들이 낸 소문", viz: "ripple", legend: "다음 소문은 당신 차례.",
        text: "컴퓨터는 하나도 할 줄 모른다는 대표. 지금까지는 먹어 본 사람들이 자꾸 입소문을 내서 팔았대요. 이 매거진도 그 소문을 조금 더 멀리 보내려고 만들었어요." }
    ]
  },

  /* 코너 3 · 면 레거시 (사장님 인터뷰) */
  {
    id: "farmer-interview",
    issue: 3,
    type: "legacy",
    category: "noknok",
    series: "INTERVIEW",
    title: "30년 공장에서,\n15년 밭으로.",
    subtitle: "삼척 노곡면 하반천, 산나물로 면을 뽑는 노곡농산 정의훈 대표 이야기.",
    date: "2026. 11. 29",
    editor: "에디터 A",
    thumbnail: "images/articles/farmer.jpg",
    cover: "",
    color: "",
    featured: false,
    products: ["gondre", "gondre-makguksu", "seungma", "broth"],
    body: [
      { type: "p", text: "삼척시 노곡면 하반천. 이곳에서 곤드레와 눈개승마 농사를 짓고, 그 나물로 냉면과 막국수를 만드는 사람이 있어요. 노곡농산 정의훈 대표예요." },
      { type: "h", text: "식품공장에서 보낸 30년" },
      { type: "p", text: "대표는 식품공장에서 30년 가까이 일했어요. 그 시간 동안 면 만드는 일이라면 \"도가 텄다\"고 할 만큼 손에 익었고, 곤드레 면도 회사에 있을 때 연구해 둔 거래요." },
      { type: "quote", text: "제품회사에 있을 때 이것들을 다 연구해서, 개발해서 내려온 겁니다.", by: "정의훈 대표" },
      { type: "h", text: "곤드레가 먼저, 눈개승마는 그다음" },
      { type: "p", text: "귀농한 지는 15년쯤. 마침 곤드레 붐이 한창이던 때였어요. 퇴직하면 시골에 가서 농사도 짓고 이런 것도 해 봐야겠다는 생각을 그대로 옮겼죠. 곤드레 냉면과 곤드레 막국수로 시작했고, 눈개승마 냉면은 나중에 개발했어요." },
      { type: "img", src: "images/articles/field.jpg", caption: "산 아래 펼쳐진 산나물 밭" },
      { type: "p", text: "원재료인 나물은 직접 농사를 지어요. 하반천에 있는 밭은 3천 평 정도. 육수와 양념장도 직접 만들어요." },
      { type: "h", text: "질기지 않은 면" },
      { type: "p", text: "대표가 꼽는 노곡 면의 다른 점은 식감과 속 편함이에요. 다른 메밀냉면은 꽤 질긴 편인데, 곤드레나 눈개승마를 넣어 보니 달랐대요. 맛은 살짝 쌉싸름하지만, 거부감이 들 정도는 아니라고요." },
      { type: "quote", text: "곤드레나 눈개승마를 첨가해서 해 보니까, 소화가 잘 되고 속에 부담감이 없습니다.", by: "정의훈 대표" },
      { type: "h", text: "겨울에 뽑고, 여름에 보낸다" },
      { type: "p", text: "냉면이 나가는 시기는 1년에 4개월 남짓, 5월부터 8월까지예요. 그때 나갈 물량을 겨울에 미리 만들어 냉동창고에 보관해 두고, 주문이 오면 택배로 보내요." },
      { type: "img", src: "images/articles/farm.jpg", caption: "산으로 둘러싸인 강원도 농가" },
      { type: "h", text: "입소문으로 여기까지" },
      { type: "p", text: "지금까지 노곡 냉면은 광고 없이 팔렸어요. 컴퓨터는 하나도 할 줄 모른다는 대표 대신, 먹어 본 사람들이 소문을 냈거든요. 이 매거진도 그 입소문을 조금 더 멀리 보내려고 시작했어요." },
      { type: "quote", text: "먹어 본 사람들이 자꾸 입소문을 내서, 그렇게 해서 판매를 하고 있습니다.", by: "정의훈 대표" },
      { type: "h", text: "다음 이야기" },
      { type: "p", text: "요즘은 어수리를 준비하고 있어요. 그리고 가장 알리고 싶은 건 친환경 농사래요. [확인 필요 — 재배 방식·친환경 인증 여부]" },
      { type: "quote", text: "다른 사람들은 퇴직해서 놀고 있는데, 저는 아직까지 활발하게 움직이고 있습니다.", by: "정의훈 대표" }
    ]
  },

  /* 코너 4 · 계절 다이얼 (type: "dial") — 다이얼을 돌리면 그달의 노곡이 나와요
     seasons: 계절별 글·사진 (months = 그 계절에 들어가는 달) / marks: 특정 달에 붙는 한 줄 */
  {
    id: "habancheon-year",
    issue: 3,
    type: "dial",
    category: "noknok",
    series: "SEASON DIAL",
    title: "겨울에 뽑고,\n여름에 보냅니다.",
    subtitle: "돌려 보는 노곡농산의 1년. 다이얼을 돌리면 그달의 노곡이 나와요.",
    date: "2026. 11. 29",
    editor: "에디터 B",
    thumbnail: "images/articles/cover-dial.jpg",
    cover: "images/articles/shoots.jpg",
    color: "",
    featured: false,
    products: ["gondre", "seungma"],
    body: [
      { type: "p", text: "봄에 나물이 올라오고, 겨울에 면을 뽑고, 여름에 택배 상자가 나가요. 노곡농산의 일 년을 다이얼 하나에 담았어요." }
    ],
    dial: {
      title: "돌려 보는 노곡의 1년",
      seasons: [
        { name: "봄", months: [3, 4], color: "#e9fbb0", title: "새순이 올라오는 계절", text: "하반천 밭에 곤드레와 눈개승마 새순이 올라와요. 수확 시기 [확인 필요]", image: "images/articles/shoots.jpg" },
        { name: "여름", months: [5, 6, 7, 8], color: "#ceff3b", title: "냉면이 나가는 4개월", text: "5월부터 8월까지, 냉동창고에 보관해 둔 면을 주문이 오는 대로 택배로 보내요.", image: "images/articles/summer-delivery.jpg", imageNote: "여름 택배 상자 사진" },
        { name: "가을", months: [9, 10, 11], color: "#c9cdbf", title: "가을의 밭", text: "가을 농사 일정 [확인 필요]", image: "images/articles/field.jpg" },
        { name: "겨울", months: [12, 1, 2], color: "#ffffff", title: "겨울에 뽑는 여름", text: "여름에 나갈 냉면 물량을 겨울철에 미리 작업해서 냉동창고에 보관해요.", image: "images/articles/winter-making.jpg", imageNote: "겨울 면 작업 사진" }
      ],
      marks: { 5: "냉면이 나가기 시작하는 달", 8: "냉면이 나가는 마지막 달" }
    }
  },

  /* ═════════════════════════════════════════════
     VOL.02 — 오늘의 메뉴는, 시원한 취향
     ═════════════════════════════════════════════ */

  /* 커버 · 매거진 팜플렛 */
  {
    id: "table",
    issue: 2,
    type: "pamphlet",
    category: "food",
    series: "TABLE CLUB",
    title: "오늘의 메뉴는,\n시원한 취향.",
    subtitle: "거창하지 않아도 충분히 근사한, 나만의 한 그릇 만들기.",
    date: "2026. 11. 28",
    editor: "에디터 B",
    thumbnail: "images/articles/gondre.jpg",
    cover: "",
    color: "",
    featured: true,
    products: ["gondre", "seungma", "broth"],
    body: [
      { type: "p", text: "조금 근사하게 먹고 싶은 날에도, 그냥 한 그릇이 필요한 날에도. 냉면은 각자의 식탁에 맞춰 즐기기 좋은 메뉴입니다. 카드를 옆으로 넘겨보세요." },
      { type: "slide", src: "images/articles/gondre.jpg", title: "TABLE CLUB", text: "오늘의 메뉴는, 시원한 취향." },
      { type: "slide", src: "images/articles/bowl.jpg", title: "면은 제품의 조리 안내대로", text: "포장에 표시된 조리 방법과 시간을 먼저 확인해 주세요." },
      { type: "slide", src: "images/articles/seungma.jpg", title: "고명은 냉장고의 취향대로", text: "아삭한 오이, 삶은 달걀, 배 한 조각. 좋아하는 재료를 더해도 좋아요." },
      { type: "slide", src: "images/articles/shoots.jpg", title: "없는 고명은 따로", text: "상품 구성에 포함되지 않은 고명은 별도로 준비해 주세요." },
      { type: "slide", src: "images/products/broth.jpg", title: "마지막은 시원한 육수", text: "표시된 보관·해동 방법대로 준비하고, 먹기 직전에 부어주세요." },
      { type: "slide", src: "images/articles/hero.jpg", title: "가장 좋아하는 자리에서", text: "취향대로 완성한 한 그릇, 이제 즐기기만 하면 돼요." }
    ]
  },

  /* 코너 1 · 한 그릇 빌더 (type: "builder") — 기존 노곡 사이트의 "나만의 한 그릇 만들기" */
  {
    id: "my-bowl",
    issue: 2,
    type: "builder",
    category: "food",
    series: "TABLE CLUB · BOWL BUILDER",
    title: "나만의 한 그릇,\n직접 담아 볼까?",
    subtitle: "면, 육수, 고명, 그릇. 고르는 대로 한 그릇이 완성되는 TABLE CLUB 빌더.",
    date: "2026. 11. 27",
    editor: "에디터 B",
    thumbnail: "images/articles/cover-builder.jpg",
    cover: "images/articles/seungma.jpg",
    color: "",
    featured: false,
    products: ["gondre", "seungma", "broth"],
    body: [
      { type: "p", text: "조금 근사하게 먹고 싶은 날에도, 그냥 한 그릇이 필요한 날에도. 오늘의 취향대로 한 그릇을 먼저 담아 보세요." },
      { type: "p", text: "이름이 낯선 눈개승마도 괜찮아요. 처음 만나는 재료를 가장 편하게 즐기는 방법은, 익숙한 한 그릇으로 시작하는 거니까요." }
    ],
    /* 빌더 단계 ─ product: 고르면 "필요한 것"에 뜨는 제품 id / multi: 여러 개 고르기 / max: 최대 개수 / defaults: 처음부터 골라 둘 것 */
    builder: {
      title: "나만의 한 그릇 만들기",
      hint: "고르는 대로 그릇이 바로 채워져요. 완성한 그릇은 이미지로 저장할 수 있어요.",
      note: "고명은 상품에 들어 있지 않아요. 집에 있는 재료로 준비해 주세요.",
      steps: [
        { key: "noodle", label: "면 고르기", options: [
          { id: "gondre", name: "곤드레 냉면", note: "노곡의 첫 번째 면", product: "gondre" },
          { id: "seungma", name: "눈개승마 냉면", note: "이름은 낯설어도, 한 입은 반가운", product: "seungma" },
          { id: "makguksu", name: "곤드레 막국수", note: "판매 구성 [확인 필요]", product: "gondre-makguksu" }
        ] },
        { key: "broth", label: "육수", options: [
          { id: "full", name: "육수 듬뿍", phrase: "육수 듬뿍", product: "broth" },
          { id: "half", name: "자작하게", phrase: "육수는 자작하게", product: "broth" },
          { id: "none", name: "육수 없이", phrase: "육수 없이" }
        ] },
        { key: "topping", label: "고명", multi: true, max: 4, defaults: ["cucumber", "egg"], options: [
          { id: "cucumber", name: "오이", short: "오이" },
          { id: "egg", name: "삶은 달걀", short: "달걀" },
          { id: "pear", name: "배 한 조각", short: "배" },
          { id: "ice", name: "얼음", short: "얼음" },
          { id: "sesame", name: "깨", short: "깨" },
          { id: "sprig", name: "산나물 고명", short: "산나물" }
        ] },
        { key: "bowl", label: "그릇", options: [
          { id: "white", name: "흰 그릇", phrase: "흰 그릇에" },
          { id: "brass", name: "놋그릇", phrase: "놋그릇에" },
          { id: "glass", name: "유리 그릇", phrase: "유리 그릇에" }
        ] }
      ]
    }
  },

  /* 코너 2 · 매거진 팜플렛 (대표에게 들은 맛 이야기) */
  {
    id: "taste-note",
    issue: 2,
    type: "pamphlet",
    category: "food",
    series: "TASTE NOTE",
    title: "노곡 면,\n맛 노트.",
    subtitle: "향은 살짝 쌉싸름, 식감은 질기지 않게. 한 입 전에 읽는 맛 노트.",
    date: "2026. 11. 26",
    editor: "에디터 A",
    thumbnail: "images/articles/bowl.jpg",
    cover: "",
    color: "",
    featured: false,
    products: ["gondre", "seungma", "broth"],
    body: [
      { type: "p", text: "노곡 냉면이 어떤 맛인지, 정의훈 대표에게 들은 이야기로 정리했어요. 카드를 옆으로 넘겨보세요." },
      { type: "slide", src: "images/articles/bowl.jpg", title: "TASTE NOTE", text: "노곡 면, 한 입 전에 읽는 맛 노트." },
      { type: "slide", src: "images/articles/seungma.jpg", title: "향 · 살짝 쌉싸름", text: "산나물이 들어간 만큼 맛이 살짝 쌉싸름해요. 거부감이 들 정도는 아니래요." },
      { type: "slide", src: "images/articles/shoots.jpg", title: "식감 · 질기지 않게", text: "꽤 질긴 편인 메밀냉면과 달리, 곤드레나 눈개승마를 넣으니 식감이 달라졌대요." },
      { type: "slide", src: "images/articles/gondre.jpg", title: "속 · 편안하게", text: "\"소화가 잘 되고 속에 부담감이 없습니다.\" 정의훈 대표" },
      { type: "slide", src: "images/products/broth.jpg", title: "육수 · 직접", text: "면에 붓는 육수와 양념장도 농가에서 직접 만들어요." },
      { type: "slide", src: "images/articles/farm.jpg", title: "계절 · 여름에만", text: "냉면은 5월부터 8월까지만 나가요. 그래서 더 기다려지는 맛." }
    ]
  },

  /* 코너 3 · 후루룩 사운드 (type: "sound") — 키를 누르면 냉면 소리 + 그림 */
  {
    id: "texture",
    issue: 2,
    type: "sound",
    category: "food",
    series: "SLURP PAD",
    title: "후루룩, 이 순간을\n기다렸지.",
    subtitle: "후루룩, 달그락, 쪼르륵. 냉면 한 그릇의 소리를 키보드로 연주해 보세요.",
    date: "2026. 11. 24",
    editor: "에디터 A",
    thumbnail: "images/articles/cover-sound.jpg",
    cover: "images/articles/hero.jpg",
    color: "",
    featured: false,
    products: ["gondre", "broth"],
    body: [
      { type: "p", text: "젓가락을 들고, 면을 들어 올리고, 잠깐 바라봅니다. 한 그릇을 먹는 데 필요한 건 많지 않지만, 그 짧은 순간의 기분은 생각보다 오래 남죠." },
      { type: "p", text: "그 기분을 소리로 남겨 봤어요. 얼음이 부딪히는 소리, 육수를 붓는 소리, 그리고 대망의 후루룩. 키를 누를 때마다 화면에 그림이 터져요. 볼륨을 살짝 올려 주세요." }
    ],
    /* 버튼 ─ key: 키보드 글자 / word: 화면에 뜨는 말 / sound: slurp clink pour tap ding crunch sip ahh
              shape: noodle ice drops sticks rings confetti wave burst  (비우면 기본 8개) */
    pads: [
      { key: "A", sound: "slurp", word: "후루룩!", shape: "noodle" },
      { key: "S", sound: "clink", word: "달그락", shape: "ice" },
      { key: "D", sound: "pour", word: "쪼르륵", shape: "drops" },
      { key: "F", sound: "tap", word: "탁!", shape: "sticks" },
      { key: "J", sound: "ding", word: "땡~", shape: "rings" },
      { key: "K", sound: "crunch", word: "아삭", shape: "confetti" },
      { key: "L", sound: "sip", word: "쓰읍", shape: "wave" },
      { key: ";", sound: "ahh", word: "캬~", shape: "burst" }
    ]
  },

  /* 코너 4 · 면 아트워크 — 면으로 그린 그림 온라인 전시 (type: "artwork")
     작품 사진은 images/articles/noodle-art-*.jpg 예요. 실제로 노곡 면으로 만든 작품 사진이 생기면
     같은 이름으로 바꿔 넣거나, src를 새 파일 이름으로 바꾸면 돼요.                              */
  {
    id: "just-one-bowl",
    issue: 2,
    type: "artwork",
    category: "food",
    series: "NOODLE ART · ONLINE EXHIBITION",
    title: "면으로 그린,\n노곡의 하루.",
    subtitle: "물감 대신 면으로. 새벽 밭에서 마지막 한 그릇까지, 여섯 점.",
    date: "2026. 11. 22",
    editor: "에디터 B",
    thumbnail: "images/articles/noodle-art-starry.jpg",
    cover: "images/articles/noodle-art-bowl.jpg",
    color: "",
    featured: false,
    products: ["gondre", "seungma", "broth"],
    exhibition: { title: "면으로 그린, 노곡의 하루", period: "상시 전시", place: "온라인 · 노곡 라운지" },
    body: [
      { type: "p", text: "물감 대신 면으로 그렸어요. 한 가닥의 면이 새벽부터 밤까지 지나온 노곡의 하루." },
      { type: "img", src: "images/articles/noodle-art-field.jpg", title: "새벽, 하반천", caption: "가장 먼저 깨어나는 건 밭." },
      { type: "img", src: "images/articles/noodle-art-shoots.jpg", title: "재료의 초상", caption: "면이 되기 전의 얼굴." },
      { type: "img", src: "images/articles/noodle-art-wave.jpg", title: "산 넘어, 삼척 바다", caption: "한 굽이 돌면 파도." },
      { type: "img", src: "images/articles/noodle-art-dog.jpg", title: "노곡이", caption: "밭을 지키는 털복숭이. 메밀 면 한 그릇 분량." },
      { type: "img", src: "images/articles/noodle-art-starry.jpg", title: "별 헤는 밤, 하반천", caption: "별도 면처럼 감기는 밤." },
      { type: "img", src: "images/articles/noodle-art-bowl.jpg", title: "결국, 한 그릇", caption: "하루의 끝은 언제나 여기." },
      { type: "p", text: "작품은 면 한 가닥씩 디지털로 그려 낸 그림이에요. 누르면 크게 볼 수 있어요." }
    ]
  },

  /* ═════════════════════════════════════════════
     VOL.01 — 산나물, 냉면을 만나다
     ═════════════════════════════════════════════ */

  /* 커버 · COVER STORY */
  {
    id: "cold",
    issue: 1,
    type: "legacy",
    category: "food",
    series: "COVER STORY · EAT",
    title: "오늘도,\n냉면각.",
    subtitle: "익숙한 한 그릇에서 발견한 뜻밖의 취향.",
    date: "2026. 11. 20",
    editor: "에디터 A",
    thumbnail: "images/articles/bowl.jpg",
    cover: "",
    color: "",
    featured: true,
    products: ["seungma", "gondre"],
    body: [
      { type: "p", text: "어떤 날에는 긴 설명보다 냉면 한 그릇이 더 반갑습니다. 차가운 육수를 먼저 한 모금, 젓가락에 면을 넉넉히 감아 한 입. 익숙한 이 순서에 조금 다른 재료를 더하면 어떨까요." },
      { type: "p", text: "노곡농산은 강원도의 산나물인 눈개승마와 곤드레를 가공해 면발에 담았습니다. 밥상 한쪽에서 만나던 나물이 이번에는 한 그릇의 주인공이 된 셈이죠." },
      { type: "img", src: "images/articles/hero.jpg", caption: "얼음 육수와 산나물 고명이 어우러진 냉면 한 그릇" },
      { type: "h", text: "오늘의 취향은 어느 쪽인가요?" },
      { type: "p", text: "이름부터 궁금해지는 눈개승마 냉면, 은은한 향이 반가운 곤드레 냉면. 꼭 정답을 고를 필요는 없습니다. 오늘 마음이 가는 한 그릇부터 만나보세요." },
      { type: "img", src: "images/articles/seungma.jpg", caption: "흰 그릇에 담긴 눈개승마 냉면" }
    ]
  },

  /* 코너 1 · 나물 도감 (type: "specimen") — 표본 카드를 뒤집어 보는 도감 */
  {
    id: "greens",
    issue: 1,
    type: "specimen",
    category: "namul",
    series: "NOGOK HERBARIUM",
    title: "산나물이\n이렇게 쿨할 일?",
    subtitle: "곤드레, 눈개승마, 그리고 어수리. 표본 카드로 먼저 만나는 노곡의 산나물.",
    date: "2026. 11. 18",
    editor: "에디터 B",
    thumbnail: "images/articles/cover-specimen.jpg",
    cover: "images/articles/shoots.jpg",
    color: "",
    featured: false,
    products: ["gondre", "seungma"],
    body: [
      { type: "p", text: "산나물 하면 어떤 식탁이 떠오르나요. 따뜻한 밥, 작은 반찬 접시, 익숙한 나물 한 젓가락. 노곡은 그 익숙한 풍경에서 다른 가능성을 찾았습니다." },
      { type: "p", text: "면이 되기 전, 산나물은 어떤 모습일까요. 노곡의 나물 세 가지를 식물 표본처럼 한 장씩 붙여 두었어요. 카드를 뒤집으면 면이 된 이야기가 나와요." }
    ],
    fxTitle: "노곡 산나물 도감",
    /* 표본 카드 ─ drawing: gondre | seungma | eosuri (그림 모양), product: 연결할 제품 id */
    specimens: [
      {
        no: "No.01", name: "곤드레", latin: "Cirsium setidens", family: "국화과", alias: "고려엉겅퀴", part: "어린잎",
        note: "노곡농산에서 가장 먼저 면이 된 나물이에요. 곤드레 냉면과 곤드레 막국수가 여기서 시작했어요.",
        noodle: "곤드레 냉면 · 곤드레 막국수", product: "gondre", drawing: "gondre"
      },
      {
        no: "No.02", name: "눈개승마", latin: "Aruncus dioicus var. kamtschaticus", family: "장미과", alias: "삼나물 (울릉도)", part: "어린순",
        note: "곤드레 다음으로 개발한 눈개승마 냉면의 주인공. 맛은 살짝 쌉싸름하지만, 거부감이 들 정도는 아니래요.",
        noodle: "눈개승마 냉면", product: "seungma", drawing: "seungma"
      },
      {
        no: "No.03", name: "어수리", latin: "Heracleum moellendorffii", family: "산형과 (미나리과)", alias: "[확인 필요]", part: "어린잎",
        note: "임금님 수라상에도 올랐다는, 상긋하고 향이 좋은 나물. 노곡이 다음으로 준비하고 있어요.",
        noodle: "준비 중 [확인 필요 — 출시 시기·제품 형태]", status: "COMING SOON", drawing: "eosuri"
      }
    ]
  },

  /* 코너 2 · 누들 플레이리스트 (매거진 전체에서 하나만 있어요. 곡 제목은 제안이니 자유롭게 바꾸세요)
     src: audio 폴더에 넣을 MP3 / dur: 음원이 없을 때 보여줄 예상 길이
     pair: 곡 옆에 같이 보여줄 링크 (label = 글자, link = 주소)                    */
  {
    id: "noodle-playlist",
    issue: 1,
    type: "playlist",
    category: "food",
    series: "NOODLE PLAYLIST",
    title: "새벽 밭부터,\n빈 그릇까지.",
    subtitle: "면 삶는 4분, 육수 붓는 30초. 그 사이에 틀어둘 여덟 곡.",
    date: "2026. 11. 16",
    editor: "에디터 B",
    thumbnail: "images/articles/noodle-playlist.jpg",
    cover: "images/articles/hero.jpg",
    color: "",
    featured: false,
    products: ["gondre", "seungma", "broth"],
    side: "ORIGINAL",
    body: [
      { type: "p", text: "노곡을 위해 만든 오리지널 사운드트랙이에요. 새벽 밭에서 시작해 한 그릇을 비우는 순간까지, 여덟 곡을 순서대로 담았어요." },
      { type: "p", text: "음원은 하나씩 채워질 예정이에요. 아직 음원이 없는 곡은 COMING SOON으로 표시되고, 재생을 누르면 화면만 미리 움직여요." }
    ],
    tracks: [
      { title: "새벽 다섯 시, 곤드레밭", en: "Gondre Field at 5AM", tags: ["Ambient", "Acoustic"], pair: { lead: "같이 읽기", label: "생각보다 초록", link: "article.html?id=farm" }, dur: "3:20", src: "audio/01-gondre-field.mp3" },
      { title: "면 뽑는 날", en: "Noodle Day", tags: ["Lo-fi", "Kitchen Beat"], pair: { lead: "이 곡엔", label: "곤드레 냉면", link: "shop.html#gondre" }, dur: "2:48", src: "audio/02-noodle-day.mp3" },
      { title: "살얼음 동동", en: "Slush Floating", tags: ["City Pop"], pair: { lead: "이 곡엔", label: "냉면 육수", link: "shop.html#broth" }, dur: "3:34", src: "audio/03-slush-floating.mp3" },
      { title: "이름은 눈개승마", en: "Call Me Nungaeseungma", tags: ["Indie Pop", "Vocal"], pair: { lead: "이 곡엔", label: "눈개승마 냉면", link: "shop.html#seungma" }, dur: "3:05", src: "audio/04-nungaeseungma.mp3" },
      { title: "후루룩", en: "Slurp", tags: ["Funk", "Vocal"], pair: { lead: "같이 읽기", label: "후루룩, 이 순간을", link: "article.html?id=texture" }, dur: "2:40", src: "audio/05-slurp.mp3" },
      { title: "노곡면 드라이브", en: "Drive to Nogok", tags: ["Bossa Nova"], pair: { lead: "같이 가기", label: "삼척 곤드레 한 바퀴", link: "article.html?id=noodle-road" }, dur: "3:48", src: "audio/06-drive-to-nogok.mp3" },
      { title: "딱 한 그릇만", en: "Just One Bowl", tags: ["Folk", "Vocal"], pair: { lead: "같이 보기", label: "면으로 그린, 노곡의 하루", link: "article.html?id=just-one-bowl" }, dur: "3:15", src: "audio/07-just-one-bowl.mp3" },
      { title: "그릇을 비우고", en: "Empty Bowl", tags: ["Piano", "Outro"], pair: { lead: "다시 보기", label: "TASTE SHOP", link: "shop.html" }, dur: "2:30", src: "audio/08-empty-bowl.mp3" }
    ]
  },

  /* 코너 3 · 한 그릇 여정 (type: "journey") — 세로로 스크롤하면 옆으로 흘러가는 이야기 */
  {
    id: "farm",
    issue: 1,
    type: "journey",
    category: "noknok",
    series: "FROM FIELD TO BOWL",
    title: "이 한 그릇의 시작은,\n생각보다 초록.",
    subtitle: "하반천의 밭에서 당신의 식탁까지. 스크롤을 내리면 한 그릇의 여정이 옆으로 흘러가요.",
    date: "2026. 11. 14",
    editor: "에디터 A",
    thumbnail: "images/articles/field.jpg",
    cover: "",
    color: "",
    featured: false,
    products: ["seungma", "gondre"],
    body: [
      { type: "p", text: "그릇을 들여다보다가, 잠깐 시선을 멀리 돌려봅니다. 겹겹의 산 아래 펼쳐진 밭, 잎사귀 사이로 난 길, 흙에 가까이 놓인 손. 식탁에 오르기 전의 재료는 이런 풍경 속에 있습니다." },
      { type: "p", text: "노곡 냉면 한 그릇이 지나오는 길을 일곱 정거장으로 나눠 봤어요. 스크롤을 천천히 내려 보세요." }
    ],
    /* 정거장 ─ image가 있으면 사진, 없으면 big(큰 글씨) 칸. link + button을 쓰면 버튼이 붙어요 */
    stops: [
      { step: "FIELD", title: "하반천의 밭", text: "삼척시 노곡면 하반천, 3천 평 정도 되는 밭에서 곤드레와 눈개승마를 길러요.", image: "images/articles/field.jpg" },
      { step: "HANDS", title: "직접 거두는 나물", text: "면에 들어갈 나물은 농사부터 직접 지어요.", image: "images/articles/farmer.jpg" },
      { step: "NOODLE", big: "30년", title: "공장에서 익힌 면", text: "식품공장에서 30년 가까이 일하며 면 만드는 법을 익혔어요. 곤드레 면도 그때 연구해 둔 거래요." },
      { step: "WINTER", title: "겨울에 미리", text: "냉면이 나가는 여름 물량을 겨울철에 미리 작업해요.", image: "images/articles/winter-making.jpg", imageNote: "겨울 면 작업 사진" },
      { step: "FREEZER", big: "냉동\n창고", title: "꽁꽁 보관", text: "다 만든 면은 냉동창고에 보관해 두었다가, 주문이 오면 꺼내요." },
      { step: "DELIVERY", big: "5·6·7·8", title: "여름 4개월, 택배로", text: "냉면이 나가는 건 5월부터 8월까지. 주문이 오면 택배로 보내요." },
      { step: "TABLE", title: "그리고, 당신의 식탁", text: "면을 삶고, 육수를 붓고, 좋아하는 고명을 올리면 완성.", image: "images/articles/bowl.jpg", link: "shop.html", button: "한 그릇 고르기" }
    ]
  },

  /* 코너 4 · 누들 드로잉 (type: "silk") — 그리는 대로 면발이 대칭으로 흘러가요 */
  {
    id: "hands",
    issue: 1,
    type: "silk",
    category: "food",
    series: "NOODLE DRAWING",
    title: "맛을 만드는 건,\n결국 손.",
    subtitle: "이번엔 당신의 손 차례. 그리는 대로 면발이 흘러가는 드로잉 놀이.",
    date: "2026. 11. 12",
    editor: "에디터 A",
    thumbnail: "images/articles/cover-silk.jpg",
    cover: "images/articles/farmer.jpg",
    color: "",
    featured: false,
    products: ["seungma", "gondre"],
    body: [
      { type: "p", text: "잎을 잡는 한 손, 바구니를 받치는 다른 한 손. 노곡의 면은 결국 손에서 시작돼요. 나물을 거두는 손, 면을 뽑는 손." },
      { type: "p", text: "이번엔 당신의 손으로 면을 뽑아 볼 차례예요. 화면 위에 아무렇게나 그려 보세요. 한 줄을 그으면 면발 다섯 가닥이 함께 흘러가고, 만화경 모드에선 한 그릇처럼 둥글게 퍼져요." }
    ],
    /* 드로잉 설정 ─ colors: 면발 색 버튼 (name = 글자, value = 색) */
    silk: {
      title: "손끝으로, 면 뽑기",
      colors: [
        { name: "곤드레", value: "#ceff3b" },
        { name: "메밀", value: "#f4f1e2" },
        { name: "놋그릇", value: "#e3b55b" }
      ]
    }
  }

];

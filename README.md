# NOGOK ✳ 면 매거진 — 사용 설명서

기존 노곡 사이트(netlify)의 **색·폰트·글**을 그대로 가져와서,
**형광 연두 바탕의 2열 지그재그 카드 목록**(디에디트 스타일)으로 이루어진 매거진으로 짰어요.
카드를 누르면 아티클이 열리고, 그 안에서 **플레이리스트 · 온라인 전시 · 카드뉴스 · 레시피 · 투표** 같은 콘텐츠가 나와요.

글·사진·제품은 **`data/` 폴더의 파일 3개**만 고치면 바뀝니다. HTML은 건드릴 필요가 없어요.

---

## 0. 폴더 구조

```
nogok-magazine/
├─ index.html        메인 (2열 카드 목록)
├─ article.html      아티클 상세  →  article.html?id=아티클id
├─ shop.html         TASTE SHOP
├─ about.html        ABOUT (노곡의 편지)
├─ css/style.css     디자인 (맨 위 :root에서 색 변경)
├─ css/formats.css   인터랙티브 카드 8종 디자인
├─ js/main.js        화면 그리는 코드
├─ js/playlist.js    NOODLE PLAYLIST 플레이어
├─ js/formats.js     인터랙티브 카드 8종 (나물 도감, 누들 드로잉 등)
├─ data/
│  ├─ config.js      ★ 카테고리 이름, 에디터 사진, 패널 색, 메인 제목, 유튜브 영상, 푸터, ABOUT
│  ├─ articles.js    ★ 아티클 (글 추가·수정은 여기서만)
│  └─ products.js    ★ 제품 (가격, 구매 링크)
├─ audio/            플레이리스트 MP3 넣는 곳
└─ images/
   ├─ articles/      아티클 사진 (노곡농산 생성사진 8장이 들어 있어요)
   ├─ products/      제품 사진
   ├─ editors/       에디터 프로필 사진
   ├─ logo/          logo.svg, logo-white.svg
   ├─ banners/       (지금은 안 써요)
   └─ raw/           원본 보관함 (사이트에서 안 씀)
```

화면에 **노란 형광펜**으로 보이는 `[확인 필요]` · `[입력 필요]`는 아직 안 채운 칸이에요.

---

## 1. 브라우저에서 확인하기

1. 압축을 풀고 **`index.html`을 더블클릭** → 크롬/웨일에서 열려요.
2. `data/` 파일을 고쳤으면 **저장(Ctrl+S) → 새로고침(F5)**. 안 바뀌면 **Ctrl+F5**.
3. 휴대폰 화면 확인: **F12** → 왼쪽 위 📱 아이콘.

> 내 컴퓨터에서 열었을 때 데이터에 실수가 있으면 맨 위에 **노란 점검 바**가 떠요. (올린 사이트에서는 안 보여요)
> "데이터 파일을 읽지 못했어요"가 뜨면 방금 고친 곳의 **쉼표 · 따옴표 · 괄호** 짝을 확인하세요.

---

## 2. 화면 구성

**메인: 2열 카드 목록**

```
[노곡농산 ✳]                              [☰]
Nok Nok, 노곡
┌────────┐
│ 썸네일 │      ┌────────┐
│NAMUL   │      │ 썸네일 │   ← 오른쪽 열은 아래로 내려서 지그재그
└────────┘      │RECIPE  │
제목            └────────┘
한 줄 부제      제목
날짜      (A)   한 줄 부제
                날짜      (B)
‹ 1 2 ›
```
- 맨 위 큰 제목 "Nok Nok, 노곡"은 `config.js` → `feed.title`에서 바꿔요. Nok Nok 콘셉트 설명은 기사 "Nok Nok, 노곡으로 오세요"(`id: "nok-nok"`)에 있어요.
- 카드 = **정사각형 썸네일**(왼쪽 아래 흰 글씨 카테고리) → 제목 → 한 줄 부제 → 날짜 + 에디터 동그라미
- **날짜가 최신인 글이 맨 위**. 한 페이지에 12개 (`config.js` → `feed.perPage`)
- 모바일(639px 이하)은 1열
- 메뉴(오른쪽 위 ☰)의 **CATEGORY**를 누르면 카테고리별, **CORNER**를 누르면 글 종류(type)별 모아보기. 모아보기도 같은 카드 목록이에요.
- 글의 `issue`(VOL 번호)는 이제 메인 배치에는 안 쓰고, 상세 페이지에 `VOL.01` 표시로만 남아요.

**아티클 상세** = 위쪽은 사진 반 + 색 패널 반(제목·부제·날짜·에디터), 아래는 type별 본문

| type | 이름 | 본문 모양 |
|---|---|---|
| `origin` | 면의 유래 | 일반 읽을거리 (문단, 사진, 소제목, 인용구) |
| `legacy` | 면 레거시 | 긴 글 + 화면 가득 큰 사진 |
| `playlist` | 누들 플레이리스트 | **음악 플레이어** (지금 재생 카드, 레코드판, 트랙 목록, 미니 플레이어) |
| `artwork` | 면 아트워크 | **온라인 전시실** (어두운 벽에 액자처럼 걸고 좌우로 넘김, 누르면 크게) |
| `pamphlet` | 매거진 팜플렛 | **카드뉴스** (좌우로 넘기는 4:5 슬라이드) |
| `course` | 누들 로드 | **맛집 코스** (코스 지도 + 정거장별 식당 소개: 메뉴·주소·영업시간·전화·지도 버튼) |
| `specimen` | 나물 도감 | 식물 표본 카드. 뒤집으면 면 이야기, 그림 위에 돋보기 |
| `journey` | 한 그릇 여정 | 세로로 스크롤하면 정거장이 옆으로 흘러가요 (휴대폰에선 손가락으로 넘기기) |
| `silk` | 누들 드로잉 | 그리는 대로 면발이 대칭으로 흘러가는 캔버스, 그림 저장 |
| `builder` | 한 그릇 빌더 | 면·육수·고명·그릇을 고르면 그릇이 채워지고, 필요한 제품 링크가 떠요. 이미지 저장 |
| `sound` | 후루룩 사운드 | 키보드 A S D F J K L ; 로 냉면 소리 + 그림 (소리는 코드로 만든 효과음) |
| `scratch` | 긁어 보기 | 은박을 긁으면 정답이 나오고, 그 뒤에 글이 이어져요 |
| `scrolly` | 숫자 스토리 | 스크롤하면 큰 숫자가 올라가고 그래프가 바뀌어요 |
| `dial` | 계절 다이얼 | 1년 다이얼을 돌리면 그 계절의 글·사진이 나와요 |

글 아래에는 **이 글에 나온 제품(구매 버튼)** 과 **MORE STORIES(관련 글 4개)** 가 자동으로 붙어요.

---

## 3. 사진 규격

| 자리 | 추천 비율 | 추천 크기(px) | 어디에 적나 |
|---|---|---|---|
| 메인 카드 썸네일 | **1:1 정사각형** | 1200 × 1200 | 아티클 `thumbnail` |
| 상세 페이지 왼쪽 사진 | **4:5 세로** | 1200 × 1500 | `cover` (비우면 `thumbnail`) |
| 팜플렛 슬라이드 | **4:5** | 1080 × 1350 | 본문 `slide`의 `src` |
| 본문 사진 | 원래 비율 그대로 | 가로 1600 | 본문 `img`의 `src` |
| 전시 작품 | 원래 비율 그대로 | 긴 쪽 1600 | artwork 글의 `img` |
| 제품 사진 | 1:1 | 1200 × 1200 | products.js `image` |
| 에디터 프로필 | 1:1 | 200 × 200 | config.js `editors` |

- 사진은 화면 크기에 맞춰 **가운데 기준으로 자동으로 잘려서** 어떤 비율을 넣어도 깨지지 않아요.
- 디에디트처럼 세로로 긴 카드라서 처음 정했던 "카드 4:3, 커버 16:9"를 **4:5 세로**로 바꿨어요.
- 파일 이름은 **영어 소문자·숫자·하이픈(-)** 만. `.jpg`와 `.JPG`는 다른 파일로 취급돼요.
- 한 장에 **500KB 이하** 추천 ([squoosh.app](https://squoosh.app)에서 줄이기).
- 사진이 없으면 회색 박스에 **비율과 파일 이름**이 표시돼요. 그 이름으로 넣으면 바로 바뀌어요.

---

## 4. 새 아티클 추가하기

`data/articles.js`에서 **비슷한 글 하나를 `{`부터 `},`까지 복사 → 붙여넣기 → 내용 바꾸기**.

글을 추가하면 날짜 순서대로 메인 목록에 들어가요. 특별한 모양이 필요 없으면 `type: "story"`로 쓰세요.

```js
  {
    id: "new-story",                 // ← 꼭 새 이름 (주소에 쓰여요)
    type: "story",                   // 글 종류 (상세 페이지 모양)
    category: "namul",               // noknok · recipe · wellbeing · namul · food
    series: "INGREDIENT NOTE",       // 제목 위 작은 영문 (선택)
    title: "제목 첫 줄,\n둘째 줄.",   // \n = 상세 페이지에서 줄바꿈
    subtitle: "부제목",
    date: "2026. 12. 05",
    editor: "에디터 A",
    thumbnail: "images/articles/new-story.jpg",   // 메인 카드는 정사각형(1:1)으로 잘려요
    cover: "",
    color: "",                       // 상세 페이지 패널 색 (비우면 type별 기본색)
    featured: false,
    products: ["gondre"],
    body: [
      { type: "p", text: "문단" },
      { type: "h", text: "소제목" },
      { type: "img", src: "images/articles/new-story-1.jpg", caption: "사진 설명" },
      { type: "quote", text: "인용구", by: "말한 사람" }
    ]
  },
```

### 새 본문 조각 (어느 글에서나)
2026년 12월 새 글 5개(A~E, `data/articles.js` 맨 위)에 예시가 다 들어 있어요.

| 조각 | 모양 | 쓰는 법 |
|---|---|---|
| `farmer` | **농부의 한마디** — 손글씨 폰트 인용 박스 | `{ type: "farmer", text: "한마디", by: "노곡농산 대표" }` |
| `summary` | 글 끝 **한 줄 요약** 3줄 박스 | `{ type: "summary", lines: ["…", "…", "…"] }` |
| `flip` | 눌러서 뒤집는 **비교 카드** (앞: 사진·이름 / 뒤: 맛·식감·향·육수) | `cards: [{ name, en, tone: "#색", image, rows: [{ label, text }] }]` |
| `recipe` | **레시피** 카드 (재료 · 순서 · 에디터 팁 · 출처) | `{ type: "recipe", title, serves, ingredients: [], steps: [], tips: [], source }` |
| `sources` | **출처** 목록 | `{ type: "sources", items: ["…"] }` |
| `stretch` | 스크롤하면 **면이 세로로 늘어나는** 그림. `labels`를 넣으면 면 길이를 나눈 점선과 라벨이 면이 닿을 때마다 하나씩 나타나요 | `{ type: "stretch", text: "끊지 말고,\n길게.", labels: ["입", "공중", "그릇"] }` |
| `thirds` | 사진 위 **1/3 점선 + 라벨** | `{ type: "thirds", src, labels: ["입", "공중", "그릇"], caption }` |
| `vote` | **투표** 버튼. 고른 건 그 브라우저에만 저장 | `{ type: "vote", id: "slurp-style", question, options: [{ id, label, note }] }` |
| `youtube` | **유튜브 공식 임베드** | `{ type: "youtube", key: "mukbang", caption }` + `config.js` → `youtube.mukbang: "영상ID"` |
| `stack` | 스크롤할 때마다 **냉면 그릇이 쌓이는** 카운터 + 마지막 카드 | `{ type: "stack", unit: "그릇", done: "아직 안 질림", steps: [{ title, text }], end: { title, text, button, link } }` |

- 글 아래 구매 버튼 칸 제목은 `productsTitle`로 바꿀 수 있어요 (예: 레시피 글의 "이 면 먹어보기").
- ⚠️ 웰빙 글: 효능은 "~로 알려져 있어요"까지만. 병을 막거나 고친다는 표현은 쓰지 마세요.
- ⚠️ 유튜브: 유튜버 사진은 넣지 말고, 퍼가기가 허용된 영상의 ID만 넣으세요.

### 플레이리스트 글 (type: "playlist")
플레이리스트는 **매거진 전체에 하나**예요. VOL.01의 "새벽 밭부터, 빈 그릇까지."(`id: "noodle-playlist"`)에 8곡이 다 들어 있어요.
`side`(레코드판 가운데 글씨, 지금은 "ORIGINAL")와 `tracks` 칸에 곡을 적고, MP3를 `audio/` 폴더에 넣어요.
카드 썸네일은 앨범 커버(`noodle-playlist.jpg`)이고, 상세 페이지 왼쪽에는 `cover` 사진이 나와요.
나중에 두 번째 플레이리스트를 만들고 싶으면 이 글을 복사해서 `id`와 `issue`만 바꾸면 돼요.

```js
tracks: [
  { title: "곡 제목", en: "English Title", tags: ["Lo-fi"],
    pair: { lead: "이 곡엔", label: "곤드레 냉면", link: "shop.html#gondre" },
    dur: "2:48", src: "audio/02-noodle-day.mp3" },
]
```
- 음원이 아직 없으면 **COMING SOON**으로 보이고, 재생을 누르면 화면만 미리 움직여요.
- 음원이 들어오면 실제 길이로 자동으로 바뀌어요.
- 상품 판매 사이트라서 저작권 곡 대신 **Suno 같은 AI로 직접 만든 오리지널 곡**만 넣으세요.

### 온라인 전시 글 (type: "artwork")
`img` 조각들이 전시실 벽에 순서대로 걸려요. `title`이 작품명, `caption`이 한 줄 설명이에요.
지금 VOL.02에는 **"면으로 그린, 노곡의 하루."** 전시가 걸려 있어요. 면 한 가닥씩 디지털로 그린 그림 6점이에요
(`images/articles/noodle-art-field.jpg` · `-shoots` · `-wave` · `-dog` · `-starry` · `-bowl`).

```js
exhibition: { title: "면으로 그린, 노곡의 하루", period: "상시 전시", place: "온라인 · 노곡 라운지" },
body: [
  { type: "p", text: "전시 소개 한 줄" },
  { type: "img", src: "images/articles/noodle-art-field.jpg", title: "새벽, 하반천", caption: "가장 먼저 깨어나는 건 밭." },
  ...
]
```
- 노곡 면으로 **실제로 만든 작품 사진**이 생기면 같은 파일 이름으로 바꿔 넣으면 돼요.
- ⚠️ 인터넷에서 찾은 다른 작가의 면 아트 사진은 허락 없이 넣으면 안 돼요 (판매 사이트라 더 조심).

### 누들 로드 = 삼척 곤드레 코스 (type: "course")
VOL.03 커버 "노곡 밭에서, 삼척 곤드레 한 바퀴."예요. 노곡면 → 바닷가 → 시내 순서로 정거장 4곳이에요.

| 정거장 | 정보 | 확인할 것 |
|---|---|---|
| 01 10:30 노곡농산 | 하반천길 29, 010-9900-2835 | 밭·작업장 방문 가능 여부 |
| 02 12:00 쉼터식당 | 노곡면 미근로 866(복지회관 인근, 카카오맵 위치 확인), 곤드레냉면·막국수·곤드레밥·백숙 | **전화번호**, 영업시간(매일 10:00~20:00으로 받은 정보), 가격, 겨울 냉면 운영 여부, 노곡 면 사용 여부 |
| 03 14:00 오시기식당 | 새천년도로 601-59, 0507-1346-1871, 곤드레 고기만두(6개) 5,000원·전복물회 18,000원 | 영업시간(카카오맵 09:30~20:20·브레이크 15:00~16:30·수요일 휴무 / 받은 정보는 10:30~21:00), 메밀전 가격 |
| 04 18:00 곤드레식당 | 봉황로 117(당저동 7-8), 033-574-7585, 곤드레정식 8,000원 등 | 영업시간(받은 정보 11:00~21:00 / 테이블링 12:00~19:00) |

아래 **PLUS** 칸에는 곤드레 메뉴가 있는 뜰애, 골말식당(신기면 환선로 868-5)을 짧게 넣었어요.
지도 버튼은 카카오맵으로 연결돼요. (`map` 칸에 카카오맵·네이버지도 주소를 붙여 넣으면 바뀌어요)

⚠️ 올리기 전에 꼭 해 주세요
- 각 가게에 **소개해도 되는지 허락**을 받고, 영업시간·가격을 다시 확인하기
- 노곡농산 면(곤드레)을 쓰는 게 확인된 가게만 "노곡 ○○ 사용" 표시 남기기
- 가게 사진은 허락받고 직접 찍은 사진으로 (`swimteo-sikdang.jpg`, `osigi-sikdang.jpg`, `gondre-sikdang.jpg`)
- 겨울에는 냉면을 쉬는 가게가 있어요. 계절이 바뀌면 메뉴를 한 번 더 확인하기

정거장 하나의 모양:
```js
{
  time: "15:00", step: "NOODLE",
  line: "한 줄 소개",                       // 크게 나오는 문장
  name: "가게 이름",                        // @가게 이름 으로 붙어요
  pending: false,                          // true면 "확인 중" 표시 (example: true면 "예시")
  concept: "어떤 집인지 한 줄",
  image: "images/articles/가게사진.jpg",     // 3:2 가로 사진
  desc: "소개 문단",
  menu: [{ name: "곤드레 냉면", noodle: "노곡 곤드레 냉면", price: "10,000원" }],
  address: "삼척시 ○○로 00", hours: "11:00~20:00", phone: "033-000-0000",
  map: "https://naver.me/...",             // 네이버·카카오 지도 공유 링크
  source: "정보 출처 (선택)",
  tip: "한 줄 팁 (선택)"
}
```
- 정거장 수는 자유예요. 늘리거나 줄이면 코스 지도가 알아서 바뀌어요.
- `extras`는 "같이 가 볼 만한 곳" 짧은 카드예요.

### 인터랙티브 카드 8종
`type`만 바꾸면 그 모양이 돼요. 각 글에서 바꾸는 칸은 이렇게 생겼어요. (자세한 예시는 `data/articles.js`에 주석으로 있어요)

| type | 바꾸는 칸 | 메모 |
|---|---|---|
| `specimen` | `specimens: [{ no, name, latin, family, alias, part, note, noodle, product, drawing }]` | `drawing`: gondre · seungma · eosuri (그림 모양), `product`: 연결할 제품 id |
| `journey` | `stops: [{ step, title, text, image 또는 big, link, button }]` | 사진이 없으면 `big`의 큰 글씨 칸이 나와요 |
| `silk` | `silk: { title, colors: [{ name, value }] }` | 면발 색 버튼 |
| `builder` | `builder: { steps: [{ key, label, options: [{ id, name, note, product }] }] }` | `key`는 noodle · broth · topping · bowl 그대로 두기 |
| `sound` | `pads: [{ key, word, sound, shape }]` | sound: slurp clink pour tap ding crunch sip ahh |
| `scratch` | `scratch: { name, latin, line, drawing }` + `reveal: [...]` | `body`는 긁기 전, `reveal`은 긁은 뒤 나오는 글 |
| `scrolly` | `steps: [{ kicker, value 또는 big, unit, label, text, viz }]` | viz: ticks · field · months · leaves · ripple |
| `dial` | `dial: { seasons: [{ name, months, color, title, text, image }], marks }` | `marks`: 특정 달에 붙는 한 줄 |

- 카드 썸네일 그래픽은 `images/articles/cover-specimen.jpg`처럼 `cover-` 로 시작하는 파일이에요. 사진으로 바꾸고 싶으면 `thumbnail`만 고치면 돼요.
- 소리·드로잉·긁기는 마우스와 손가락 둘 다 돼요. 움직임 줄이기 설정을 켠 사람에게는 애니메이션이 줄어요.

### 카드뉴스 글 (type: "pamphlet")
```js
{ type: "slide", src: "images/articles/파일.jpg", title: "큰 글씨", text: "작은 글씨" }
```

---

## 5. 카테고리 이름 바꾸기

`data/config.js` → `categories`에서 **`name`(과 `en`)만** 바꿔요. 메뉴·카드 라벨·카테고리 페이지에 한 번에 반영돼요.

| id | 카드 라벨 | 설명 | 기존 글 |
|---|---|---|---|
| `noknok` | NOK NOK | 농가 이야기 | (전) 밭의 기록 |
| `recipe` | RECIPE | 레시피 | |
| `wellbeing` | WELLBEING | 웰빙 | |
| `namul` | NAMUL | 나물 | (전) 재료의 발견 |
| `food` | FOOD | 먹는 이야기 | (전) 식탁의 취향 · 노곡 라운지 |

`id`는 바꾸지 마세요. (예전 주소 `index.html?cat=cat1` 같은 링크는 더 이상 안 맞아요)

## 6. 로고 넣기

- `images/logo/logo.svg` — 밝은 바탕용(스크롤하면 나오는 상단 바, 메뉴)
- `images/logo/logo-white.svg` — 사진 위·푸터용 흰색 로고

파일이 없으면 기존 사이트처럼 **"노곡농산 ✳"** 글자 로고가 보여요.

## 7. 에디터 프로필 사진

`images/editors/editor-a.jpg`, `editor-b.jpg`를 넣으면 동그라미에 사진이 보여요. 이름을 바꾸려면 `config.js`의 `editors`와 아티클의 `editor`를 똑같이 바꾸세요.

## 8. 제품 가격·구매 링크

`data/products.js`에서 `price`(숫자), `unit`, `link`(스마트스토어 주소), `buyLabel`을 채우면 회색 점선 버튼이 진한 **구매 버튼**으로 바뀌어요.
가격(12,000원 / 5,000원)과 단위는 **기존 시안 사이트에 있던 값**이라 실제 판매가를 확인해 주세요.

## 9. 색 바꾸기

`css/style.css` 맨 위 `:root`:

| 변수 | 색 | 쓰이는 곳 |
|---|---|---|
| `--ink` | `#171916` | 글자, 진한 바탕 |
| `--paper` | `#f9f9f4` | 페이지 바탕 |
| `--sprout` | `#b6e23e` | 메인 목록 바탕 (산나물 형광 연두) |
| `--lime` | `#ceff3b` | 패널, 버튼, 포인트 |
| `--line` | `#d2d5cc` | 회녹색 패널, 선 |
| `--green` | `#6b921c` | 제목 끝 점(.) |

패널 색만 바꾸고 싶으면 `config.js` → `colors`를 고치세요.

## 10. GitHub Pages에 올리기

1. GitHub 새 저장소(Public) → **Add file → Upload files** → 폴더 **안의 내용 전부** 끌어다 놓기 (`index.html`이 맨 위에)
2. **Commit changes**
3. **Settings → Pages → Branch: main / (root) → Save**
4. 1~2분 뒤 `https://계정이름.github.io/저장소이름/`

---

## 10-1. 이미지 교체 목록 (새 글)

✅ 표시가 없는 칸은 아직 회색 박스(파일 이름 표시)로 보여요. **같은 이름으로 넣으면 바로 바뀌어요.**
A~E 썸네일 5장은 기존 `cover-*.jpg`와 같은 일러스트 스타일로 만들어 넣었어요 (정사각형 1200 × 1200).

| 파일 | 쓰는 곳 | 추천 |
|---|---|---|
| `images/articles/nok-nok.jpg` · `nok-nok-door.jpg` | Nok Nok 기사 썸네일 · 본문 | ✅ 문화재청 한옥 문살 문 사진 (공공누리 제1유형, **출처 표시 필수**. 지우지 마세요) |
| `images/articles/why-namul.jpg` | A 카드 썸네일 · 상세 커버 | ✅ 일러스트 썸네일 들어 있음 (사진으로 바꿔도 돼요, 1:1) |
| `images/articles/seungma-plant.jpg` | A 본문: 눈개승마 | ✅ Qwert1234, CC BY-SA 3.0 (출처 표시 필수, 사진 설명에 있어요). 노곡 밭의 곤드레·눈개승마 사진이 생기면 바꿔 주세요 |
| `images/articles/flip-gondre.jpg` | A 비교 카드 앞면: 곤드레 | ✅ Hyeon-Jeong Suk, CC BY 2.0 (출처 표시 필수, 기사 A 출처 칸) |
| `images/articles/flip-seungma.jpg` | A 비교 카드 앞면: 눈개승마 | ✅ Qwert1234, CC BY-SA 3.0 (출처 표시 필수, 기사 A 출처 칸) |
| `images/articles/soy-broth-gondre.jpg` | B 카드 썸네일 · 상세 커버 | ✅ 일러스트 썸네일 들어 있음 (사진으로 바꿔도 돼요, 1:1) |
| `images/articles/soy-broth-kakesoba.jpg` | B 본문: 간장 국물 국수 한 그릇 | ✅ 참고 사진 毒島みるく, CC0 (출처 표시 의무는 없지만 사진 설명에 적어 둠). 노곡 곤드레면 간장 육수 사진으로 바꾸면 더 좋아요 |
| `images/articles/wellbeing-bowl.jpg` | C 카드 썸네일 · 상세 커버 | ✅ 일러스트 썸네일 들어 있음 (사진으로 바꿔도 돼요, 1:1) |
| `images/articles/wellbeing-veggies.jpg` | C 본문: 채소를 가득 올린 찬 국수 | ✅ 참고 사진 anokarina, CC BY-SA 2.0 · Flickr (출처 표시 필수, 사진 설명에 있어요). 노곡 곤드레면에 채소를 올린 사진으로 바꾸면 더 좋아요 |
| `images/articles/slurp-in-one.jpg` | D 카드 썸네일 · 상세 커버 | ✅ 일러스트 썸네일 들어 있음 (사진으로 바꿔도 돼요, 1:1) |
| `images/articles/slurp-lift.jpg` | (지금은 안 씀) D 면치기: 노곡 곤드레면을 젓가락으로 들어 올린 사진 | 세로 3:4, 젓가락=위 / 그릇=아래 1/3, 단색 배경, 얼굴 없이. 사진이 생기면 기사 D의 `stretch` 아래에 `{ type: "thirds", src: "images/articles/slurp-lift.jpg", labels: ["입", "공중", "그릇"] }`를 다시 넣어요 |
| `images/articles/bowl-after-bowl.jpg` | E 카드 썸네일 · 상세 커버 (유튜버 사진 ✕) | ✅ 일러스트 썸네일 들어 있음 (사진으로 바꿔도 돼요, 1:1) |

- ⚠️ 사진을 바꿀 때는 **새 파일 이름**으로 넣고 articles.js의 src를 바꾸세요. 같은 이름으로 덮어쓰면 GitHub Pages가 10분 정도 예전 사진을 보여줘요.
- ⚠️ 인터넷에서 가져온 사진(CC BY·CC BY-SA·공공누리)은 **출처 표시가 조건**이에요. 사진 설명이나 기사 출처 칸의 출처를 지우지 마세요. 노곡에서 직접 찍은 사진으로 바꾸면 출처 줄도 같이 지우면 돼요.
- 기존 글의 썸네일은 4:5 세로였는데, 메인 카드가 **정사각형**이라 가운데 기준으로 위아래가 조금 잘려요.
- 상세 페이지 왼쪽 큰 사진은 여전히 4:5예요 (`cover`가 비어 있으면 `thumbnail`을 같이 써요).

## 11. 채워야 할 것

- **새 글 A~E**: 농부의 한마디(A·C), 웰빙 글 출처(C), 유튜브 영상 ID와 채널 이름(E, `config.js` → `youtube.mukbang`), 에디터 한마디(E), 위 "이미지 교체 목록"
- **사업자 정보**: 사업자등록번호, 통신판매업 신고번호, 이메일, 인스타그램 (`config.js`). 대표자 이름 "정의훈"은 녹음 받아쓰기에서 옮긴 거라 한 글자씩 확인해 주세요.
- **누들 로드**: 쉼터식당 전화번호·가격, 가게별 영업시간 재확인, 노곡 면 사용 여부, 각 가게 소개 허락, 가게 사진
- **어수리**: 사진(`images/articles/eosuri.jpg`)과 출시 계획
- **친환경**: 재배 방식, 인증 여부
- **제품**: 실제 가격 확인, 구매 링크 (`products.js`)
- **ABOUT**: 사장님 인터뷰(식품회사 30년, 귀농 15년, 하반천 3천 평, 겨울 제조·5~8월 택배, 입소문)를 반영했어요. 배합 비율과 친환경 인증 여부만 남았어요.
- **곤드레 막국수**: 인터뷰에 나온 제품이라 SHOP에 추가했어요. 사진·구성·가격 [입력 필요]
- **플레이리스트**: MP3 8곡 (곡 제목은 제안이라 바꿔도 돼요)
- **온라인 전시**: 노곡 면으로 직접 만든 작품 사진이 생기면 교체
- **계절 다이얼**: 봄 수확 시기, 가을 농사 일정, 여름·겨울 실제 사진 (`summer-delivery.jpg`, `winter-making.jpg`)
- **나물 도감**: 어수리의 다른 이름, 출시 계획
- **사진**: 기존 사이트에 있던 `gondre-raw`, `lifted`, `pour` 사진은 받은 폴더에 없어서 다른 사진으로 대신했어요.

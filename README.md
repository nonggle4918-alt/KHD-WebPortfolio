# KHD-WebPortfolio

김현덕 게임 기획자 웹 포트폴리오입니다. 이 폴더가 GitHub 레포(nonggle4918-alt/KHD-WebPortfolio)의 내용이고, GitHub Pages가 이 폴더의 `index.html`을 그대로 사이트로 보여 줍니다.
사이트 주소: https://nonggle4918-alt.github.io/KHD-WebPortfolio/

빌드 단계는 없습니다. 파일을 고치고 브라우저로 확인한 뒤 push하면 1분 안팎으로 사이트에 반영됩니다.

## 폴더 구조

| 경로 | 내용 | 언제 고치나 |
|---|---|---|
| `index.html` | 페이지 뼈대(섹션, 헤더, 연락처 창 등 마크업) | 섹션 문구·순서를 바꿀 때 |
| `css/style.css` | 모든 스타일. 파일 아래쪽 규칙이 위쪽 규칙을 덮어씀 | 색·배치·모바일 대응 |
| `js/data/projects.js` | 프로젝트 카드·상세 패널 데이터(`P` 배열) | 프로젝트 추가·수정 |
| `js/data/docs.js` | 문서 섹션 데이터(`DOCS` 배열) | 문서 추가·수정 |
| `js/assets.js` | 이미지·영상 경로 표(`ASSET`) | 새 이미지·영상을 넣을 때 |
| `js/app.js` | 카드·패널·문서 폴더·히어로 캐러셀을 그리는 코드 | 동작을 바꿀 때 |
| `js/extras.js` | 스크롤 안내, 메뉴 이동 등 작은 기능 | 거의 안 건드림 |
| `assets/` | `img/`(프로젝트 이미지), `video/`, `docs/`(문서 속 페이지 이미지) | 파일 추가 |
| `tools/make_single.py` | 사이트 전체를 HTML 파일 하나로 묶는 스크립트 | 파일로 공유할 때 |
| `_legacy_build/` | 예전 빌드 스크립트와 원본 자료(참고용, Git에 올라가지 않음) | 보통은 안 씀 |

## 자주 하는 작업

**문서 추가**: `js/data/docs.js`의 `DOCS` 배열에 항목을 하나 넣습니다.

```js
{
  folder: '포트폴리오', type: '전투 기획서', date: '2026.12.05',
  title: '문서 제목',
  sum: '카드에 보이는 한두 줄 요약',
  link: '',   // 구글 드라이브 원본 링크. 넣으면 '원본 보기' 버튼이 생김
  body: `
<p class="lead">첫 문단</p>
<h2>소제목</h2>
<figure class="dfig"><img src="docs/woo-06.jpg" alt="설명" loading="lazy"><figcaption>설명</figcaption></figure>
`
},
```

- `folder`는 폴더 이름입니다. `js/app.js`의 `TOP` 목록(이력서, 통합 경험 문서, 포트폴리오, 학습 문서, AI 활용 경험)에 있는 이름이면 그 최상위 폴더에 들어가고, 그 밖의 이름은 모두 "프로젝트" 폴더 안의 하위 폴더가 됩니다(예: '심비온'). 새 최상위 폴더를 만들려면 `TOP`과 `tops`에 이름을 넣고, 같은 파일의 `FC`에 폴더 색을 넣습니다.
- 본문 이미지는 `assets/docs/`에 파일을 넣고 `js/assets.js`에 `"docs/파일명.jpg": "assets/docs/파일명.jpg"` 한 줄을 추가합니다.
- 기획서가 여러 개인 프로젝트는 문서를 하나로 묶은 '프로젝트 정리' 한 편만 둡니다. 기획서마다 의도와 정한 내용을 본문에 쓰고, 원본은 `sources: [{ title, date, link }]`에 넣으면 본문 끝에 "원본 기획서" 목록이 생깁니다. `link`(구글 드라이브)가 있으면 "열기 ↗" 버튼이 붙습니다.
- 프로젝트 폴더에 문서가 하나뿐이면 폴더 없이 문서 카드가 바로 보입니다.
- 본문은 백틱(`` ` ``)으로 감싼 HTML입니다. 본문 안에 백틱이나 `${`를 쓰려면 앞에 `\`를 붙입니다.

**프로젝트 수정**: `js/data/projects.js`의 `P` 배열에서 해당 항목을 고칩니다. 기간(`p`) 기준으로 최신순 자동 정렬됩니다.

## 내 PC에서 확인하기

`index.html`을 더블클릭해도 대부분 보이지만, 브라우저 보안 때문에 일부 기능이 다르게 동작할 수 있어 로컬 서버로 여는 것이 정확합니다.

```
python -m http.server 8000
```

그다음 브라우저에서 http://localhost:8000 을 엽니다.

콘솔에 `edits.json` 404가 하나 보이는 것은 예전 편집 모드 코드가 남아 있어서이고, 화면에는 영향이 없습니다.

## 파일 하나로 공유하기

```
python tools/make_single.py
```

`dist/KHD-WebPortfolio.html`(약 15MB)이 만들어집니다. 이미지·영상이 모두 들어 있어 인터넷 없이 열립니다. `dist/`는 Git에 올라가지 않습니다.

## _legacy_build (예전 빌드)

예전에는 원본 B안 HTML(`inputs/original_B.html`)에 `build.py`가 문자열 치환을 차례로 적용해 단일 HTML을 만들고, `split.py`로 파일을 나눠 올렸습니다. 지금 구조는 그 결과물을 고치기 쉬운 형태로 나눈 것이라 **앞으로는 이 폴더 밖의 파일이 원본**입니다. `build.py`를 다시 돌리면 이후에 직접 고친 내용이 사라진 예전 결과가 나오니 돌리지 마세요.

남겨 둔 이유는 문서 원문(`docs_text.py`, `mmm_docs.js` 등)과 원본 페이지 이미지(`inputs/pages/`)를 참고하기 위해서입니다. 스크립트 안의 경로는 작업하던 Linux 환경 기준(`/home/claude/...`)이라 이 PC에서 그대로는 실행되지 않습니다.

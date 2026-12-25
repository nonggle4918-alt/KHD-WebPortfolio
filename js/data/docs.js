// 문서 데이터. 항목을 추가하면 문서 섹션 카드와 읽기 화면이 자동으로 생긴다.
// folder: 폴더 이름(프로젝트 폴더면 프로젝트명), type: 카드 태그, body: 본문 HTML
// 이미지: <figure class="dfig"><img src="docs/파일명.jpg" alt="설명"><figcaption>설명</figcaption></figure>
//   docs/파일명.jpg는 열 때 js/assets.js 표를 거쳐 assets/docs/파일명.jpg로 바뀐다.
// 기획서가 여러 개인 프로젝트는 '프로젝트 정리' 한 편으로 묶고, 원본은 sources의 link(구글 드라이브)로 연결한다.
const DOCS=[
{
  folder: '이력서', type: '이력서', date: '2026',
  title: '이력서, 자기소개서',
  sum: '이력서 한 장과 자기소개서를 이어서 읽을 수 있습니다.',
  body: `
<p><a class="pill" href="assets/doc/khd_resume.pdf" download="김현덕_이력서자기소개서.pdf">PDF 내려받기</a></p>
<img src="assets/img/resume.jpg" alt="김현덕 이력서" style="width:100%;max-width:760px;display:block;margin:0 auto;border-radius:8px;background:#fff">
<h2 style="margin-top:56px">자기소개서</h2>
<h3>취미에서 설계로, 유저에서 기획자로</h3>
<p>고등학교 시절, 벽에 붙은 직업반 안내문의 '게임 제작'이라는 네 글자가 제 진로를 바꿨습니다. 막연한 호기심으로 발을 들였지만, 게임의 규칙과 재미의 구조를 직접 설계하는 역할에 매력을 느껴 기획자의 길을 택했습니다. 처음에는 좋은 아이디어만 있으면 재미있는 게임이 나온다고 믿었으나, 실제 개발을 겪으며 기획자의 진짜 역할은 명확한 의도를 세우고 팀원 간의 소통으로 이를 완성하는 데 있다는 것을 깨달았습니다. 이후 기획의 본질을 체계적으로 다지기 위해 게임제작과에 진학하며 실무 역량을 쌓았습니다.</p>
<h3>새로움보다 다듬는 힘이 재미를 만든다는 걸 배웠습니다.</h3>
<p>2021년 대학생 시절, 처음 팀 프로젝트 당시에는 세상에 없던 새로운 것을 기획해야 재미있다고 생각했습니다.</p>
<p>그 생각은 되려 의견을 적극적으로 내지 못하게 만드는 요인이었습니다. 재밌고 새로운 아이디어가 아니면 게임을 특별하게 만들어주지 못한다고 여겼기 때문입니다. 그렇게 소극적인 상태로 여러 프로젝트를 전전하며 경험이 쌓일수록 '정말 그런가?'라는 의문을 가지게 되었습니다.</p>
<p>그리하여, 다음 프로젝트에서는 '사소한 아이디어라도 던져서 팀원과 같이 좋게 만들어보자'는 생각으로 참여했습니다.</p>
<p>작은 아이디어라도 얘기하여 어떤지 물어보고, 좋은 아이디어라 생각이 되면 토론을 통하여 서로의 생각을 공유하는 과정이 생겨 게임을 기획하는 일이 재미있다고 느꼈습니다. 하지만, 진행하던 중에 게임 시스템의 재미를 의심하게 된 일이 생겼습니다. 분명 아이디어 회의 때는 새로운 경험을 줄 것 같았던 시스템이, 직접 플레이해 보니 생각만큼 새롭지 않았습니다. 그로 인해 새롭다는 것과 아이디어가 전부가 아니라는 것을 생각하게 된 계기가 되었습니다.</p>
<p>그 후, 프로젝트에서도 같은 문제를 겪었습니다. 아이디어를 잘 공유하여 협업을 통해 게임을 완성하고 itch.io에 게시했을 때입니다. 일반 스테이지가 길어서 재미없다는 피드백과 밸런스 조절을 진행하면서 스테이지 구성 R&amp;D를 계속해서 진행하던 중 게임을 만들 때 세웠던 기준인 "스피디한 액션"에 맞지 않는 흐름이 되었다는 것을 발견하게 되었습니다.</p>
<p>그 원인으로 일반 스테이지의 맵 볼륨 조절 실패를 주목했으며, 처음 기획한 방향이었던 반복 플레이에서도 알맞지 않은 방향성으로 판단되어 팀원들과 토론을 거쳐서 일반 스테이지에서 파밍 시간을 단축하고 보스를 늘려 스피디한 액션을 즐길 수 있게 하자는 의도로 스테이지를 기존 3개에서 1개로 줄이고 보스전 위주로 끌고가는 업데이트를 진행했습니다.</p>
<p>의도가 방향성과 잘 맞았는지, 업데이트 이후에 itch.io에 인기순에 올라 첫 홈페이지에도 게임이 게재되고 그로 인하여 방문과 플레이 수(views)도 첫날보다 2배 증가하며 게임의 지표와 유저에게 좋은 반응을 얻었습니다.</p>
<p>이 경험을 통해 게임에 아이디어도 중요하지만, 그것보다 더 중요한 것은 계속해서 유저 반응을 보고, 계속해서 업데이트를 진행하며 다듬는 것이 풍부한 재미를 만드는 것임을 배웠습니다.</p>
<p>이 경험을 살려 다음 프로젝트인 인크리멘탈 게임(MoreMustMush)에서는 지표 기반으로 밸런스의 근거를 모으고 싶어 게임 개발 때 로그 서버를 연결하고 이벤트 스키마를 설계해 서버 DB를 통해 관리했습니다. 그 후 itch.io 출시를 통해 300명 이상에게서 1만 2천여 건의 로그를 수집했고, 튜토리얼 이탈 지점과 첫 보스(스테이지 10)의 병목을 찾아 보스 구조를 수정하며 클리어율 변화까지 확인했습니다. 로그를 기반으로 게임 데이터를 분석하며 '어떻게 하면 더 재밌게 만들 수 있을까'에 더 많은 고민을 쏟을 수 있었습니다. 이 과정을 거치며 아이디어의 새로움보다, 만들고 확인하며 끝까지 다듬는 자세가 게임 재미의 본질이라고 생각하게 되었습니다.</p>
<h3>취향이 아닌 기준으로 합의를 이끌었습니다.</h3>
<p>팀 프로젝트에서 가장 자주 부딪힌 문제는 사람마다 그리는 재미가 다르다는 점이었습니다.</p>
<p>한 프로젝트에서는 두 팀원이 원하는 게임 방향이 달라 서로 주장만 반복했고, 결정이 계속 미뤄졌습니다.</p>
<p>저는 이전의 경험을 살려 무엇이 좋은지 설득하는 대신, 각 의견의 장단점과 현재 팀에서 바라보는 지점에 관한 판단 기준 두 가지를 먼저 제안했습니다. ‘현재 장르에 어울리는가?'와 '주장에 객관적 근거 혹은 논리적인 이유가 있는가?'입니다.</p>
<p>이 기준을 적용해서 팀원들과의 논쟁은 취향 싸움에서 기준 검토로 바뀌었고, 팀 모두가 납득하는 합의점을 찾을 수 있었습니다.</p>
<p>이 경험으로 협업의 핵심은 누구의 주장이 더 강한가가 아니라, 모두가 같은 방향을 볼 기준을 먼저 세우는 데 있다는 것을 배웠습니다. 이후로도 의견이 갈리면 기획 의도와 장르 기준부터 정리한 뒤 대화를 시작하여, 검증 기준을 먼저 세우게 되었습니다.</p>
<h3>'재밌을 것 같다'를 검증으로 바꾸는 기획자</h3>
<p>"재밌을 것 같다는 생각은 정답이 아니다." 프로젝트를 거치며 가장 깊이 새긴 원칙입니다.</p>
<p>근거와 의도가 불분명한 기획은 개발 과정에서 쉽게 길을 잃고, 처음부터 완벽한 기획도 없습니다.</p>
<p>입사 후 저는 의도와 기준을 먼저 세우고, 프로토타입과 데이터로 검증하며 더 나은 방향을 찾는 기획을 하고 싶습니다. 직업반에서 처음 기획을 배운 뒤로 한 길을 걸어온 만큼 맡은 일을 끝까지 파고들어 결과물로 증명하는 기획자가 되겠습니다.</p>
`
},
{
  folder: '언리얼프로젝트A', type: '경험 문서', date: '2026.11',
  title: '언리얼프로젝트A 프로젝트 정리',
  sum: '행동 카드 22종 조합으로 적 7종(보스 포함)을 만든 GOAP 적 AI 중심의 사이버펑크 FPS 로그라이크 학습 프로젝트. 컨셉 기획서와 GOAP 적 AI 정리를 한 문서로 묶음',
  link: '',
  sources: [
    { title: '컨셉 기획서', date: '2026.11.27', link: '' },
    { title: 'GOAP 적 AI 정리', date: '2026.11.27', link: '' }
  ],
  body: `
<p class="lead">기계가 주적인 사이버펑크 PC FPS 로그라이크 「Project A」, 행동 카드만 갈아 끼우면 새 적이 되는 GOAP 적 AI로 카드 22종, 적 7종(보스 포함) 구현</p>
<ol class="dtoc"><li><span class="mono">01</span> 핵심 요약</li><li><span class="mono">02</span> 컨셉 기획서</li><li><span class="mono">03</span> GOAP 적 AI</li><li><span class="mono">04</span> 회고</li></ol>
<h2><span class="mono">01</span> 핵심 요약</h2>

<div class="tw">
<table>
<tbody>
<tr><th>기간</th><td>2026.11 (10일)</td></tr>
<tr><th>팀</th><td>2명, 학습 프로젝트</td></tr>
<tr><th>본인</th><td>기획, GOAP 적 AI 설계, AI 활용 구현</td></tr>
<tr><th>공통 (2명)</th><td>방향 결정, 수치 승인, 직접 플레이 확인, 레벨 배치</td></tr>
<tr><th>팀원</th><td>랜덤 맵 생성기</td></tr>
<tr><th>AI</th><td>Claude Code + unreal-mcp로 블루프린트 대부분과 C++ 작성, 패키지 빌드</td></tr>
<tr><th>도구</th><td>UE 5.8 블루프린트(BP, 노드로 만드는 코드), Claude Code + unreal-mcp(에디터 조작 도구)</td></tr>
<tr><th>목적</th><td>언리얼 엔진과 블루프린트 연습, GOAP AI 구현 (진행 중 GAS 공부 추가)</td></tr>
</tbody></table></div>
<h4>기여와 결과</h4>
<div class="tw">
<table>
<thead><tr><th>Before</th><th>Action</th><th>After</th></tr></thead>
<tbody>
<tr><td>적마다 행동 순서를 직접 짜야 하는 구조 (FSM, 비헤이비어 트리)</td><td>조건, 결과, 비용만 정하는 행동 카드 기반 GOAP 설계</td><td>카드 22종 조합으로 적 7종 구현, 새 적은 BP 하나 + 카드 선택으로 제작</td></tr>
<tr><td>보스 돌진이 0.3초마다 처음부터 다시 시작</td><td>PIE(에디터 실행 테스트) 로그로 재계획 반복 원인 추적</td><td>끊기지 않는 카드 속성(bUninterruptible) + 시간 초과 종료 규칙 확정</td></tr>
<tr><td>강한 공격이 겹치면 플레이어가 읽을 수 없음</td><td>강한 행동 동시 제한 토큰, 로봇 눈 LED 색 예고</td><td>강한 예고 공격 동시 1개, 돌진 동시 2개로 제한</td></tr>
</tbody></table></div>
<h4>문서 흐름</h4>
<div class="tw">
<table>
<thead><tr><th>시기</th><th>문서</th><th>역할</th></tr></thead>
<tbody>
<tr><td><span class="mono">11.17 - 11.25</span></td><td>GOAP 적 AI 설계와 구현</td><td>적 AI 구조 선행 구현, 보스와 로봇 설계 문서는 작성 당일 구현</td></tr>
<tr><td><span class="mono">11.19</span></td><td>컨셉 기획서 Ver.00</td><td>원페이지, 순환 구조, 성장 체계 초안</td></tr>
<tr><td><span class="mono">11.27</span></td><td>컨셉 기획서 Ver.01, GOAP 정리</td><td>컨셉 재배치와 보강, 적 AI 전체 정리</td></tr>
</tbody></table></div>
<h2><span class="mono">02</span> 컨셉 기획서</h2>
<p class="dmeta2 mono">Ver.00 2026.11.19 초안 → Ver.01 11.27 재배치, 내용 추가</p>
<h3 class="docsec">연습 목적에 맞춰 7~8분 스테이지 FPS 로그라이크로 범위 고정</h3>

<h4>코어 루프는 전투 → 성장 → 선택</h4>
<ul><li><strong>기계와 전투</strong><br>FPS 총기 전투, 패턴 위주 보스전, 랜덤 미션</li><li><strong>성장</strong><br>인게임은 총기 강화, 아웃게임은 신체 개조</li><li><strong>리스크 관리</strong><br>세션 시작 재화 0, 강화에 쓸지 귀속할지 선택, 종료 시 재화 귀속</li></ul>
<figure class="dfig"><img src="docs/pa-05.jpg" alt="원페이지 기획서" loading="lazy"><figcaption>원페이지 기획서 (로봇, 개조 부품, 주사위 그림은 참고 이미지)</figcaption></figure>
<h4>세션은 개조 → 전투 → 총기 성장 → 보스 전투 순환</h4>
<ul><li>스테이지 평균 7~8분, 보스전 2~3분</li><li>방 구성: 시작 → 일반 스테이지 → 휴식 → 보스 스테이지 → 다음 층</li><li>세션 종료 시 얻은 재화를 아웃게임으로 귀속</li></ul>
<figure class="dfig"><img src="docs/pa-06.jpg" alt="순환 구조" loading="lazy"><figcaption>순환 구조</figcaption></figure>
<h4>총기는 조건 달성마다 성장해 빌드가 갈림</h4>
<ul><li>Lv.1 기본 소총 → (킬 30) Lv.2 조준경 → (방 클리어 3회) Lv.3 확장 탄창, 소염기 → (스테이지 클리어) Lv.4 에너지 충열, 코어</li><li>총기 구성: AR, 샷건, 레버 액션 등</li></ul>
<figure class="dfig"><img src="docs/pa-09.jpg" alt="총기 성장 시스템" loading="lazy"><figcaption>총기 성장 시스템</figcaption></figure>
<h4>신체 개조는 연산력 한도 안에서 조합</h4>
<ul><li><strong>연산력</strong><br>장착 제한, 모듈 비용 합이 연산력을 넘으면 장착 불가</li><li><strong>스킬 칩</strong><br>Q, E 두 칸에 공격, 유틸, 상태이상 스킬 조합</li><li><strong>부위 패시브</strong><br>재장전, 이동 속도, 실드, 약점 피해 같은 상시 강화</li></ul>
<div class="decide"><span class="mono">확정 사항</span><ul><li>성장을 인게임(총기)과 아웃게임(신체 개조)으로 분리</li><li>재화 귀속 선택으로 세션마다 리스크 발생</li><li>기계가 주적인 세계관 → GOAP 적 AI의 로봇 적 3종과 눈 LED 연출로 구체화</li></ul></div>
<h2><span class="mono">03</span> GOAP 적 AI</h2>
<p class="dmeta2 mono">2026.11.17 - 11.25 설계, 구현 → 11.27 정리</p>
<h3 class="docsec">적 종류를 계속 늘리기 위해 행동 순서 대신 행동 카드를 설계</h3>

<div class="tw">
<table>
<tbody>
<tr><th>방식</th><td>GOAP(목표 지향 행동 계획), 기준 사례는 F.E.A.R.(2005, Jeff Orkin)</td></tr>
<tr><th>구현</th><td>블루프린트 중심, 로봇 연출과 토큰, 방어층 연결만 C++</td></tr>
<tr><th>적 7종</th><td>원거리, 근거리, 안드로이드, 엘리트 안드로이드, 메크, 크롤러, 황소 보스</td></tr>
<tr><th>카드 22종</th><td>기본 11 + 로봇 7 + 보스 4</td></tr>
<tr><th>제작</th><td>Claude Code + unreal-mcp로 블루프린트를 텍스트(DSL)로 작성, 에디터 실행 로그로 동작 측정</td></tr>
</tbody></table></div>
<h4>순서를 직접 짜지 않고 카드를 적어 두는 방식</h4>
<div class="tw">
<table>
<thead><tr><th>일반적인 방식 (FSM, BT)</th><th>GOAP</th></tr></thead>
<tbody>
<tr><td>"보이면 쫓아라 → 가까우면 때려라"를 직접 작성</td><td>"때리려면 가까워야 함", "쫓으면 가까워짐"을 카드로 기록</td></tr>
<tr><td>상황이 늘면 상태와 전이가 폭발</td><td>플래너가 목표에서 거꾸로 카드를 이어 가장 싼 순서 탐색</td></tr>
<tr><td>새 행동 = 기존 흐름 여러 곳 수정</td><td>새 행동 = 카드 하나 추가</td></tr>
</tbody></table></div>
<ul><li><strong>월드 상태</strong><br>참/거짓 사실만 (seesPlayer, weaponLoaded, inAttackRange)</li><li><strong>카드</strong><br>조건 → 결과 + 비용 (예: Reload, 조건 없음 → weaponLoaded, 비용 1)</li><li><strong>예시</strong><br>탄이 없고 멀리 있는 원거리 적, 목표 playerHurt → Reload → Chase → ShootStanding 선택</li><li><strong>컨텍스트 조건</strong><br>거리, 시야 같은 연속값은 사실로 넣지 않고 카드 안에서 확인만</li></ul>
<h4>GOAP를 고른 이유</h4>
<ul><li>로그라이크 특성상 적 종류를 계속 추가 → 카드 조합으로 새 적을 만드는 구조가 적합</li><li>"이 적은 엄폐를 싫어함" 같은 성격을 비용 숫자로 조절 가능</li><li>고정 패턴이 필요한 적(보스 패턴, 자폭)은 예측이 어려운 GOAP 단점을 별도 장치로 보완</li></ul>
<h4>재계획은 이벤트가 있을 때만 실행</h4>
<pre><code>감각(AIPerception) → WorldState 갱신 → 목표 선택(우선순위 순 첫 유효 목표)
  → Planner 카드 조합 탐색 → 카드 실행 → 성공: 결과 반영 후 다음 단계 / 실패: 2초 뒤 재계획
UpdateSensors (0.2초): 사거리 안 여부, 거리별 비용만 갱신</code></pre>
<ul><li>재계획 계기: 새 감각, 카드 실패, 조건 붕괴, 방어층 파괴 (Tick마다 계획하지 않음)</li><li>카드는 AIC 자식 BP에 컴포넌트로 붙이면 자동 수집</li></ul>
<h4>목표 7종, 적마다 필요한 목표만 사용</h4>
<div class="tw">
<table>
<thead><tr><th>목표</th><th>유효 조건</th><th>사용 적</th></tr></thead>
<tbody>
<tr><td>vented</td><td>armorBroken이고 ventDone 아님 (1회)</td><td>메크</td></tr>
<tr><td>safe</td><td>safe = false</td><td>공통</td></tr>
<tr><td>shieldRestored</td><td>shieldDown</td><td>엘리트 안드로이드</td></tr>
<tr><td>enraged</td><td>lowHealth이고 rageDone 아님</td><td>보스</td></tr>
<tr><td>playerHurt</td><td>seesPlayer</td><td>공통</td></tr>
<tr><td>areaChecked</td><td>hasLastKnownPos이고 seesPlayer 아님</td><td>공통</td></tr>
<tr><td>patrolled</td><td>항상 (기본값)</td><td>공통</td></tr>
</tbody></table></div>
<ul><li>월드 상태 키는 최소로 유지 (로봇용 추가는 shieldDown, armorBroken 정도)</li><li>방어층 상태는 C++가 실드, 갑옷 파괴 시 직접 전달 → Tick에서 실드 값 확인 불필요</li><li>1회만 일어나야 하는 일(분노, 코어 노출)은 rageDone, ventDone 같은 별도 사실로 차단</li></ul>
<h4>기본 카드 11종, 비용은 지능(1~3)으로 보간</h4>
<div class="tw">
<table>
<thead><tr><th>카드</th><th>조건 → 결과</th><th>비용 L/H</th><th>동작</th></tr></thead>
<tbody>
<tr><td>Patrol</td><td>- → patrolled</td><td>1/1</td><td>반경 10m 안 랜덤 지점 이동</td></tr>
<tr><td>Idle</td><td>- → patrolled</td><td>2/2</td><td>2.5초 대기</td></tr>
<tr><td>Investigate</td><td>hasLastKnownPos → areaChecked</td><td>2/2</td><td>마지막 위치 이동 후 1.5초 둘러봄, 6초 시간 초과</td></tr>
<tr><td>Chase</td><td>seesPlayer → inAttackRange</td><td>6m 미만 1 / 이상 3</td><td>추적</td></tr>
<tr><td>Charge</td><td>seesPlayer → inAttackRange</td><td>6m 미만 4 / 이상 1</td><td>속도 900 돌진</td></tr>
<tr><td>Dodge</td><td>- → safe</td><td>1/1</td><td>좌우로 튕겨 회피</td></tr>
<tr><td>TakeCover</td><td>- → atCover</td><td>5/1</td><td>플레이어 반대쪽 7m 근처 이동 (지능이 높을수록 엄폐 선호)</td></tr>
<tr><td>ShootStanding</td><td>weaponLoaded, inAttackRange → playerHurt</td><td>1/4</td><td>몸이 가장 많이 보이는 자리로 옆걸음 → 0.4초 조준 → 사격</td></tr>
<tr><td>ShootFromCover</td><td>atCover, weaponLoaded, inAttackRange → playerHurt</td><td>1/1</td><td>엄폐 상태 사격</td></tr>
<tr><td>Reload</td><td>- → weaponLoaded</td><td>1/1</td><td>1.5초 재장전</td></tr>
<tr><td>MeleeAttack</td><td>inAttackRange → playerHurt</td><td>1/1</td><td>벽에 가리면 돌아서 접근 → 0.35초 → 시야 확보 시 피해 20</td></tr>
</tbody></table></div>
<ul><li><strong>노출 사격</strong><br>플레이어 눈에서 적 몸 9점으로 라인 트레이스, 좌우 1~3m 후보 중 가장 잘 보이는 자리로 이동 후 사격</li><li><strong>측정</strong><br>벽 모서리에서 expose 6/9 → best 9, 옆걸음 후 0.7초 만에 명중</li></ul>
<h4>로봇 카드 7종은 방어층과 예고 공격 담당</h4>
<div class="tw">
<table>
<thead><tr><th>카드</th><th>조건 → 결과</th><th>동작</th><th>토큰</th><th>눈</th></tr></thead>
<tbody>
<tr><td>RechargeShield</td><td>shieldDown → shieldRestored</td><td>플레이어 반대쪽 7m로 물러나 3초 충전</td><td>-</td><td>시안</td></tr>
<tr><td>Overdrive</td><td>armorBroken → playerHurt</td><td>갑옷 파괴 시 속도 1.4배, 다가가며 사격 5회</td><td>Rush(2)</td><td>주황</td></tr>
<tr><td>Advance</td><td>seesPlayer → inAttackRange</td><td>1.5초마다 다가가며 1발 (메크 전진)</td><td>-</td><td>-</td></tr>
<tr><td>Suppress</td><td>weaponLoaded, inAttackRange → playerHurt</td><td>0.8초 예고 → 12발 연사</td><td>HeavyAttack(1)</td><td>빨강</td></tr>
<tr><td>Stomp</td><td>거리 3.5m 이하, 쿨 6초 → playerHurt</td><td>1초 예고 → 피해 30 + 밀쳐내기</td><td>HeavyAttack(1)</td><td>빨강</td></tr>
<tr><td>VentCore</td><td>armorBroken → vented</td><td>2.5초 정지, 받는 피해 2배, 가슴 주황 발광</td><td>-</td><td>주황</td></tr>
<tr><td>SelfDestruct</td><td>seesPlayer → playerHurt</td><td>돌진 → 0.8초 예고 → 폭발(45~15), 사망 0.5초 뒤 연쇄 폭발</td><td>-</td><td>주황 → 빨강</td></tr>
</tbody></table></div>
<h4>보스는 비용과 조건만으로 거리별 패턴이 나옴</h4>
<div class="tw">
<table>
<thead><tr><th>카드</th><th>조건 → 결과</th><th>동작</th></tr></thead>
<tbody>
<tr><td>Boss_MeleeCombo</td><td>inAttackRange → playerHurt</td><td>2연타 (분노 후 3연타)</td></tr>
<tr><td>Boss_Charge</td><td>seesPlayer, chargeReady → playerHurt</td><td>빨간 장판 1초 → 20m 질주, 빗나가면 뒤돌기 1.2초 동안 약점(피해 1.5배)</td></tr>
<tr><td>Boss_JumpSlam</td><td>seesPlayer, jumpReady → playerHurt</td><td>착지점 빨간 원 → 포물선 점프 → 범위 피해</td></tr>
<tr><td>Boss_Rage</td><td>lowHealth → enraged</td><td>HP 50%에서 행동 중단 후 포효(무적 2초) → 가속, 1회</td></tr>
</tbody></table></div>
<ul><li>chargeReady(8~25m + 시야 + 쿨), jumpReady(6~16m + 쿨)는 카드가 직접 계산하는 컨텍스트 조건</li><li>멀면 돌진, 중간이면 점프, 가까우면 연타 → 순서를 짜지 않고 비용과 조건만으로 구현</li></ul>
<h4>GOAP 위에 얹은 장치 4종</h4>
<ul><li><strong>거리별 비용</strong><br>Chase는 가까우면 싸고 Charge는 멀면 쌈 → 멀면 돌진, 가까우면 추적 (0.2초마다 갱신)</li><li><strong>토큰</strong><br>HeavyAttack 동시 1, Rush 동시 2, 자리가 없으면 플래너가 즉시 다른 카드 선택, 보유자 사망 시 자동 반납</li><li><strong>끊기지 않는 패턴</strong><br>돌진 중 시야각 이탈로 재계획 반복 → bUninterruptible 카드는 스스로 끝날 때까지 유지, 시간 초과 종료 조건 필수</li><li><strong>의도 전달</strong><br>로봇 눈 LED 색(파랑 순찰, 노랑 발견, 빨강 강공격 예고, 시안 충전 중, 주황 갑옷 파괴, 꺼짐 기절) + 기계음</li></ul>
<h4>감각 4종으로 전투 진입</h4>
<div class="tw">
<table>
<thead><tr><th>감각</th><th>처리</th></tr></thead>
<tbody>
<tr><td>시야</td><td>seesPlayer = true, 15m 안 동료에게 알림</td></tr>
<tr><td>시야 놓침</td><td>마지막 위치 저장 → 조사</td></tr>
<tr><td>피격</td><td>즉시 전투, 5초 안에 못 보면 마지막 위치 조사</td></tr>
<tr><td>소리, 접촉</td><td>그쪽으로 고개 돌림 + 조사 (총소리 25m)</td></tr>
</tbody></table></div>
<ul><li>측정: 18m 뒤 피격 → 돌진 → 약 2초 만에 근접 명중 / 4m 뒤 → 추적 → 약 1.3초 만에 명중</li><li>NavMesh 밖 대응: 원거리는 제자리 반격, 근거리는 시야가 보이면 직선 접근, 높은 곳에 갇히면 포물선 점프</li></ul>
<h4>적의 성격은 카드 구성과 비용으로 구분</h4>
<div class="tw">
<table>
<thead><tr><th>적</th><th>카드</th><th>성격</th></tr></thead>
<tbody>
<tr><td>원거리</td><td>Patrol, Idle, Investigate, Chase, Dodge, TakeCover, ShootStanding, ShootFromCover, Reload</td><td>엄폐하며 사격</td></tr>
<tr><td>근거리</td><td>Patrol, Idle, Investigate, Chase, Charge, Dodge, MeleeAttack</td><td>멀면 돌진, 가까우면 추적</td></tr>
<tr><td>안드로이드</td><td>원거리 9종 + RechargeShield, Overdrive</td><td>방어층 반응만 추가해 적은 비용으로 다른 적</td></tr>
<tr><td>엘리트 안드로이드</td><td>안드로이드 + 실드</td><td>실드 파괴 시 물러나 충전 → 밀어붙이기 보상</td></tr>
<tr><td>메크</td><td>Patrol, Idle, Investigate, Advance, ShootStanding, Suppress, Stomp, VentCore, Reload</td><td>지능 1, 엄폐와 회피 없이 전진, 갑옷 파괴 시 코어 노출</td></tr>
<tr><td>크롤러</td><td>Patrol, Idle, Investigate, SelfDestruct</td><td>엄폐 플레이를 깨는 페이싱 도구</td></tr>
<tr><td>보스</td><td>Chase + 보스 카드 4종</td><td>돌진, 점프, 연타, 분노</td></tr>
</tbody></table></div>
<h4>방 구성으로 적 조합의 역할을 검증</h4>
<div class="tw">
<table>
<thead><tr><th>방</th><th>1웨이브</th><th>2웨이브</th><th>의도</th></tr></thead>
<tbody>
<tr><td>첫 로봇</td><td>안드로이드 2</td><td>원거리 1, 안드로이드 1</td><td>탄종 차이 체감</td></tr>
<tr><td>압박</td><td>안드로이드 2</td><td>메크 1, 크롤러 2</td><td>메크가 밀고 크롤러가 엄폐를 깸</td></tr>
<tr><td>엘리트</td><td>엘리트 안드로이드 1, 안드로이드 2</td><td>크롤러 3</td><td>실드 충전 → 밀어붙이기</td></tr>
<tr><td>크롤러 미로</td><td>크롤러 2, 안드로이드 1</td><td>메크 1, 크롤러 1</td><td>좁은 길에서 위치 강요</td></tr>
</tbody></table></div>
<div class="decide"><span class="mono">확정 사항</span><ul><li>새 적 = AIC 자식 BP 하나 + 카드 선택, 새 행동 = 카드 하나 추가</li><li>적의 성격은 비용과 지능으로 조절 (TakeCover 5/1 → 지능 높은 적만 엄폐 선호)</li><li>보스 패턴은 기본 bUninterruptible + 시간 초과 종료 조건 필수</li><li>강한 예고 공격은 토큰으로 동시 제한, 로봇의 의도는 눈 LED 색으로 전달</li></ul></div>
<h2><span class="mono">04</span> 회고</h2>

<div class="tw">
<table>
<thead><tr><th>구분</th><th>내용</th></tr></thead>
<tbody>
<tr><td>Keep</td><td>보스, 로봇 설계 문서 작성 당일 BP 구현까지 완료</td></tr>
<tr><td>Keep</td><td>PIE 로그로 "18m 뒤 피격 → 약 2초 만에 명중" 같은 동작을 수치로 기록</td></tr>
<tr><td>Keep</td><td>설계 근거를 [F.E.A.R.] [일반] [제안] [현재] 태그로 구분해 검증된 이론과 가안을 분리</td></tr>
<tr><td>Keep</td><td>GOAP 설계 기준을 AI 스킬로 만들어 새 카드마다 같은 기준으로 검토</td></tr>
<tr><td>Problem</td><td>BP 부모 변경 MCP 명령이 에디터를 크래시시켜 저장 안 한 보스 작업 소실</td></tr>
<tr><td>Problem</td><td>조건이 잠깐 깨질 때마다 보스 돌진, 안드로이드 폭주가 재시작되는 재계획 반복</td></tr>
<tr><td>Problem</td><td>MCP로는 PIE 안 조준, 사격 입력이 불가해 전투 결과 항목은 직접 플레이로만 확인 가능</td></tr>
<tr><td>Problem</td><td>눈 LED와 기계음이 호스트에서만 보여 협동 클라이언트 미지원</td></tr>
<tr><td>Next Rule</td><td>BP 부모는 생성 시 지정, 단계마다 저장</td></tr>
<tr><td>Next Rule</td><td>패턴형 카드는 처음부터 bUninterruptible + 시간 초과 조건으로 설계</td></tr>
<tr><td>Next Rule</td><td>BP DSL 함수 인자는 키워드 인자로 통일</td></tr>
<tr><td>Next Rule</td><td>전투 결과가 필요한 검증은 직접 플레이 항목으로 처음부터 분리</td></tr>
</tbody></table></div>
<p>AI와 함께 10일 동안 작업한 방식은 AI 활용 경험 폴더의 「언리얼프로젝트A AI 활용 경험」에 정리</p>
`
},
{
  folder: 'MoreMustMush', type: '경험 문서', date: '2026.09 - 11',
  title: 'MoreMustMush 프로젝트 정리',
  sum: '버섯 핀볼 인크리멘탈을 itch.io에 출시하고 안드로이드 방치형으로 전환하기까지의 기획서 4종(업그레이드, 시스템, 튜토리얼, 모바일 컨셉)을 한 문서로 묶음',
  link: '',
  sources: [
    { title: '업그레이드 기획서', date: '2026.10.02', link: '' },
    { title: '시스템 기획서', date: '2026.10.08', link: '' },
    { title: '튜토리얼 기획서', date: '2026.10.15', link: '' },
    { title: '모바일 컨셉 기획서', date: '2026.11.12', link: '' }
  ],
  body: `
<p class="lead">핀볼로 버섯을 부숴 수확하는 반자동 인크리멘탈, PC 웹판 itch.io 출시 후 같은 IP를 안드로이드 방치형으로 재설계</p>
<ol class="dtoc"><li><span class="mono">01</span> 핵심 요약</li><li><span class="mono">02</span> 업그레이드 기획서</li><li><span class="mono">03</span> 시스템 기획서</li><li><span class="mono">04</span> 튜토리얼 기획서</li><li><span class="mono">05</span> 모바일 컨셉 기획서</li><li><span class="mono">06</span> 회고</li></ol>
<h2><span class="mono">01</span> 핵심 요약</h2>

<div class="tw">
<table>
<tbody>
<tr><th>기간</th><td>2026.09 - 2026.11 (모바일 전환 2026.10 - 11)</td></tr>
<tr><th>팀</th><td>숨쉬었음청년, 기획 5인 (모바일 전환 4인, 브랜치별 협업)</td></tr>
<tr><th>장르</th><td>캐주얼 인크리멘탈 (PC 웹) → 방치형 RPG (Android)</td></tr>
<tr><th>본인</th><td>시스템, 데이터 기획, Unity 구현, 로그 수집</td></tr>
<tr><th>본인 (모바일)</th><td>방치형 전환 기획, 밸런스 기준 결정, 최적화와 기능 구현 지시, 확인</td></tr>
<tr><th>AI</th><td>Claude로 로그 서버 코드와 쿼리 작성, 모바일 기능 구현과 밸런스 검산</td></tr>
<tr><th>출시</th><td>itch.io 웹 + exe, 구글 플레이 출시 준비</td></tr>
</tbody></table></div>
<h4>기여와 결과</h4>
<div class="tw">
<table>
<thead><tr><th>Before</th><th>Action</th><th>After</th></tr></thead>
<tbody>
<tr><td>업그레이드 3개 트리, 수확기 4종 데이터</td><td>Excel 게임 DB(MMM_DB.xlsx) 설계, ID 앞자리 규칙(1nnn 공격, 2nnn 스킬, 3nnn 재화)</td><td>직접 편집하는 Excel DB로 관리하고 Unity에 연동</td></tr>
<tr><td>첫 보스(10스테이지)에 도전한 51명 중 16명만 클리어</td><td>웹 빌드에 로그 수집을 연결해 병목 확인</td><td>보스 위치를 14, 24, 34스테이지로 변경</td></tr>
<tr><td>장기 목표가 없어 접속 동기 저하</td><td>세계수, 꼬마버섯 호감도, 오프라인 정산 추가</td><td>꾸미기와 농장 요소로 장기 목표 보완</td></tr>
<tr><td>웹판 출시 후 플랫폼 확장 필요</td><td>리소스 재활용 범위를 정한 모바일 컨셉 기획서 작성</td><td>2주 안 방치형 전환 목표와 콘텐츠 범위 확정</td></tr>
</tbody></table></div>
<h4>출시 후 지표와 변경</h4>
<div class="tw"><table><thead><tr><th>첫 보스</th><th>변경 전</th><th>변경 후</th></tr></thead><tbody>
<tr><td>등장 스테이지</td><td>10</td><td>14</td></tr>
<tr><td>도전 유저</td><td>51명</td><td>11명</td></tr>
<tr><td>클리어 유저</td><td>16명</td><td>11명</td></tr>
<tr><td>클리어율</td><td>31%</td><td>100%</td></tr>
</tbody></table></div>
<p>변경 후 표본이 11명이고 도전 시점과 성장 상태가 달라 두 비율은 직접 비교 불가, 참고용으로만 기록</p>
<h4>핵심 루프</h4>
<ul><li>게임 플레이 → 재화 정산 → 도감 기록 → 업그레이드</li><li>스테이지 15초, 수확기(핀볼)를 튕겨 시작 후 슬라이드바로 받아쳐 버섯 군락 파괴</li><li>세션 10분 이내, 엔딩까지 약 2시간(초안), 엔딩 후 무한 플레이</li><li>유료 가챠, 장시간 방치 수익화 미포함</li></ul>
<h4>문서 흐름</h4>
<div class="tw">
<table>
<thead><tr><th>날짜</th><th>문서</th><th>해결한 문제</th></tr></thead>
<tbody>
<tr><td><span class="mono">09.29 - 10.02</span></td><td>업그레이드 기획서</td><td>MVP에서 무엇을 강화하는지, 성장 곡선의 뼈대</td></tr>
<tr><td><span class="mono">10.06 - 10.08</span></td><td>시스템 기획서</td><td>인게임 규칙부터 아웃게임, DB, 예외 처리까지 구현 기준</td></tr>
<tr><td><span class="mono">10.15</span></td><td>튜토리얼 기획서</td><td>신규 플레이어가 루프를 한 바퀴 도는 흐름</td></tr>
<tr><td><span class="mono">11.11 - 11.12</span></td><td>모바일 컨셉 기획서</td><td>웹판을 2주 안에 방치형으로 옮기는 범위</td></tr>
</tbody></table></div>
<h2><span class="mono">02</span> 업그레이드 기획서</h2>
<p class="dmeta2 mono">Ver.01 2026.09.29 → Ver.02 10.02 수확기 종류 추가</p>
<h3 class="docsec">인크리멘탈의 성장 곡선이 되는 강화 구조를 시스템보다 먼저 확정</h3>

<h4>강화를 3개 트리로 분류</h4>
<ul><li><strong>재화 강화 트리</strong><br>재화 증가량, 버섯 수, 스테이지 크기 (버섯 수와 스테이지 크기도 결국 재화 수급 증가로 이어져 이 트리에 포함)</li><li><strong>스킬 강화 트리</strong><br>수확기가 버섯이나 슬라이드바를 칠 때 n% 확률로 발동하는 패시브, 스킬마다 발동 대상 상이</li><li><strong>수치 강화 트리</strong><br>수확기 공격력, 속도, 개수, 스테이지 시간, 구조물, 슬라이드 길이 (아래 그림의 수치 강화형과 스테이지 강화를 합친 트리)</li></ul>
<figure class="dfig"><img src="docs/mmm-upgrade-5.jpg" alt="업그레이드 분류: 수치, 재화, 확률 스킬, 스테이지" loading="lazy"><figcaption>업그레이드 분류: 수치, 재화, 확률 스킬, 스테이지</figcaption></figure>
<h4>수확기 4종으로 빌드 방향 분리</h4>
<div class="tw">
<table>
<thead><tr><th>수확기</th><th>특성</th></tr></thead>
<tbody>
<tr><td>기본</td><td>평균적인 스탯</td></tr>
<tr><td>골드</td><td>재화 획득량 증가, 공격력 감소</td></tr>
<tr><td>데미지</td><td>공격력, 크기 증가 / 속도, 치명타 확률 감소</td></tr>
<tr><td>치명타</td><td>치명타 확률, 피해량 증가 / 공격력, 크기 감소</td></tr>
</tbody></table></div>
<figure class="dfig"><img src="docs/mmm-upgrade-6.jpg" alt="수확기 종류" loading="lazy"><figcaption>수확기 종류</figcaption></figure>
<div class="decide"><span class="mono">확정 사항</span><ul><li>재화, 스킬, 수치 3개 트리 구조</li><li>업그레이드 ID 앞자리 규칙 → MMM_DB.xlsx Upgrade 시트에 반영</li><li>수확기 4종의 스탯 트레이드오프</li></ul></div>
<h2><span class="mono">03</span> 시스템 기획서</h2>
<p class="dmeta2 mono">Ver.01 2026.10.06 초안 → 인게임 플로우차트, 예외 처리 추가 → 버섯 농장, 의뢰 반영</p>
<h3 class="docsec">5인 팀이 같은 기준으로 구현하도록 인게임부터 DB까지 한 문서로 정의</h3>

<figure class="dfig"><img src="docs/mmm-system-06.jpg" alt="시스템 개요: 게임, 업그레이드, 도감과 코어 루프" loading="lazy"><figcaption>시스템 개요: 게임, 업그레이드, 도감과 코어 루프</figcaption></figure>
<h4>스테이지는 15초, 시간이 끝나면 무조건 정산</h4>
<ul><li><strong>시작 전</strong><br>드래그 앤 드롭으로 시작하기 전까지 타이머 정지</li><li><strong>진행</strong><br>기본 15초, 스킬과 업그레이드로 증가, 시작 후 슬라이드바 조작으로 전환</li><li><strong>종료</strong><br>0초가 되면 어떤 상태든 정산 화면</li></ul>
<h4>스테이지 요소와 보스</h4>
<ul><li><strong>수확기</strong><br>공격 주체, 떨어져도 사망 없음, 공방에서 구매해 여러 종류 장착 (같은 종류 중복 불가)</li><li><strong>슬라이드바</strong><br>받아치면 버프</li><li><strong>버섯 군락</strong><br>HP 0이면 수확, 레어도가 높을수록 HP 증가, 방해 요소를 가진 군락 존재</li><li><strong>보스</strong><br>10스테이지마다 등장(출시 후 14, 24, 34로 변경), 실패 시 스테이지 골드 -20% → 보스 실패가 일반 스테이지보다 효율이 좋아지지 않게 조정</li></ul>
<h4>숲 장치 3종으로 경로 변화</h4>
<div class="tw">
<table>
<thead><tr><th>장치</th><th>효과</th></tr></thead>
<tbody>
<tr><td>그루터기</td><td>반사되며 공격력 증가, 부딪히면 점수</td></tr>
<tr><td>도토리 스위치 (3개 세트)</td><td>모두 점등하면 5초 동안 점수 2배</td></tr>
<tr><td>이끼길</td><td>지나가면 2초 동안 1.4배 가속</td></tr>
</tbody></table></div>
<figure class="dfig"><img src="docs/mmm-system-13.jpg" alt="숲 장치 종류와 효과" loading="lazy"><figcaption>숲 장치 종류와 효과</figcaption></figure>
<h4>재화 3종의 역할 분리</h4>
<div class="tw">
<table>
<thead><tr><th>재화</th><th>역할</th><th>소모처</th></tr></thead>
<tbody>
<tr><td>골드</td><td>주 재화</td><td>노드 강화, 수확기 구매와 강화, 세계수</td></tr>
<tr><td>균사석</td><td>중간 허들</td><td>노드 강화, 세계수</td></tr>
<tr><td>다이아</td><td>꾸미기</td><td>스킨</td></tr>
</tbody></table></div>
<ul><li><strong>도감</strong><br>해금 조건 달성 시 새 버섯이 다음 스테이지부터 등장, 수집률에 따라 버프</li><li><strong>의뢰</strong><br>하루 3개 꼬마 부탁, 7회 달성 시 주간 보상 "꼬마의 상자"</li></ul>
<h4>세계수로 장기 목표 보완</h4>
<ul><li>장기 목표가 없어 접속 동기를 잃는 문제 → 꾸미기, 농장 요소로 보완</li><li>꼬마버섯 8종이 세계수 단계마다 하나씩 해금, 좋아하는 버섯 선물 시 호감도 상승 (Lv당 수확 대성공 확률 +1%)</li><li>미접속 중에도 시간 비례 정산, 최대 8시간 보관</li></ul>
<h4>부록: DB 스키마와 예외 처리</h4>
<ul><li>DB 스키마, 클래스 다이어그램</li><li>오류 코드별 예외 처리: E101 방치 보상, E201 구매 실패, E301 로딩 초과, S101 초당 10건 이상 로그 시 UID 격리</li></ul>
<figure class="dfig"><img src="docs/mmm-system-28.jpg" alt="DB 스키마" loading="lazy"><figcaption>DB 스키마</figcaption></figure>
<div class="decide"><span class="mono">확정 사항</span><ul><li>15초 스테이지, 실패 시 골드 -20%, 10스테이지마다 보스(출시 후 14, 24, 34로 변경)</li><li>골드, 균사석, 다이아 3종 재화 체계</li><li>세계수와 오프라인 정산(최대 8시간)으로 재접속 동기 확보</li><li>DB 스키마와 오류 코드 → 구현과 로그 수집 기준</li></ul></div>
<h2><span class="mono">04</span> 튜토리얼 기획서</h2>
<p class="dmeta2 mono">Ver.01 2026.10.15</p>
<h3 class="docsec">버튼을 필요한 순간에 하나씩 열어 첫 루프를 직접 돌게 유도</h3>

<h4>처음엔 공방, 옵션, 게임 시작만 노출</h4>
<ul><li>첫 시작 → 업그레이드 → 3스테이지 클리어 시 도감 → 5스테이지 클리어 시 날씨</li><li>도감 일정 수 해금 시 세계수 → 첫 실패 시 보스 버튼 → 첫 보스 클리어 시 의뢰, 스킨</li></ul>
<figure class="dfig"><img src="docs/mmm-tutorial-6.jpg" alt="진행 흐름도와 처음 열려 있는 버튼" loading="lazy"><figcaption>진행 흐름도와 처음 열려 있는 버튼</figcaption></figure>
<h4>스테이지 구성으로 조작부터 익힘</h4>
<ul><li>1~2스테이지 버섯 1개, 3~4스테이지 버섯 2개로 시작</li><li>이후 기본 스테이지(랜덤 버섯), 14스테이지 전후 거대 버섯 등장</li></ul>
<h4>다음 행동 하나만 보이게 하는 연출</h4>
<ul><li><strong>첫 게임</strong><br>수확기를 위로 스와이프하는 방향을 점멸로 안내, 스와이프 후 게임 화면만 남김</li><li><strong>첫 클리어 후</strong><br>슬라이드바 노드만 남기고 블러, 카메라 줌아웃으로 해금할 노드 노출, 아직 못 찍는 노드는 숨김</li><li><strong>첫 업그레이드 후</strong><br>"수확하러 가기" 버튼 점멸로 게임 복귀 유도</li></ul>
<figure class="dfig"><img src="docs/mmm-tutorial-8.jpg" alt="첫 스테이지 클리어 후 업그레이드 유도" loading="lazy"><figcaption>첫 스테이지 클리어 후 업그레이드 유도</figcaption></figure>
<div class="decide"><span class="mono">확정 사항</span><ul><li>버튼 단계 해금 순서</li><li>1~4스테이지 버섯 수 고정</li><li>점멸, 블러, 줌아웃 연출 규칙</li></ul></div>
<h2><span class="mono">05</span> 모바일 컨셉 기획서</h2>
<p class="dmeta2 mono">2026.10.29 전환 논의 시작 → V0.1 2026.11.11 초안 → V0.2 11.12 윤문, 시각화</p>
<h3 class="docsec">기존 리소스를 재활용해 2주 안에 방치형 RPG로 전환</h3>

<h4>방치형을 고른 근거</h4>
<ul><li>2026.11.04 구글 플레이 기준 캐주얼, 방치형이 순위권(30위 안)</li><li>꼬마버섯, 버섯, 수확기 리소스와 인게임, 세계수 시스템 재활용 → 기능 구현과 추가 기획만으로 2주 전환 가능</li></ul>
<figure class="dfig"><img src="docs/mmm-mobile-06.jpg" alt="원페이지 기획서: 코어 메카닉과 순환 구조" loading="lazy"><figcaption>원페이지 기획서: 코어 메카닉과 순환 구조</figcaption></figure>
<h4>큰 흐름 전투 → 성장 → 세계수, 보조 흐름 던전 → 뽑기 → 세계수</h4>
<ul><li><strong>방치 전투</strong><br>꼬마버섯이 적을 쉬지 않고 공격, 적 처치 시 골드, 보스 처치 시 균사석, 골드로 공격력, 체력, 공격 속도, 치명타 강화</li><li><strong>꼬마버섯</strong><br>뽑기 조각으로 레벨업, Lv.5, 10에 외형 성장과 공격 배율 상승, 패시브 해금 / 서포터, 범위 딜러, 보스 데미지, 치명타, 공격 속도로 역할 분담</li><li><strong>장비, 도감</strong><br>무기(공격력), 방어구(체력)의 장착 효과와 보유 효과 분리 / 도감 영구 버프: 식용(공격력), 약용(체력), 독성(공격 속도)</li></ul>
<ul><li><strong>뽑기</strong><br>균사석 사용, 중복은 조각 변환, 뽑기 레벨에 따라 일반 → 희귀 → 영웅 → 전설 해금</li><li><strong>세계수</strong><br>골드와 균사석 소모처, 가구 설치로 영구 버프, 세계수 레벨로 성장 가시화</li></ul>
<figure class="dfig"><img src="docs/mmm-mobile-09.jpg" alt="방치형 전투와 업그레이드 시스템" loading="lazy"><figcaption>방치형 전투와 업그레이드 시스템</figcaption></figure>
<h4>보상형 광고는 D-1 리텐션용 일일 보상</h4>
<ul><li>한국 시간 00시 초기화</li><li>룰렛 하루 3회 (1회 후 5분 쿨타임), 1시간마다 1분간 광고 상자</li><li>방치 정산 2배, 뽑기별 무료 1회, 던전별 추가 입장 2회</li></ul>
<figure class="dfig"><img src="docs/mmm-mobile-17.jpg" alt="보상형 광고 구조" loading="lazy"><figcaption>보상형 광고 구조</figcaption></figure>
<div class="decide"><span class="mono">확정 사항</span><ul><li>리소스 재활용 기반 2주 전환 범위</li><li>꼬마버섯 역할 분담과 조각 성장</li><li>일일 보상형 광고 구성</li><li>방치형 밸런스는 역할을 나눈 AI 에이전트로 계산과 검증 (「MoreMustMush 모바일 AI 활용 경험」)</li></ul></div>
<h2><span class="mono">06</span> 회고</h2>

<div class="tw">
<table>
<thead><tr><th>구분</th><th>내용</th></tr></thead>
<tbody>
<tr><td>Keep</td><td>업그레이드 데이터를 Excel DB로 분리하고 ID 앞자리로 종류 구분</td></tr>
<tr><td>Keep</td><td>로그 수집 서버를 붙여 밸런스 판단에 활용 (「Cloudflare 로그 서버 연결」)</td></tr>
<tr><td>Keep</td><td>기존 리소스와 시스템을 재활용해 플랫폼 전환 범위를 2주로 한정</td></tr>
<tr><td>Problem</td><td>초기 시스템에 장기 목표가 없어 접속 동기 저하 → 세계수, 의뢰를 개발 중 추가</td></tr>
<tr><td>Problem</td><td>보스 실패가 일반 스테이지보다 효율이 좋아질 수 있는 구조 → 실패 시 골드 -20%로 보정</td></tr>
<tr><td>Next Rule</td><td>장기 목표와 재화 소모처는 첫 시스템 설계 단계에서 함께 정의</td></tr>
<tr><td>Next Rule</td><td>실패 보상이 성공 보상보다 효율이 높아지지 않는지 보상 설계 시 먼저 점검</td></tr>
</tbody></table></div>
`
},
{
  folder: '심비온', type: '경험 문서', date: '2026.07 - 09',
  title: '심비온 프로젝트 정리',
  sum: '5인 기획 팀이 만들어 itch.io에 출시한 2D 횡스크롤 액션 플랫포머. 시스템 기획서와 절차적 생성, 맵 툴, 출시 후 관리를 한 문서로 묶음',
  link: '',
  sources: [
    { title: '시스템 기획서', date: '2026.09.02', link: '' }
  ],
  body: `
<p class="lead">2D 횡스크롤 액션 플랫포머, 5인 기획 팀이 바이브 코딩(AI로 코드 작성)으로 구현해 itch.io 1.00 출시</p>
<ol class="dtoc"><li><span class="mono">01</span> 핵심 요약</li><li><span class="mono">02</span> 시스템 기획서</li><li><span class="mono">03</span> 절차적 생성 구현</li><li><span class="mono">04</span> 맵 툴 개발</li><li><span class="mono">05</span> 출시 후 사후 관리</li><li><span class="mono">06</span> 회고</li></ol>
<h2><span class="mono">01</span> 핵심 요약</h2>

<div class="tw">
<table>
<tbody>
<tr><th>기간</th><td>2026.07.20 - 09.03 (46일, 사후 관리 포함)</td></tr>
<tr><th>팀</th><td>5명, 기획 5</td></tr>
<tr><th>본인</th><td>메인 시스템 기획과 구현, 절차적 생성 R&amp;D, 맵 툴, 빌드와 사후 관리</td></tr>
<tr><th>팀원</th><td>시스템 기획서 데모 초안, 프리팹 맵 제작</td></tr>
<tr><th>AI</th><td>바이브 코딩으로 코드 작성</td></tr>
<tr><th>출시</th><td>itch.io 1.00</td></tr>
<tr><th>구조</th><td>일반 스테이지 → 보스 러시, 총 9스테이지, 캐릭터 2종</td></tr>
</tbody></table></div>
<h4>기여와 결과</h4>
<div class="tw">
<table>
<thead><tr><th>Before</th><th>Action</th><th>After</th></tr></thead>
<tbody>
<tr><td>팀원 데모 초안이 구현 기준으로 쓰기엔 빈 곳이 많음</td><td>흐름도, 캐릭터 속성, 몬스터 FSM, 예외 처리까지 시스템 기획서 확장</td><td>5인 각자 구현 시 같은 기준 문서 사용</td></tr>
<tr><td>기본 시스템을 일정보다 먼저 끝내 버퍼 5일 발생</td><td>절차적 생성 R&amp;D 선행, 오류의 약 70%가 맵 꼬임임을 확인</td><td>절차적 생성 폐기, 레벨 디자이너가 만든 프리팹 방식으로 전환</td></tr>
<tr><td>레벨 디자이너가 맵을 만들 도구 없음</td><td>브러시 칠하기, 규칙 검사, 폴더 인식 방식 맵 툴 개발</td><td>맵 툴을 프리팹 제작 도구로 재편</td></tr>
<tr><td>"반복되는 일반 스테이지가 늘어짐" 피드백</td><td>1스테이지는 학습 구간 유지, 2~8스테이지 보스러시로 변경</td><td>재밌다는 평가를 받은 보스 비중 확대</td></tr>
</tbody></table></div>
<h4>문서 흐름</h4>
<div class="tw">
<table>
<thead><tr><th>시기</th><th>문서, 작업</th><th>내용</th></tr></thead>
<tbody>
<tr><td><span class="mono">07.29</span></td><td>시스템 기획서 Ver.01</td><td>팀원 데모 초안</td></tr>
<tr><td><span class="mono">07 - 09</span></td><td>절차적 생성 R&amp;D, 맵 툴</td><td>랜덤 맵 시도 → 프리팹 방식 전환, 맵 툴을 프리팹 제작 도구로</td></tr>
<tr><td><span class="mono">08.12</span></td><td>시스템 기획서 Ver.02</td><td>초안을 이어받아 수정, 확장</td></tr>
<tr><td><span class="mono">08.27 - 09.03</span></td><td>출시 후 사후 관리</td><td>피드백 반영, 2~8스테이지 보스러시</td></tr>
<tr><td><span class="mono">09.02</span></td><td>시스템 기획서 Ver.03</td><td>업데이트</td></tr>
</tbody></table></div>
<h2><span class="mono">02</span> 시스템 기획서</h2>
<p class="dmeta2 mono">Ver.01 2026.07.29 팀원 초안 → Ver.02 08.12 수정, 확장 → Ver.03 09.02</p>
<h3 class="docsec">팀원 초안을 이어받아 5인이 같은 기준으로 구현하는 문서로 확장</h3>

<h4>유저 행동은 전투 → 성장 → 보스 전투</h4>
<ul><li>메인 화면에서 세이브 유무에 따라 이어하기, 새로하기 분기</li><li>캐릭터 선택 → 스테이지 → 보스 러시</li></ul>
<figure class="dfig"><img src="docs/sy-04.jpg" alt="시스템 흐름도" loading="lazy"><figcaption>시스템 흐름도</figcaption></figure>
<h4>메카닉 3종</h4>
<ul><li><strong>전투</strong><br>몬스터 전투, 보스는 패턴 기반</li><li><strong>증강</strong><br>보스 클리어 시 3가지 선택지로 강화</li><li><strong>성장</strong><br>몬스터 처치로 경험치, 강화 포인트로 장비와 스킬 강화</li></ul>
<h4>9스테이지, 모든 보스 처치 시 엔딩</h4>
<ul><li>일반 스테이지 후 보스 러시, 왼쪽에서 오른쪽으로 진행</li><li>일반 스테이지는 엘리트 전멸 시 다음 포탈, 보스 처치 시 체력 50% 회복 후 다음 포탈</li><li>스테이지 진입 시 데이터 기록 → 다음 실행에서 이어하기, 새로하기는 초기화 확인 팝업</li></ul>
<div class="tw">
<table>
<thead><tr><th>타일</th><th>통과</th><th>역할</th></tr></thead>
<tbody>
<tr><td>땅</td><td>불가</td><td>주 이동 공간</td></tr>
<tr><td>벽</td><td>불가</td><td>경로 제한</td></tr>
<tr><td>플랫폼</td><td>가능</td><td>패턴 회피와 이동 확장</td></tr>
</tbody></table></div>
<h4>캐릭터 2종으로 플레이 방식 분리</h4>
<ul><li><strong>플레이어 1</strong><br>근거리, 기생충 장착, 다양한 스킬 조합</li><li><strong>플레이어 2</strong><br>원거리, 탄창과 재장전, 정해진 스킬 사용</li><li><strong>공통</strong><br>HP, 공격력, 공격 속도, 이동 속도, 경험치, 레벨, 점프, 스킬 4칸 / 조작: 기본 공격 Z, 대쉬 Shift(좌우만), 훅 공격 X</li></ul>
<figure class="dfig"><img src="docs/sy-08.jpg" alt="플레이어블 캐릭터" loading="lazy"><figcaption>플레이어블 캐릭터</figcaption></figure>
<h4>레벨, 스킬, 기생충</h4>
<ul><li>레벨 최대 20, 2레벨마다 선택지로 특성 강화, 플레이어 1은 2레벨마다 기생충 획득</li><li>엘리트, 보스 처치 포인트로 기생충 스킬 강화: 기능 강화(투사체 +1), 수치 강화(데미지, 지속 시간)</li><li>기생충은 장비 4칸에 장착, 기생충마다 스킬 보유, 공격력이 플레이어에게 합산</li></ul>
<figure class="dfig"><img src="docs/sy-12.jpg" alt="기생충 시스템" loading="lazy"><figcaption>기생충 시스템</figcaption></figure>
<h4>몬스터는 등급별 패턴 수로 구분</h4>
<div class="tw">
<table>
<thead><tr><th>등급</th><th>패턴</th></tr></thead>
<tbody>
<tr><td>일반</td><td>기본 공격만</td></tr>
<tr><td>엘리트</td><td>기본 공격 + 패턴 1종</td></tr>
<tr><td>보스</td><td>기본 공격 + 패턴 2~9종</td></tr>
</tbody></table></div>
<ul><li>FSM: 정찰 → 플레이어 인식 시 추적 → 사거리 안이면 공격, HP 0 이하면 사망</li><li>보스러시: 보스 전투 → 보상 선택 → 다음 보스 전투</li></ul>
<h4>예외 처리</h4>
<ul><li>아래 입력 시 밑에 땅이나 플랫폼이 없으면 하강 불가</li><li>벽 너머로는 투사체와 공격 판정 미통과</li><li>4번째 보스(슬라임)에게 다른 캐릭터로 사망 시 슬라임 캐릭터로 강제 변경 (3번째 보스부터 플레이 가능)</li><li>플레이어 2는 기생충 장비 미사용</li></ul>
<div class="decide"><span class="mono">확정 사항</span><ul><li>전투 → 성장 → 보스 전투 흐름, 9스테이지와 엔딩 조건</li><li>근거리, 원거리 캐릭터 2종 차별화</li><li>레벨 20, 2레벨마다 특성 선택, 기생충 4칸 장비</li><li>등급별 패턴 수와 FSM, 예외 처리 규칙, 데이터 스키마 (부록)</li></ul></div>
<h2><span class="mono">03</span> 절차적 생성 구현</h2>
<p class="dmeta2 mono">2026.07 - 09</p>
<h3 class="docsec">버퍼 5일로 랜덤 맵을 시도했으나 경험 설계가 어려워 프리팹으로 전환</h3>

<h4>목표</h4>
<ul><li>회차마다 반복되지 않는 스테이지</li><li>1스테이지: 일반 방 3, 엘리트 방 1, 보스 방 1</li><li>몬스터별 전투력, 스테이지 총 전투력(±2)에 맞춰 생성</li></ul>
<h4>생성 규칙을 정하고 QA로 보강</h4>
<ul><li>시작과 끝은 반드시 연결, 서브 경로는 최대 2갈래로 메인 경로에 합류</li><li>낙사 방지 바닥 생성, 몬스터는 떨어지는 위치 통과 불가</li><li>플레이어 키 1.3배 높이로 경계, 층 최대 5개, 갈 수 없는 공간 생성 금지</li></ul>
<h4>규칙만으로는 레벨 디자인 경험이 나오지 않음</h4>
<ul><li>플랫폼 겹침, 몬스터가 플랫폼에 겹쳐 생성, 비슷한 맵 양식 반복</li><li>청크 단위 생성 추가: 소형, 중형, 대형, 엘리트 방, 보스 방, 시작, 출구 태그 (시작과 출구는 양 끝, 출구 앞에는 엘리트 방)</li></ul>
<div class="decide"><span class="mono">확정 사항</span><ul><li>버퍼 5일 전부 R&amp;D와 적용에 사용, 오류의 약 70%가 맵 꼬임</li><li>랜덤 스폰은 경험 유도가 어렵고, 청크 고정은 다양성이 부족</li><li>절차적 생성 폐기 → 레벨 디자이너가 일반, 보스 스테이지를 프리팹으로 직접 제작</li></ul></div>
<h2><span class="mono">04</span> 맵 툴 개발</h2>
<p class="dmeta2 mono">2026.07 - 09</p>
<h3 class="docsec">레벨 디자이너가 직접 프리팹 맵을 만들 수 있는 도구 제공</h3>

<h4>필수 기능</h4>
<ul><li>구조물 생성, 몹 배치, 시작과 출구 위치, 엘리트 생성</li></ul>
<h4>직접 배치하며 불편함을 찾아 개선</h4>
<ul><li>바닥, 벽, 플랫폼 기본 기능 → 그림 그리듯 칠하는 브러시, 스테이지 나누기 추가</li><li>몬스터 타입과 스테이지 타입 분리 → 스테이지별 맞는 맵 불러오기</li><li>enum 구조라 확장 불가 → Map/Prefab 폴더 인식 방식으로 변경, 생성 규칙 검사 추가</li><li>청크 시각화, 프리팹 추가 버튼, 스케일 고정 버그 수정</li></ul>
<div class="decide"><span class="mono">확정 사항</span><ul><li>절차적 생성 폐기와 함께 맵 툴을 프리팹 제작 도구로 재편</li><li>보스 방은 stage/boss 프리팹을 참고해 보스 전용 맵으로 제작</li></ul></div>
<h2><span class="mono">05</span> 출시 후 사후 관리</h2>
<p class="dmeta2 mono">2026.08.27 - 09.03</p>
<h3 class="docsec">출시 직후 피드백을 받아 일반 스테이지를 줄이고 보스러시로 개편</h3>

<ul><li><strong>팀</strong><br>업데이트 2, 마케팅 2, QA 1</li><li><strong>담당</strong><br>빌드 시스템 안정화, .exe 빌드 관리, 버그 수정</li><li><strong>목표</strong><br>꾸준한 업데이트 로그로 유저 유입 증가, 업데이트 안정화</li></ul>
<h4>피드백</h4>
<ul><li>기획반과 지인: "보스가 재밌다", "반복되는 일반 스테이지가 늘어진다"</li></ul>
<div class="decide"><span class="mono">확정 사항</span><ul><li>1스테이지는 학습 구간으로 유지</li><li>2~8스테이지를 보스러시로 변경해 일반 스테이지 축소, 보스 비중 확대</li><li>업데이트 이후 itch.io 인기순에 올라 첫 페이지 게재, 방문과 플레이 수(views)가 첫날보다 2배 증가</li></ul></div>
<h2><span class="mono">06</span> 회고</h2>

<div class="tw">
<table>
<thead><tr><th>구분</th><th>내용</th></tr></thead>
<tbody>
<tr><td>Keep</td><td>앞선 작업의 데모를 먼저 완성해 R&amp;D 시간 확보</td></tr>
<tr><td>Keep</td><td>출시 후 피드백을 바로 스테이지 구조 변경으로 연결</td></tr>
<tr><td>Problem</td><td>절차적 생성은 목표치를 위한 기준(제한 사항, 생성 규칙)을 세우기 어려워 오류의 약 70%가 맵 꼬임</td></tr>
<tr><td>Problem</td><td>맵 툴 기능이 많아 인수인계에 약 40분, "이거 어디 있어요?" 질문 반복</td></tr>
<tr><td>Problem</td><td>맵 크기, 청크 수를 불러오기 전까지 알 수 없어 즉각적인 시각 피드백 부족</td></tr>
<tr><td>Next Rule</td><td>랜덤 생성은 원하는 플레이 경험과 제한 기준을 먼저 정의한 뒤 착수</td></tr>
<tr><td>Next Rule</td><td>툴은 기능 수보다 찾기 쉬운 배치와 즉시 보이는 결과 우선</td></tr>
<tr><td>Next Rule</td><td>시스템 예외 처리를 기획 단계에서 함께 작성</td></tr>
</tbody></table></div>
<p>폴리싱 단계에서 팀이 함께 쓴 AI 스킬은 AI 활용 경험 폴더의 「심비온 팀 공용 AI 스킬」에 정리</p>
`
},
{
  folder: '체스 랜덤 디펜스', type: '경험 문서', date: '2026.07',
  title: '체스 랜덤 디펜스 프로젝트 정리',
  sum: '2인 팀 캐주얼 타워 디펜스. 팀장으로 작성한 컨셉 기획서와 AI 에셋 제작 기준인 비주얼 가이드를 한 문서로 묶음',
  link: '',
  sources: [
    { title: '컨셉 기획서', date: '2026.07.19', link: '' },
    { title: '비주얼 가이드', date: '2026.07.19', link: '' }
  ],
  body: `
<p class="lead">체스 기물을 뽑아 침략해 오는 흑 기물을 막는 캐주얼 타워 디펜스, PC에서 한 판 3분 목표</p>
<ol class="dtoc"><li><span class="mono">01</span> 핵심 요약</li><li><span class="mono">02</span> 컨셉 기획서</li><li><span class="mono">03</span> 비주얼 가이드</li></ol>
<h2><span class="mono">01</span> 핵심 요약</h2>

<div class="tw">
<table>
<tbody>
<tr><th>기간</th><td>2026.06 - 2026.07</td></tr>
<tr><th>팀</th><td>2명, 팀장 본인 + 시스템 구현 팀원 1명</td></tr>
<tr><th>본인</th><td>UI 제작, 콘텐츠 기획, 문서 작성, 리소스</td></tr>
<tr><th>팀원</th><td>시스템 구현</td></tr>
<tr><th>AI</th><td>기물, 배경 에셋 이미지 생성</td></tr>
<tr><th>키워드</th><td>타격감, 운빨, 전략</td></tr>
</tbody></table></div>
<h4>기여와 결과</h4>
<div class="tw">
<table>
<thead><tr><th>Before</th><th>Action</th><th>After</th></tr></thead>
<tbody>
<tr><td>2인 팀, 시스템 구현 담당 1명</td><td>원페이지로 방향을 먼저 맞추고 버전마다 기물 체계 추가</td><td>Ver.a1 원페이지 → Ver05 등급, 승급, 강화까지 단계적 확장</td></tr>
<tr><td>에셋을 AI로 생성</td><td>에셋 종류, 사용처, 색과 실루엣 규칙을 비주얼 가이드로 기록</td><td>백, 흑, 승급 기물과 UI를 같은 기준으로 제작</td></tr>
</tbody></table></div>
<h2><span class="mono">02</span> 컨셉 기획서</h2>
<p class="dmeta2 mono">Ver.a1 2026.07.02 원페이지 → Ver05 07.16 등급, 승급, 강화 추가</p>
<h3 class="docsec">원페이지로 루프를 먼저 맞추고 기물 체계를 버전마다 확장</h3>

<h4>뽑기 → 디펜스 → 성장</h4>
<ul><li>캐주얼 타워 디펜스, PC(exe), 한 판 3분</li><li>세계관: 침략해 오는 흑 기물을 막아라</li><li>그래픽: 체스 기본 컨셉에 충실한 미니멀, 캐주얼</li></ul>
<figure class="dfig"><img src="docs/crd-b-09.jpg" alt="주요 컨셉: 뽑기 → 디펜스 → 성장" loading="lazy"><figcaption>주요 컨셉: 뽑기 → 디펜스 → 성장</figcaption></figure>
<h4>진행 방식</h4>
<ul><li>스테이지형 진행, 흑 기물이 보드를 2바퀴 돌면 생명 -1</li><li>적 처치로 골드 획득 → 기물 뽑기 또는 강화</li></ul>
<h4>기물은 기본, 특수, 승급 3계층</h4>
<div class="tw">
<table>
<thead><tr><th>구분</th><th>기물</th><th>특징</th></tr></thead>
<tbody>
<tr><td>기본</td><td>비숍, 나이트, 룩</td><td>가장 흔함, 등급과 강화로 성장 / 비숍 X자 투사체, 나이트와 룩 강한 단일 공격</td></tr>
<tr><td>특수</td><td>퀸, 폰, 킹</td><td>합계 20% 확률 / 퀸 다중 투사체, 폰 4턴 후 승급, 킹 적군 디버프</td></tr>
<tr><td>승급</td><td>유니콘, 페가수스, 드래곤, 체크메이트, 샷건킹, 마법사</td><td>폰이 승급해 변화</td></tr>
</tbody></table></div>
<ul><li><strong>등급</strong><br>뽑을 때 Tier 1~5 중 하나, 높을수록 강하지만 확률 낮음</li><li><strong>강화</strong><br>기본 기물 하나를 골라 공격력, 공격 속도 증가, 비용 점진 상승</li></ul>
<figure class="dfig"><img src="docs/crd-b-14.jpg" alt="기물 특성 비교" loading="lazy"><figcaption>기물 특성 비교</figcaption></figure>
<h4>UI 7종 정의</h4>
<ul><li>와이어프레임: 대기 시간, 웨이브와 남은 목숨, 골드, 보드판, 강화, 뽑기, 기물 정보</li></ul>
<div class="decide"><span class="mono">확정 사항</span><ul><li>뽑기 → 디펜스 → 성장 루프, 2바퀴 생명 규칙</li><li>기본, 특수(20%), 승급 기물 체계</li><li>Tier 1~5 등급과 비용이 오르는 강화</li><li>UI 7종 → 본인 담당 UI 제작 기준</li></ul></div>
<h2><span class="mono">03</span> 비주얼 가이드</h2>
<p class="dmeta2 mono">2026.07.19</p>
<h3 class="docsec">AI 에셋 생성 기준이 되도록 에셋과 사용처, 색 규칙을 기록</h3>

<h4>배경은 무겁지 않은 캐주얼 톤</h4>
<ul><li>체스 기물 모티브를 단순하고 귀엽게</li><li>흰색(아군)과 검은색(적)으로 진영 구분</li></ul>
<figure class="dfig"><img src="docs/crd-a-4.jpg" alt="배경 디자인" loading="lazy"><figcaption>배경 디자인</figcaption></figure>
<h4>작아도 구별되는 기물 실루엣</h4>
<ul><li>체스 기물에 표정을 넣어 캐주얼하게</li><li>승급 기물은 체스 기물 원형을 유지하며 변형</li><li>흑 기물은 백 기물과 같은 디자인에 색만 변경, 바리에이션으로 적 종류 확장</li></ul>
<figure class="dfig"><img src="docs/crd-a-5.jpg" alt="백 기물과 승급 기물" loading="lazy"><figcaption>백 기물과 승급 기물</figcaption></figure>
<h4>UI</h4>
<ul><li>GUI PRO Kit - Fantasy RPG 에셋 사용</li><li>흰색 계열로 백 진영 UI, 어두운 외곽선으로 흰 배경 강조</li></ul>
<div class="decide"><span class="mono">확정 사항</span><ul><li>흰색/검은색 진영 색 규칙</li><li>표정 있는 기물, 원형을 유지하는 승급 기물</li><li>흑 기물은 색 변경과 바리에이션으로 확장</li></ul></div>
`
},
{
  folder: 'SurvivalBreak', type: '회고록', date: '2024.07',
  title: 'SurvivalBreak 프로젝트 회고',
  sum: '6차 빌드까지 밸런스 테스트를 하며 얻은 것, 설계와 실제 플레이 경험의 차이',
  body: `
<p class="lead">SurvivalBreak, 단독 기획 2D 로그라이크 서바이벌 회고</p>
<h2>무엇을 했나</h2>
<ul>
<li>시스템 기획, 레벨 디자인(몬스터, 아이템, 밸런스 설계) 담당</li>
<li>플레이 흐름 설계, 기획 문서 작성</li>
<li>6차 빌드까지 플레이 테스트, 밸런스 조정</li></ul>
<h2>배운 점</h2>
<p>6차 빌드까지 밸런스 테스트를 반복하며 난이도와 성장 밸런스 개선, 로그라이크 구조 설계</p>
<p>플레이 테스트로 설계와 실제 플레이 경험의 차이 확인, 프로그래머와 협업해 밸런스 개선</p>
`
},
{
  folder: 'PoodTool', type: '회고록', date: '2021.12',
  title: 'PoodTool 프로젝트 회고',
  sum: '맵 툴로 스테이지를 설계하고, 간트 차트로 팀 일정을 맞추며 배운 협업',
  body: `
<p class="lead">PoodTool, 기획 3, 프로그래머 2, 아트 1 팀의 모바일 퍼즐 게임 회고</p>
<h2>무엇을 했나</h2>
<ul>
<li>아이디어 기획과 시장 조사</li>
<li>DB 문서와 플로 차트 작성</li>
<li>냉장고, 거실 스테이지 레벨 설계와 플레이 흐름 설계</li></ul>
<h2>배운 점</h2>
<p>담당 스테이지를 맵 툴로 제작하며 동선 설계, 장애물 배치, 아이템 수 설정 등 레벨 디자인과 플레이 흐름 설계 경험</p>
<p>기획자 간 역할 분담과 아이디어 공유, 아트와 프로그래머와 협의해 간트 차트로 일정 관리, 회의로 의견 조율</p>
`
},
{
  folder: '학습 문서', type: '분석 문서', date: '2026.06.24',
  title: '명일방주: 엔드필드 업데이트 제안서',
  sum: '가정 데이터로 퍼널과 이탈 요인을 분석하고, 유저 그룹별 심리와 BM을 거쳐 청사진 커뮤니티 업데이트를 제안한 문서',
  link: '',
  body: `
<p class="lead">기맞기획 11기 과정 업데이트 제안서, 대상은 명일방주: 엔드필드 / 퍼널 분석으로 이탈 가설을 세우고 유저 그룹별 행동을 분석해 이탈을 줄이는 업데이트 제안 (Ver.0.01 2026.06.19 → Ver.1 2026.06.24)</p>
<p><strong>문서의 수치는 분석 연습용 가정 데이터, 실제 서비스 데이터 아님</strong></p>
<h2>문제 정의</h2>
<p>신규 유저 이탈 구간 파악을 위해 초반 튜토리얼 → 공업 튜토리얼 → 제강호 튜토리얼 → 협곡길 진입 → 협곡길 공업 튜토리얼 → 협곡길 보스 클리어 순으로 퍼널 분리, 가정 데이터에서 공업 구간 이탈률 44%로 최대</p>
<figure class="dfig"><img src="docs/upd-06.jpg" alt="퍼널 분석 (가정 데이터)" loading="lazy"><figcaption>퍼널 분석 (가정 데이터)</figcaption></figure>
<h2>이탈 요인 가설</h2>
<ul>
<li>공업 시스템이 스토리, 전투와 묶여 있어 장비 제작과 거점 스토리를 위해 공업을 강제로 진행</li>
<li>다른 유저의 공장을 가져오는 청사진 기능은 있지만 게임 안에 공유 공간이 없어 접근성 낮음</li>
<li>공업을 원하지 않는 유저, 특히 전투 유저의 이탈이 가장 클 것으로 예상</li></ul>
<h2>유저 그룹 분석</h2>
<p>인게임(스토리, 공업, 전투)과 아웃게임(성장, 뽑기, 구매) 순환 구조 정리, 유저를 세 그룹으로 나눠 그룹별 주요 소모처, 필요한 시스템 로그, 이탈 사유, 코어 루프 정의</p>
<ul>
<li><strong>스토리 유저</strong><br>퀘스트, 탐색, 수집 선호, 공장과 연결된 거점 스토리에서 중간 이탈</li>
<li><strong>전투 유저 (핵심 케어 대상)</strong><br>전투, 성장, 파밍 선호, 장비 제작에 묶인 공장 시스템 때문에 이탈률이 높음</li>
<li><strong>공업 유저</strong><br>채굴, 제작, 성장 선호, 이탈률은 낮지만 공업 자유도에 불만</li></ul>
<figure class="dfig"><img src="docs/upd-10.jpg" alt="콘텐츠별 유저 그룹" loading="lazy"><figcaption>콘텐츠별 유저 그룹</figcaption></figure>
<h2>유료화 분석</h2>
<p>6주 2회 픽업 기준으로 과금 구간을 소, 중, 고과금으로 분리, 단일 구매 상품(유료 재화, 패키지), 월 결제 상품(배틀패스, 월정액), 뽑기 상품의 타깃과 구매 유도 방식 분석 → 공업 시스템에 BM을 붙이면 반발이 커 오히려 이탈 요인이 된다고 판단</p>
<h2>업데이트 제안: 청사진 커뮤니티</h2>
<ul>
<li>게임 안에 청사진 공유 공간을 만들어 공업 접근성 개선</li>
<li>이달의 추천 수를 가장 크게 노출해 공유 동기 부여, 키워드 검색과 지역별 분류로 원하는 청사진을 빠르게 탐색</li>
<li>유저 진행 상황에 맞는 청사진 추천</li>
<li>목표: 공업이 부담스러운 유저도 잘 만든 공장을 가져다 쓰게 해 공업 구간 이탈 감소</li></ul>
<figure class="dfig"><img src="docs/upd-23.jpg" alt="청사진 커뮤니티 UI 제안" loading="lazy"><figcaption>청사진 커뮤니티 UI 제안 (상단 메뉴: 명일방주: 엔드필드 게임 화면)</figcaption></figure>
<h2>한계</h2>
<p>공업 시스템으로 인한 이탈을 다른 지표와 합쳐 검증 필요, 공업의 어려운 지점에 대한 설문을 추가하면 개선점 도출 가능</p>
`
},
{
  folder: '학습 문서', type: '역기획서', date: '2026.06',
  title: '팩맨 역기획서',
  sum: '팩맨을 MDA 프레임워크로 분해하고, 고스트 갱 4종의 추적 방식과 상태 전환, 오브젝트와 UI를 역으로 정리한 문서',
  link: '',
  body: `
<p class="lead">기맞기획 11기 과정 팩맨 역기획서, 기존 게임을 규칙, 캐릭터, 상태, 오브젝트 단위로 분해해 설계 의도를 역추적</p>
<h2>목적과 규칙</h2>
<p>고스트 갱을 피해 쿠키를 모두 먹으면 스테이지 클리어, 메가 쿠키를 먹으면 고스트가 공포 상태가 되어 처치 가능, 연속 처치 시 200, 400, 800, 1600점 / 스테이지가 오를수록 고스트 이동 속도 증가, 공포 시간 감소, 터널 감속 시간 감소, 추적과 해산 전환 시간 감소로 난이도 상승</p>
<h2>MDA 분석</h2>
<ul>
<li><strong>Mechanics</strong><br>WASD 이동, 모든 쿠키를 먹으면 승리, 메가 쿠키를 먹으면 일정 시간 고스트 처치 가능, 고스트마다 다른 추적 방식</li>
<li><strong>Dynamics</strong><br>고스트를 피하며 쿠키를 먹고, 메가 쿠키로 역으로 쫓는 경험</li>
<li><strong>Aesthetics</strong><br>도망치는 긴장감, 포위망을 빠져나왔을 때의 쾌감, 유령 위치를 보고 움직이는 전략</li></ul>
<figure class="dfig"><img src="docs/pac-04.jpg" alt="MDA 프레임워크" loading="lazy"><figcaption>MDA 프레임워크 (게임 화면: PAC-MAN, 반다이 남코)</figcaption></figure>
<h2>고스트 갱</h2>
<p>네 고스트는 같은 속성(이동 속도, 피격 판정, 모델, 처치 점수)과 상태(추적, 해산, 공포, 부활)를 공유하지만 추적 규칙이 서로 다름</p>
<ul>
<li>블링키: 팩맨의 현재 위치로 이동, 쿠키를 먹을수록 속도 증가</li>
<li>핑키: 팩맨이 바라보는 방향 네 칸 앞을 목표로 지정</li>
<li>잉키: 팩맨 두 칸 앞을 기준으로 블링키 위치를 대칭시킨 곳을 목표로 지정</li>
<li>클라이드: 팩맨과 여덟 칸 이상 떨어지면 추적, 가까워지면 해산 모드로 전환</li></ul>
<figure class="dfig"><img src="docs/pac-08.jpg" alt="고스트 갱 추적 방식" loading="lazy"><figcaption>고스트 갱 추적 방식 (캐릭터: PAC-MAN, 반다이 남코)</figcaption></figure>
<figure class="dfig"><img src="docs/pac-09.jpg" alt="고스트 갱 행동 플로우" loading="lazy"><figcaption>고스트 갱 행동 플로우</figcaption></figure>
<h2>그 밖의 분해 항목</h2>
<p>팩맨 상태(이동, 정지, 사망), 스테이지 구성 요소(고스트 룸, 벽, 쿠키, 메가 쿠키, 터널), UI(점수판, 목숨, 과일), 게임, 사운드, 리소스 매니저 구조 정리</p>
`
},
{
  folder: '통합 경험 문서', type: '경험 문서', date: '2021 - 2024',
  title: 'SurvivalBreak, PoodTool 통합 경험 문서',
  sum: 'SurvivalBreak와 PoodTool 두 프로젝트의 개요, 핵심 시스템, 문제 해결, BM과 DB 설계, 회고를 한 문서로 정리',
  link: '',
  body: `
<p class="lead">SurvivalBreak(2024.03 - 09)와 PoodTool(2021.06 - 12)을 함께 정리한 경험 문서</p>
<h2 class="proj" id="d-sb">SurvivalBreak <span class="mono">2024.03 - 09</span></h2>
<h3>개요</h3>
<ul>
<li>캐주얼 액션 로그라이크(뱀서라이크), 모바일, 3인(기획 1, 프로그래머 2)</li>
<li>담당: 기획 문서, 시스템 기획, 레벨 디자인, 플레이 테스트 기반 난이도 밸런싱, 컨셉 기획</li>
<li>목표: 점진적 레벨 디자인, 경험치 시스템을 통한 밸런스 조절, 로그라이크 플레이 스타일 차별화, 플레이 테스트를 통한 세부 밸런스 조정</li></ul>
<h3>핵심 시스템</h3>
<p><strong>전투 → 경험치 획득 → 레벨업 → 보상 선택</strong><br>시간이 갈수록 몬스터 종류가 늘고 강해짐, 플레이어는 자동 공격과 회피 중심 이동으로 전투, 레벨업마다 3가지 선택지 중 하나를 골라 무기 조합 구성</p>
<figure class="dfig"><img src="docs/sbpt-06.jpg" alt="플레이 사이클 설계" loading="lazy"><figcaption>플레이 사이클 설계</figcaption></figure>
<h3>문제 해결</h3>
<ul>
<li>초반 적 체력이 의도보다 높아 난이도 과도 → 초반 적 체력 하향 → 초반 성장 속도 증가, 난이도 완화</li>
<li>후반 몬스터 부족으로 긴장감 감소 → 시간 기반 몬스터 추가 → 긴장감 유지, 몬스터 개성</li>
<li>어려워서 플레이 의욕 저하 → 경험치 획득량, 무기 데미지 상향 → 쾌적감과 성장 체감 개선</li></ul>
<figure class="dfig"><img src="docs/sbpt-08.jpg" alt="플레이 테스트 문제와 해결" loading="lazy"><figcaption>플레이 테스트 문제와 해결</figcaption></figure>
<h3>회고</h3>
<p>성장의 재미 다음에 핵 앤 슬래시의 재미를 주는 방향으로 기획했으나 UI 구성과 카메라 위치가 아쉬움</p>
<p>6차 빌드까지 플레이 테스트로 설계와 실제 플레이 경험의 차이 확인, 프로그래머와 협업해 밸런스 개선</p>
<p>다음 목표: 장비 확인 UI, 시간대별 몬스터 컨셉, 보스 몬스터, 무기 시너지 추가</p>
<h2 class="proj" id="d-pt">PoodTool <span class="mono">2021.06 - 12</span></h2>
<h3>개요</h3>
<ul>
<li>캐주얼 퍼즐, 모바일, 기획 3, 프로그래머 2, 아트 1</li>
<li>담당: 아이디어 기획, 시장 조사, 컨셉 제안, 씬 디자인, DB 작성, 레벨 디자인(냉장고, 거실), 빌드 테스트</li>
<li>목표: 쉬운 조작의 캐주얼 퍼즐 구조, DB 기반 데이터 관리로 콘텐츠 확장성, 스테이지형 레벨 디자인으로 난이도 곡선, 아트 리소스를 활용한 BM</li></ul>
<h3>핵심 시스템</h3>
<p><strong>게임 플레이 → 클리어 → 보상 획득 → 상점 구매 → 다음 스테이지</strong><br>캐릭터는 자동 이동, 플레이어는 장애물에 맞는 아이템을 써서 길을 염, 스테이지별 아이템 구성과 개수로 난이도 설계, 별 획득으로 다음 스테이지 해금, 실패 시 광고 시청 후 재도전</p>
<figure class="dfig"><img src="docs/sbpt-12.jpg" alt="인게임 화면, 클리어, 게임 오버 UI" loading="lazy"><figcaption>인게임 화면, 클리어, 게임 오버 UI</figcaption></figure>
<h3>담당 레벨, 냉장고 5스테이지</h3>
<figure class="dfig"><img src="docs/pood-level.jpg" alt="냉장고 5스테이지 진행 화면 3장" loading="lazy"><figcaption>발판 3단에 별, 장애물, 출구를 배치하고 아이템 4종으로 통과하는 구성</figcaption></figure>
<h3>BM</h3>
<p>클리어 보상과 광고 보상으로 인게임 재화(쿠키) 획득, 유료 재화(별사탕) 별도 운영, 스킨과 아이템 2종은 인게임 재화로 구매 가능하게 해 플레이 동기로 연결</p>
<figure class="dfig"><img src="docs/sbpt-13.jpg" alt="상점과 재화 구조" loading="lazy"><figcaption>상점과 재화 구조</figcaption></figure>
<h3>DB</h3>
<p>확장성을 고려해 파트별로 DB 파일 분리, DB마다 개요 탭을 두어 용어 통일, 탭과 이름에 네이밍 규칙 적용, 고유 번호, 이름, 데이터 타입을 정의해 실제 게임 데이터로 파싱되게 연동</p>
<h3>회고</h3>
<p>간트 차트로 일정 관리, DB 설계로 확장 구조를 만들어 실제 프로젝트와 데이터 연동, 프로그래머가 만든 맵 툴로 담당 스테이지(냉장고, 거실)를 제작하며 동선 설계, 장애물 배치, 아이템 수 설정 경험</p>
<p>기획자 간 역할 분담, 아트와 프로그래머와의 일정 협의로 협업 커뮤니케이션 역량 향상</p>
`
},
{
  folder: '포트폴리오', type: '전투 기획서', date: '2026.12.05',
  title: 'Wonders of O PC 전투 기획서',
  sum: 'P의 거짓 차기작(가칭)을 가정한 PC 전투 기획서, 전작 전투 문법은 유지하고 회피 강화와 가드 약화로 차별화, 보스 지혜의 허수아비와 보상 무기 지혜의 바늘',
  link: '',
  body: `
<p class="lead">「P의 거짓」 차기작으로 보이는 「Wonders of O」(가칭, 2026.09 상표 출원)를 가정한 개인 포트폴리오용 전투 기획서 / 공개된 게임 정보가 없어 본편의 단서로 가정을 세우고 PC 전투와 보스, 보스 무기 기획 (Ver.01 2026.12.02 → Ver.08 2026.12.05)</p>
<h2>문서 범위와 가정</h2>
<ul>
<li><strong>다루는 범위</strong><br>본편 근거로 세운 가정, PC 캐릭터 컨셉과 전투, 보스 「지혜의 허수아비」 컨셉과 보스 무기</li>
<li><strong>다루지 않는 범위</strong><br>세부 수치 밸런스, 보스 패턴 설계, 시스템 속성, 상태 처리, 전작에서 그대로 이어받는 시스템의 세부 동작</li>
<li><strong>가정 1, 같은 세계관</strong><br>본편 엔딩 크레딧 이후 장면의 도로시와 "크라트" 문구, 1.3.0 업데이트 코스튬 「환상의 에메랄드 안경」 설명</li>
<li><strong>가정 2, 원작 인물이 보스로</strong><br>전작이 「피노키오」 인물을 재해석했듯, 허수아비, 양철 나무꾼, 겁쟁이 사자를 메인 보스로 가정</li>
<li><strong>가정 3, PC는 인간 도로시</strong></li></ul>
<figure class="dfig"><img src="docs/woo-06.jpg" alt="P의 거짓 차기작 원페이지" loading="lazy"><figcaption>P의 거짓 차기작 원페이지 (키 비주얼은 AI 생성 이미지)</figcaption></figure>
<h2>PC 캐릭터, 도로시</h2>
<p>집으로 돌아가는 길이 원작처럼 에메랄드 시티로 이어지는 인간 소녀, 붉은 구두는 전투 기믹이 아닌 전투 밖 귀환과 이동 용도 / 남성 인형 캐릭터였던 전작과 달리 외형 컨셉에 맞춰 날렵함, 속도감, 긴장감을 강화하되 전작 전투의 틀은 유지 / 비주얼 가이드에서 실루엣, 신장 비교, 컬러 팔레트(버건디 와인 60%, 레이스 아이보리 30%, 에나멜 레드 10%) 확정</p>
<h2>전투 컨셉</h2>
<p>새 기믹 대신 기존 시스템 조정, 타깃이 전작 유저라 숙련도와 조작 경험을 지키면서 체감 차이를 만드는 것이 목표</p>
<ul>
<li><strong>퍼펙트 가드 유지</strong><br>판정(0.5초)과 리턴(피해 0, 적 무기 손상과 파괴, 그로기 누적, 퓨리 어택 방어)을 그대로 둬 리스크에 비례한 리턴 구조 유지</li>
<li><strong>회피 강화</strong><br>거리 증가, 후딜레이 감소, 리턴이 없어 퍼펙트 가드를 대체하지 않고 익숙해지면 패링으로 넘어가게 유도, 연속 구르기 최대 2회</li>
<li><strong>일반 가드 약화</strong><br>후딜레이 증가, 리게인 회수량 감소, 패링 실패의 보험으로만 쓰게 해 막고 버티는 플레이 감소</li>
<li><strong>연금술</strong><br>인간 도로시가 쓸 수 없는 리전 암 자리를 에르고 연금술 장비로 대체, 원작의 마법을 "마법처럼 보이는 에르고 반응"으로 재해석해 화염, 산성, 버프 효과</li>
<li><strong>전투 카메라</strong><br>락온 시 캐릭터 전신이 보이도록 줌아웃, 벽에 붙으면 카메라는 벽에 두고 적을 가리지 않게 처리</li></ul>
<figure class="dfig"><img src="docs/woo-13.jpg" alt="전투 컨셉: 전작 대비 성능과 역할" loading="lazy"><figcaption>전투 컨셉: 전작 대비 성능과 역할</figcaption></figure>
<h2>보스, 지혜의 허수아비</h2>
<p>뇌(지혜)를 갖고 싶어 했던 원작 허수아비를 "지혜를 갈망해 머리를 노리는 카커스"로 재해석, 짚과 삼베 자루 사이로 카커스가 비치는 외형으로 공통 약점인 불을 시각적으로 전달</p>
<ul>
<li><strong>1페이즈, 허수아비 껍데기</strong><br>한 박자 늦게 따라오는 엇박자 공격과 퓨리 잡기로 퍼펙트 가드 공방 재학습</li>
<li><strong>2페이즈, 본체 등장</strong><br>껍데기가 찢기며 본체 노출, 촉수 찌르기와 산성 공격으로 분위기 전환</li>
<li><strong>보상 연결</strong><br>2페이즈 찌르기 공격이 보상 무기 「지혜의 바늘」의 찌르기로 이어짐</li></ul>
<figure class="dfig"><img src="docs/woo-21.jpg" alt="지혜의 허수아비 보스 컨셉" loading="lazy"><figcaption>지혜의 허수아비 보스 컨셉</figcaption></figure>
<h2>보스 무기, 지혜의 바늘</h2>
<p>보스 에르고 교환으로 얻는 단검(자검) 계열 고유 무기, 약공격은 짧고 빠른 연속 찌르기, 강공격은 뒤로 당겨 차지한 뒤 길게 내지르는 찌르기</p>
<ul>
<li><strong>지혜 훔치기</strong> (공격형, 페이블 3칸)<br>준비 자세 1초 → 찌르기 0.3초 → 후딜레이 0.5초, 급소를 깊숙이 찔러 그로기 누적, 준비 중 회피나 피격 시 취소</li>
<li><strong>공격 간파</strong> (방어형, 페이블 1칸)<br>백스텝 0.6초(시작 0.5초 회피 판정) → 반격 찌르기 0.3초, 백스텝 중 적 공격을 피하면 피해 25% 증가와 그로기 부여</li>
<li>두 기술 모두 모션 가이드에 단계별 시간, 판정, 캔슬, 연출(빨간 빛 점멸, 붉은 잔상) 정리</li></ul>
<figure class="dfig"><img src="docs/woo-25.jpg" alt="페이블 아츠" loading="lazy"><figcaption>페이블 아츠</figcaption></figure>
<h2>AI 사용 영역</h2>
<p>레퍼런스 확인, 자료 조사, 내용 설정은 직접 진행 / AI 사용 범위: 레이아웃 초안과 오탈자 검수(Claude), 윤문과 단어 정리, 검색(Gemini), 예시 이미지와 키 비주얼 생성(ChatGPT, 해당 이미지에 표기)</p>
`
},
{
  folder: 'AI 활용 경험', type: 'AI 활용', date: '2026.11',
  title: '내 스킬 활용 가이드',
  sum: '직접 만든 Claude 개인 스킬 11종과 AI별 역할 분담, 서브에이전트 검증 방식을 한 쪽으로 정리',
  body: `
<p class="lead">AI에게 같은 기준을 반복해서 설명하지 않도록, 판단 기준과 작업 순서를 스킬 11종으로 만들어 사용</p>
<h2>스킬 구성</h2>
<div class="tw"><table><thead><tr><th>분류</th><th>스킬</th><th>역할</th></tr></thead><tbody>
<tr><td>기본 지침 3종</td><td>critical-partner, project-memory, code-evidence</td><td>지시의 문제점과 대안 제기, 결정과 실패 기록, 코드 근거 확인</td></tr>
<tr><td>작업 관리 3종</td><td>progress-doc, progress-doc-parallel, skill-manager</td><td>계획과 현황을 문서 하나로 관리, 병렬 작업 겹침 판정, 스킬 점검</td></tr>
<tr><td>프로젝트A 4종</td><td>projecta-fps-roguelike-ref, ue5-goap-ai, goap-fps-ai-skill, ue5-lan-coop</td><td>확정 컨셉 기준, 적 AI 설계 규칙, LAN 협동 구현 기준</td></tr>
<tr><td>인크리멘탈 1종</td><td>cozy-incremental-design</td><td>경험 목표, 코어 루프, 성장 곡선 기준</td></tr>
</tbody></table></div>
<h2>직접 하는 일과 AI가 하는 일</h2>
<div class="tw"><table><thead><tr><th>구분</th><th>담당</th></tr></thead><tbody>
<tr><td>본인</td><td>레퍼런스 확인, 자료 조사, 내용 설정, 구조와 목표 승인</td></tr>
<tr><td>Claude</td><td>규칙 문서 기반 제작, 구현, 검수</td></tr>
<tr><td>Gemini</td><td>윤문, 단어 정리, 자료 검색</td></tr>
<tr><td>ChatGPT, ComfyUI</td><td>예시 이미지, 캐릭터 아트 (해당 이미지에 표기)</td></tr>
</tbody></table></div>
<h2>검증 방식</h2>
<ul>
<li><strong>역할 분리</strong><br>조사, 이론, 검증, 실측을 다른 에이전트에 맡기고 검증은 별도 스크립트로 다시 계산</li>
<li><strong>충돌 방지</strong><br>한 파일은 한 작성자만 수정, 산출물이 겹치면 순서대로 진행</li>
<li><strong>승인 지점</strong><br>구조 변경, 목표, 기준은 직접 승인한 뒤 구현</li>
<li><strong>적용 사례</strong><br>MoreMustMush 모바일 방치형 밸런스</li>
</ul>
`
},
{
  folder: 'AI 활용 경험', type: 'AI 활용', date: '2026.11',
  title: '언리얼프로젝트A AI 활용 경험',
  sum: '처음 쓰는 언리얼에서 Claude Code와 unreal-mcp로 10일 동안 작업한 방식, 실패와 다음 규칙',
  body: `
<p class="lead">언리얼을 처음 쓰는 2인 팀이 10일(2026.11.16 - 25) 동안 FPS 로그라이크 프로토타입 제작, 기획 결정과 검증은 직접, 에디터 조작과 코드 작성은 AI가 담당</p>
<h2>역할 분담</h2>
<div class="tw"><table><thead><tr><th>구분</th><th>한 일</th></tr></thead><tbody>
<tr><td>본인</td><td>기획, GOAP 적 AI 설계, AI 활용 구현</td></tr>
<tr><td>공통 (2명)</td><td>방향 결정, 수치 승인, 직접 플레이 확인, 레벨 배치</td></tr>
<tr><td>팀원</td><td>랜덤 맵 생성기</td></tr>
<tr><td>AI</td><td>블루프린트 대부분(적 AI, 방, HUD, 스킬, 보스), C++ 약 5,700줄, 기획과 인계 문서 초안 8개, 패키지 빌드</td></tr>
</tbody></table></div>
<h2>작업 순서</h2>
<ol>
<li><strong>설명 → 승인 → 실행</strong><br>AI가 Unity 개념에 빗대어 방식을 설명하면 확인 후 실행</li>
<li><strong>검증</strong><br>컴파일, 에디터 실행, 오류 로그, 스크린샷 순서로 확인하고 전투는 직접 플레이</li>
<li><strong>인계 문서</strong><br>작업 묶음이 끝날 때마다 "검증됨"과 "미검증"을 나눠 기록, 다른 PC에서도 문서만 읽고 재개</li>
</ol>
<h2>AI로 찾은 기획 문제</h2>
<ul>
<li><strong>경제 시뮬레이션</strong><br>"진화 뒤 데이터 공급이 쓸모없어진다"는 설계 문제를 플레이 전에 숫자로 발견</li>
<li><strong>별도 에이전트 검토</strong><br>빌드 전 런타임 버그 10건과 경미한 문제 3건 수정, 기획 초안의 탄종 쏠림 수정</li>
<li><strong>근거 구분</strong><br>설계 근거를 F.E.A.R. 사례, 일반 이론, 제안으로 나눠 표시</li>
</ul>
<h2>사고와 원인</h2>
<div class="tw"><table><thead><tr><th>문제</th><th>원인</th><th>대응</th></tr></thead><tbody>
<tr><td>에디터가 꺼지며 저장하지 않은 보스 작업 소실</td><td>블루프린트 부모 변경 명령</td><td>부모는 처음에 지정, 단계마다 저장</td></tr>
<tr><td>쏠수록 프레임 하락</td><td>피격 숫자의 수명이 0(영원히)으로 입력</td><td>직접 플레이로 발견, 값 전달 방식 수정</td></tr>
<tr><td>기절 스킬 미작동</td><td>정지 함수를 다른 대상에서 탐색</td><td>직접 플레이로 발견, 탐색 위치 수정</td></tr>
<tr><td>빌드에서 스테이지 누락</td><td>이름으로 불러오는 방 레벨이 패키징에서 제외</td><td>결과물을 열어 확인하고 맵 목록 지정</td></tr>
</tbody></table></div>
<h2>다음 규칙</h2>
<ul>
<li>AI의 "확인했다"는 컴파일, 로그, 스크린샷, 플레이 중 무엇으로 확인했는지까지 받기</li>
<li>에셋 생성마다 저장, 작업 묶음마다 커밋</li>
<li>이름으로 불러오는 에셋은 패키징 설정에 먼저 등록</li>
<li>스킬과 스탯 구조(GAS)는 이해를 확인한 뒤 다음 단계 진행</li>
</ul>
`
},
{
  folder: 'AI 활용 경험', type: 'AI 활용', date: '2026.10 - 11',
  title: 'MoreMustMush 모바일 AI 활용 경험',
  sum: '웹판을 방치형 모바일로 옮기며 맡은 전환 기획, 밸런스, 최적화를 AI와 진행한 방식과 한계',
  body: `
<p class="lead">4인 팀이 웹판을 안드로이드 방치형으로 전환(2026.10.22 - 11.16), 본인은 전환 기획, 밸런스, 최적화, 기능 구현 담당</p>
<h2>본인이 맡은 작업</h2>
<div class="tw"><table><thead><tr><th>날짜</th><th>작업</th><th>확인 방법</th></tr></thead><tbody>
<tr><td>10.29</td><td>방치형 전환 기획 정리, 밸런스 초안</td><td>확정, 방향, 미정으로 나눠 결정 추적</td></tr>
<tr><td>10.30</td><td>강화와 성장 곡선 재설계, 뽑기 연출, 1차 최적화</td><td>컴파일 확인 후 코드 리뷰 3건 반영</td></tr>
<tr><td>11.02 - 03</td><td>수치를 코드에서 표로 이전, 방치 밸런스 v3</td><td>밸런스 에이전트 팀 구성, 기준 11건 직접 결정</td></tr>
<tr><td>11.06</td><td>던전 2~5, 7일 출석, 출시 안정화</td><td>전날 코드 위치와 질문을 먼저 정리</td></tr>
<tr><td>11.09 - 10</td><td>영어 번역, 해금 팝업, 밸런스 개편</td><td>시뮬레이터를 새 규칙에 맞추고 120일 안정성 확인</td></tr>
</tbody></table></div>
<h2>밸런스 검증 구조</h2>
<ul>
<li><strong>직접 정한 기준</strong><br>스테이지 1~5는 강화 없이 통과, 첫 1시간 동안 5분 넘는 허들 없음, 광고는 절반 시청 기준</li>
<li><strong>이론</strong><br>비용과 성장 공식 설계, 코드 수정 없음</li>
<li><strong>검증</strong><br>별도 스크립트로 같은 값을 다시 계산</li>
<li><strong>실측</strong><br>실제 게임 코드를 부르는 시뮬레이터로 스테이지별 도달 시간 측정</li>
</ul>
<h2>결과</h2>
<ul>
<li>설정 저장값 읽기 10만 회 737ms → 0.5ms (캐시 적용)</li>
<li>공격 속도 상한 적용 시점 오류와 펫 삭제 후 무기 효과 계산을 검증 단계에서 수정</li>
</ul>
<h2>한계와 다음 규칙</h2>
<ul>
<li>기능이 빨리 늘어 시뮬레이터가 새 보상을 반영하지 못함 → 게임 규칙을 바꿀 때 시뮬레이터도 함께 수정</li>
<li>에디터 연결이 자주 끊겨 실기기 확인이 남음 → 사람이 확인할 목록을 처음부터 분리</li>
<li>개발 중 실제 광고 ID 사용은 제재 위험 → 테스트 ID로 복구, 되돌리기 어려운 설정은 승인 후 변경</li>
</ul>
`
},
{
  folder: 'AI 활용 경험', type: 'AI 활용', date: '2026.10 - 11',
  title: 'Cloudflare 로그 서버 연결',
  sum: '서버 경험 없이 로그 수집, 분석, 대시보드까지 진행하며 잘못 집계된 지표를 걸러 낸 기록',
  body: `
<p class="lead">itch.io에 올린 웹과 exe 게임의 분석용 로그를 Cloudflare 무료 요금제로 수집해 밸런스 판단에 활용</p>
<ol class="dtoc"><li><span class="mono">01</span> 목표와 제약</li><li><span class="mono">02</span> 설계와 역할</li><li><span class="mono">03</span> 잘못된 지표 정제</li><li><span class="mono">04</span> 결과</li><li><span class="mono">05</span> 다음 규칙</li></ol>
<h2><span class="mono">01</span> 목표와 제약</h2>
<ul>
<li><strong>목표</strong><br>초반 이탈, 재방문, 보스 밸런스, 경제 곡선 확인</li>
<li><strong>무료 한도</strong><br>하루 쓰기 10만 행, 읽기 500만 행, 요청 10만 건</li>
<li><strong>개인 정보</strong><br>IP는 저장하지 않고 무작위 ID로만 유저 구분, 저장 데이터는 유저 기기에만 보관</li>
</ul>
<h2><span class="mono">02</span> 설계와 역할</h2>
<pre><code>게임 → 기기에 임시 저장 → 수집 서버 → 데이터베이스
        이벤트 로그 / 스테이지 종료 기록 / 분석 제외 목록</code></pre>
<div class="tw"><table><thead><tr><th>구분</th><th>담당</th></tr></thead><tbody>
<tr><td>본인</td><td>이벤트와 표 구조 설계, 제외 기준 결정, 지표 해석, 서버 설정</td></tr>
<tr><td>AI (Claude)</td><td>서버 코드, 쿼리, 대시보드 작성</td></tr>
</tbody></table></div>
<ul>
<li>이벤트 10종: 접속, 스테이지 종료, 업그레이드, 의뢰, 튜토리얼 단계, 크래시 등</li>
<li>로그마다 고유 번호를 붙여 중복 저장 방지</li>
<li>형식과 범위를 벗어난 값은 저장하지 않고 제외 목록에 기록</li>
</ul>
<h2><span class="mono">03</span> 잘못된 지표 정제</h2>
<div class="tw"><table><thead><tr><th>이상한 값</th><th>원인</th><th>처리</th></tr></thead><tbody>
<tr><td>평균 잔액 1e25</td><td>유저 1명의 잔액 1e27이 평균을 왜곡</td><td>해당 유저 제외, 중앙값 함께 확인</td></tr>
<tr><td>보스 위치가 10/20/30과 14/24/34로 섞임</td><td>버전 표기를 올리지 않아 신구 빌드 혼합</td><td>플레이 시각과 첫 접속 버전으로 그룹 분리</td></tr>
<tr><td>크래시율 15%</td><td>웹 탭을 닫아도 크래시로 집계</td><td>과대 집계로 표시</td></tr>
<tr><td>튜토리얼 5단계 0명</td><td>이탈이 아닌 로그 호출 누락</td><td>호출 추가 필요 항목으로 기록</td></tr>
<tr><td>개발자 플레이가 지표에 포함</td><td>개발 중 로그도 전송</td><td>개발자 모드 전송 차단</td></tr>
<tr><td>재방문 조회 1회에 30만 행 읽기</td><td>행마다 다시 조회하는 쿼리 구조</td><td>조인 방식으로 바꿔 약 1만 행</td></tr>
</tbody></table></div>
<h2><span class="mono">04</span> 결과</h2>
<ul>
<li>이벤트 로그 약 5,500건, 스테이지 종료 약 7,100건, 유저 300명 이상</li>
<li>첫 보스(10스테이지)에 도전한 51명 중 16명만 클리어한 것을 확인하고 14스테이지로 이동</li>
<li>변경 후 도전 11명 전원 클리어, 표본이 작고 도전 시점의 성장 상태가 달라 참고용</li>
<li>튜토리얼 4단계 이탈과 후반 보스 실패율 확인</li>
</ul>
<h2><span class="mono">05</span> 다음 규칙</h2>
<ul>
<li>새 로그는 빌드 직후 5분 안에 실제 수신 확인</li>
<li>버전 표기는 빌드마다 변경</li>
<li>개발자와 테스트 로그는 처음부터 분리</li>
<li>AI의 "된다"는 직접 확인하기 전까지 가설로 취급 (대시보드가 외부 주소를 부를 수 있다는 안내가 틀려 연결 방식을 변경)</li>
<li>수집 종료는 백업, 차단, 삭제 순서로 미리 계획</li>
</ul>
`
},
{
  folder: 'AI 활용 경험', type: 'AI 활용', date: '2026.07 - 09',
  title: '심비온 팀 공용 AI 스킬',
  sum: '데모 이후 폴리싱 단계에서 팀이 함께 업데이트하며 공유한 AI 스킬, 장르 지식, 진단 순서, 출력 형식을 정해 누가 물어도 같은 기준으로 답하게 설계',
  link: '',
  body: `
<p class="lead">심비온 팀이 함께 업데이트하며 공유한 Claude 스킬, 장르 지식과 깃 인계 파일 규칙처럼 팀 공통 기준을 스킬로 만들어 누가 AI에게 물어도 같은 기준으로 답하게 설계 / 그중 데모 빌드 이후에 쓴 「플랫포머 UX 폴리싱」 스킬</p>
<p>데모 빌드 완성 후, 코어 메카닉은 유지하고 조작감, 전투, 카메라, HUD를 다듬는 폴리싱 단계에서 사용</p>
<h2>스킬 구조</h2>
<ul>
<li><strong>기준서</strong><br>Scott Rogers 『Level Up! The Guide to Great Video Game Design』의 3C(캐릭터, 카메라, 컨트롤), 레벨 디자인, 전투, HUD 원칙을 2D 액션 플랫포머 폴리싱용으로 재구성</li>
<li><strong>프로젝트 맥락</strong><br>일반 몬스터 2종, 엘리트 1종, 보스 1종, 스킬 4개, 지향점 "빠른 액션 전투" 입력, 콘텐츠가 적어 추가보다 조합, 연출, 페이싱으로 밀도를 올리는 판단 기준</li>
<li><strong>두 가지 모드</strong><br>"뭐부터 고칠까"는 진단 모드로 우선순위 표, "점프 튜닝 어떻게 해"는 레퍼런스 모드로 해당 원칙과 구체안 제시</li></ul>
<h2>진단 순서</h2>
<p>컨트롤 → 캐릭터 → 카메라 → 전투 → 레벨 → HUD → 보상과 사운드, 7개 층을 위에서부터 점검 (위층 문제를 두고 아래층을 고치면 낭비) / 발견한 문제는 버그, 튜닝, 연출, 설계로 분류하고 체감 개선 폭과 작업 비용으로 Tier 1~3 지정</p>
<h2>AI가 지켜야 할 규칙</h2>
<ul>
<li><strong>폴리싱 전용</strong><br>새 시스템이나 콘텐츠를 제안하지 않고, 이미 있는 것을 더 잘 느껴지게 만드는 데 집중</li>
<li><strong>추측 금지</strong><br>빌드를 못 본 항목은 질문부터 하고, 답이 없으면 "확인 필요"로 표시</li>
<li><strong>근거, 비용, 검증법 필수</strong><br>모든 개선안에 근거 섹션, 예상 작업 시간, 검증 방법(구간별 사망 횟수, A/B 블라인드 비교, 60fps 녹화 측정)을 붙임</li>
<li><strong>출처 구분</strong><br>원서 근거와 원서 이후 업계 표준(코요테 타임, 입력 버퍼, 히트스톱 등)을 태그로 나눔</li>
<li><strong>수치는 시작값</strong><br>제시한 밀리초, 픽셀 값은 ±30% 범위에서 튜닝할 출발점으로 안내</li>
<li><strong>"재미있게" 금지</strong><br>"전투를 재미있게" 대신 "마지막 타격에 적이 날아가고 화면이 4프레임 멈춘다"처럼 구체적인 동작으로 기술</li></ul>
`
},
];

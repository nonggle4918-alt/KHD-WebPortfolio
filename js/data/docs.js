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
<img src="assets/img/resume.jpg" alt="김현덕 이력서" style="width:100%;max-width:760px;display:block;margin:0 auto;border-radius:10px;border:1px solid var(--line);background:#fff">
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
  sum: '행동 카드 22종 조합으로 적 7종을 만든 GOAP 적 AI 중심의 사이버펑크 FPS 로그라이크 학습 프로젝트. 컨셉 기획서와 GOAP 적 AI 정리를 한 문서로 묶음',
  link: '',
  sources: [
    { title: '컨셉 기획서', date: '2026.11.27', link: '' },
    { title: 'GOAP 적 AI 정리', date: '2026.11.27', link: '' }
  ],
  body: `
<p class="lead">기계가 주적인 사이버펑크 PC FPS 로그라이크 「Project A」, 행동 카드만 갈아 끼우면 새 적이 되는 GOAP 적 AI로 카드 22종, 적 7종 구현</p>
<ol class="dtoc"><li><span class="mono">01</span> 핵심 요약</li><li><span class="mono">02</span> 컨셉 기획서</li><li><span class="mono">03</span> GOAP 적 AI</li><li><span class="mono">04</span> 회고</li></ol>
<h2><span class="mono">01</span> 핵심 요약</h2>

<div class="tw">
<table>
<tbody>
<tr><th>기간</th><td>2026.11 (약 19일)</td></tr>
<tr><th>팀</th><td>2명, 학습 프로젝트</td></tr>
<tr><th>담당</th><td>기획, GOAP 적 AI 설계와 구현</td></tr>
<tr><th>도구</th><td>UE 5.8 블루프린트, Claude Code + unreal-mcp</td></tr>
<tr><th>목적</th><td>언리얼 엔진과 블루프린트 연습, GOAP AI 구현 (진행 중 GAS 공부 추가)</td></tr>
</tbody></table></div>
<h4>기여와 결과</h4>
<div class="tw">
<table>
<thead><tr><th>Before</th><th>Action</th><th>After</th></tr></thead>
<tbody>
<tr><td>적마다 행동 순서를 직접 짜야 하는 구조 (FSM, 비헤이비어 트리)</td><td>조건, 결과, 비용만 정하는 행동 카드 기반 GOAP 설계</td><td>카드 22종 조합으로 적 7종 구현, 새 적은 BP 하나 + 카드 선택으로 제작</td></tr>
<tr><td>보스 돌진이 0.3초마다 처음부터 다시 시작</td><td>PIE 로그로 재계획 반복 원인 추적</td><td>끊기지 않는 카드 속성(bUninterruptible) + 시간 초과 종료 규칙 확정</td></tr>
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
<figure class="dfig"><img src="docs/pa-05.jpg" alt="원페이지 기획서" loading="lazy"><figcaption>원페이지 기획서</figcaption></figure>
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
<tr><th>제작</th><td>Claude Code + unreal-mcp로 BP를 텍스트(DSL)로 작성, PIE 로그로 동작 측정</td></tr>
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
<p>AI와 MCP로 열흘 동안 적 AI, 보스, 랜덤 맵, GAS까지 만든 작업 방식은 AI 활용 경험 폴더의 「언리얼프로젝트A AI 활용 경험」에 정리</p>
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
<tr><th>담당</th><td>시스템, 데이터 기획, Unity 구현, 로그 수집 / 모바일: 방치형 전환 기획, 밸런스, 최적화, 기능 구현</td></tr>
<tr><th>출시</th><td>itch.io 웹 + exe, 구글 플레이 출시 준비</td></tr>
</tbody></table></div>
<h4>기여와 결과</h4>
<div class="tw">
<table>
<thead><tr><th>Before</th><th>Action</th><th>After</th></tr></thead>
<tbody>
<tr><td>업그레이드 3개 트리, 수확기 4종 데이터</td><td>Excel 게임 DB(MMM_DB.xlsx) 설계, ID 앞자리 규칙(1nnn 공격, 2nnn 스킬, 3nnn 재화)</td><td>직접 편집하는 Excel DB로 관리하고 Unity에 연동</td></tr>
<tr><td>itch.io Web 빌드 출시</td><td>Web 빌드에 Cloudflare Workers + D1 로그 수집 연결</td><td>분석용 로그를 밸런스 판단에 활용</td></tr>
<tr><td>장기 목표가 없어 접속 동기 저하</td><td>세계수, 꼬마버섯 호감도, 오프라인 정산 추가</td><td>꾸미기와 농장 요소로 장기 목표 보완</td></tr>
<tr><td>웹판 출시 후 플랫폼 확장 필요</td><td>리소스 재활용 범위를 정한 모바일 컨셉 기획서 작성</td><td>2주 안 방치형 전환 목표와 콘텐츠 범위 확정</td></tr>
</tbody></table></div>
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
<ul><li><strong>재화 강화 트리</strong><br>재화 증가량, 버섯 수, 스테이지 크기 (버섯 수와 스테이지 크기도 결국 재화 수급 증가로 이어져 이 트리에 포함)</li><li><strong>스킬 강화 트리</strong><br>수확기가 버섯이나 슬라이드바를 칠 때 n% 확률로 발동하는 패시브, 스킬마다 발동 대상 상이</li><li><strong>수치 강화 트리</strong><br>수확기 공격력, 속도, 개수 / 스테이지 시간, 구조물, 슬라이드 길이</li></ul>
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
<ul><li><strong>수확기</strong><br>공격 주체, 떨어져도 사망 없음, 공방에서 구매해 여러 종류 장착 (같은 종류 중복 불가)</li><li><strong>슬라이드바</strong><br>받아치면 버프</li><li><strong>버섯 군락</strong><br>HP 0이면 수확, 레어도가 높을수록 HP 증가, 방해 요소를 가진 군락 존재</li><li><strong>보스</strong><br>10스테이지마다 등장, 실패 시 스테이지 골드 -20% → 보스 실패가 일반 스테이지보다 효율이 좋아지지 않게 조정</li></ul>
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
<div class="decide"><span class="mono">확정 사항</span><ul><li>15초 스테이지, 10스테이지마다 보스, 실패 시 골드 -20%</li><li>골드, 균사석, 다이아 3종 재화 체계</li><li>세계수와 오프라인 정산(최대 8시간)으로 재접속 동기 확보</li><li>DB 스키마와 오류 코드 → 구현과 로그 수집 기준</li></ul></div>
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
<p class="dmeta2 mono">V0.1 2026.11.11 초안 → V0.2 11.12 윤문, 시각화</p>
<h3 class="docsec">기존 리소스를 재활용해 2주 안에 방치형 RPG로 전환</h3>

<h4>방치형을 고른 근거</h4>
<ul><li>2026.11.04 구글 플레이 기준 캐주얼, 방치형이 순위권(30위 안), 기업 제안 방향과 장르 일치</li><li>꼬마버섯, 버섯, 수확기 리소스와 인게임, 세계수 시스템 재활용 → 기능 구현과 추가 기획만으로 2주 전환 가능</li></ul>
<figure class="dfig"><img src="docs/mmm-mobile-06.jpg" alt="원페이지 기획서: 코어 메카닉과 순환 구조" loading="lazy"><figcaption>원페이지 기획서: 코어 메카닉과 순환 구조</figcaption></figure>
<h4>큰 흐름 전투 → 성장 → 세계수, 보조 흐름 던전 → 뽑기 → 세계수</h4>
<ul><li><strong>방치 전투</strong><br>꼬마버섯이 적을 쉬지 않고 공격, 적 처치 시 골드, 보스 처치 시 균사석, 골드로 공격력, 체력, 공격 속도, 치명타 강화</li><li><strong>꼬마버섯</strong><br>뽑기 조각으로 레벨업, Lv.5, 10에 외형 성장과 공격 배율 상승, 패시브 해금 / 서포터, 범위 딜러, 보스 데미지, 치명타, 공격 속도로 역할 분담</li><li><strong>장비, 도감</strong><br>무기(공격력), 방어구(체력)의 장착 효과와 보유 효과 분리 / 도감 영구 버프: 식용(공격력), 약용(체력), 독성(공격 속도)</li></ul>
<ul><li><strong>뽑기</strong><br>균사석 사용, 중복은 조각 변환, 뽑기 레벨에 따라 일반 → 희귀 → 영웅 → 전설 해금</li><li><strong>세계수</strong><br>골드와 균사석 소모처, 가구 설치로 영구 버프, 세계수 레벨로 성장 가시화</li></ul>
<figure class="dfig"><img src="docs/mmm-mobile-09.jpg" alt="방치형 전투와 업그레이드 시스템" loading="lazy"><figcaption>방치형 전투와 업그레이드 시스템</figcaption></figure>
<h4>보상형 광고는 D-1 리텐션용 일일 보상</h4>
<ul><li>한국 시간 00시 초기화</li><li>룰렛 하루 3회 (1회 후 5분 쿨타임), 1시간마다 1분간 광고 상자</li><li>방치 정산 2배, 뽑기별 무료 1회, 던전별 추가 입장 2회</li></ul>
<figure class="dfig"><img src="docs/mmm-mobile-17.jpg" alt="보상형 광고 구조" loading="lazy"><figcaption>보상형 광고 구조</figcaption></figure>
<div class="decide"><span class="mono">확정 사항</span><ul><li>리소스 재활용 기반 2주 전환 범위</li><li>꼬마버섯 역할 분담과 조각 성장</li><li>일일 보상형 광고 구성</li><li>방치형 밸런스는 밸런스 에이전트 팀으로 설계 (「MoreMustMush 모바일 AI 활용 경험」)</li></ul></div>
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
  sum: '5인 기획 팀이 46일 만에 itch.io에 출시한 2D 액션 로그라이크. 시스템 기획서와 절차적 생성, 맵 툴, 출시 후 관리를 한 문서로 묶음',
  link: '',
  sources: [
    { title: '시스템 기획서', date: '2026.09.02', link: '' }
  ],
  body: `
<p class="lead">2D 횡스크롤 액션 로그라이크, 5인 기획 팀이 46일 동안 바이브 코딩으로 구현해 itch.io 1.00 출시</p>
<ol class="dtoc"><li><span class="mono">01</span> 핵심 요약</li><li><span class="mono">02</span> 시스템 기획서</li><li><span class="mono">03</span> 절차적 생성 구현</li><li><span class="mono">04</span> 맵 툴 개발</li><li><span class="mono">05</span> 출시 후 사후 관리</li><li><span class="mono">06</span> 회고</li></ol>
<h2><span class="mono">01</span> 핵심 요약</h2>

<div class="tw">
<table>
<tbody>
<tr><th>기간</th><td>2026.07 - 2026.09</td></tr>
<tr><th>팀</th><td>5명, 기획 5 (바이브 코딩 구현)</td></tr>
<tr><th>담당</th><td>메인 시스템 기획과 구현, 절차적 생성 R&amp;D, 맵 툴, 빌드와 사후 관리</td></tr>
<tr><th>출시</th><td>itch.io 1.00 (46일)</td></tr>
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
<div class="decide"><span class="mono">확정 사항</span><ul><li>1스테이지는 학습 구간으로 유지</li><li>2~8스테이지를 보스러시로 변경해 일반 스테이지 축소, 보스 비중 확대</li></ul></div>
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
<p class="lead">체스 기물을 뽑아 침략해 오는 흑 기물을 막는 캐주얼 타워 디펜스, 웹과 itch.io에서 한 판 3분 목표</p>
<ol class="dtoc"><li><span class="mono">01</span> 핵심 요약</li><li><span class="mono">02</span> 컨셉 기획서</li><li><span class="mono">03</span> 비주얼 가이드</li></ol>
<h2><span class="mono">01</span> 핵심 요약</h2>

<div class="tw">
<table>
<tbody>
<tr><th>기간</th><td>2026.06 - 2026.07</td></tr>
<tr><th>팀</th><td>2명 (유비소프트), 팀장 본인 + 시스템 구현 팀원 1명</td></tr>
<tr><th>담당</th><td>UI 제작, 문서 작성, 리소스</td></tr>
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
<ul><li>캐주얼 타워 디펜스, 웹과 itch.io, 한 판 3분</li><li>세계관: 침략해 오는 흑 기물을 막아라</li><li>그래픽: 체스 기본 컨셉에 충실한 미니멀, 캐주얼</li></ul>
<figure class="dfig"><img src="docs/crd-b-09.jpg" alt="주요 컨셉: 뽑기 → 디펜스 → 성장" loading="lazy"><figcaption>주요 컨셉: 뽑기 → 디펜스 → 성장</figcaption></figure>
<h4>진행 방식</h4>
<ul><li>스테이지형 진행, 흑 기물이 보드를 2바퀴 돌면 생명 -1</li><li>적 처치로 골드 획득 → 기물 뽑기 또는 강화</li></ul>
<figure class="dfig"><img src="docs/crd-b-06.jpg" alt="플로우차트" loading="lazy"><figcaption>플로우차트</figcaption></figure>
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
<p>6차 빌드까지 밸런스 테스트를 반복하며 난이도와 성장 밸런스 개선, 로그라이크 구조 설계 경험 축적</p>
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
<p>담당 스테이지를 자체 맵 툴로 제작하며 동선 설계, 장애물 배치, 아이템 수 설정 등 레벨 디자인과 플레이 흐름 설계 경험</p>
<p>기획자 간 역할 분담과 아이디어 공유, 아트와 프로그래머와 협의해 간트 차트로 일정 관리, 회의로 의견 조율 → 기획 문서 작성과 협업 커뮤니케이션 역량이 가장 크게 성장한 프로젝트</p>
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
<figure class="dfig"><img src="docs/upd-23.jpg" alt="청사진 커뮤니티 UI 제안" loading="lazy"><figcaption>청사진 커뮤니티 UI 제안</figcaption></figure>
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
<p>고스트 갱을 피해 쿠키를 모두 먹으면 스테이지 클리어, 파워 쿠키를 먹으면 고스트가 공포 상태가 되어 처치 가능, 연속 처치 시 200, 400, 800, 1600점 / 스테이지가 오를수록 고스트 이동 속도 증가, 공포 시간 감소, 터널 감속 시간 감소, 추적과 해산 전환 시간 감소로 난이도 상승</p>
<h2>MDA 분석</h2>
<ul>
<li><strong>Mechanics</strong><br>WASD 이동, 모든 쿠키를 먹으면 승리, 메가 쿠키를 먹으면 일정 시간 고스트 처치 가능, 고스트마다 다른 추적 방식</li>
<li><strong>Dynamics</strong><br>고스트를 피하며 쿠키를 먹고, 메가 쿠키로 역으로 쫓는 경험</li>
<li><strong>Aesthetics</strong><br>도망치는 긴장감, 포위망을 빠져나왔을 때의 쾌감, 유령 위치를 보고 움직이는 전략</li></ul>
<figure class="dfig"><img src="docs/pac-04.jpg" alt="MDA 프레임워크" loading="lazy"><figcaption>MDA 프레임워크</figcaption></figure>
<h2>고스트 갱</h2>
<p>네 고스트는 같은 속성(이동 속도, 피격 판정, 모델, 처치 점수)과 상태(추적, 해산, 공포, 부활)를 공유하지만 추적 규칙이 서로 다름</p>
<ul>
<li>블링키: 팩맨의 현재 위치로 이동, 쿠키를 먹을수록 속도 증가</li>
<li>핑키: 팩맨이 바라보는 방향 네 칸 앞을 목표로 지정</li>
<li>잉키: 팩맨 두 칸 앞을 기준으로 블링키 위치를 대칭시킨 곳을 목표로 지정</li>
<li>클라이드: 팩맨과 여덟 칸 이상 떨어지면 추적, 가까워지면 해산 모드로 전환</li></ul>
<figure class="dfig"><img src="docs/pac-08.jpg" alt="고스트 갱 추적 방식" loading="lazy"><figcaption>고스트 갱 추적 방식</figcaption></figure>
<figure class="dfig"><img src="docs/pac-09.jpg" alt="고스트 갱 행동 플로우" loading="lazy"><figcaption>고스트 갱 행동 플로우</figcaption></figure>
<h2>그 밖의 분해 항목</h2>
<p>팩맨 상태(이동, 정지, 사망), 스테이지 구성 요소(고스트 룸, 벽, 쿠키, 메가 쿠키, 터널), UI(점수판, 목숨, 과일), 게임, 사운드, 리소스 매니저 구조 정리</p>
`
},
{
  folder: '통합 경험 문서', type: '경험 문서', date: '17쪽',
  title: 'SurvivalBreak, PoodTool 통합 경험 문서',
  sum: 'SurvivalBreak와 PoodTool 두 프로젝트의 개요, 핵심 시스템, 문제 해결, BM과 DB 설계, 회고를 한 문서로 정리',
  link: '',
  body: `
<p class="lead">SurvivalBreak(2024.03 - 09)와 PoodTool(2021.06 - 12)을 함께 정리한 경험 문서</p>
<h1 style="font-size:28px;margin-top:8px">Project 01, SurvivalBreak</h1>
<h2>개요</h2>
<ul>
<li>캐주얼 액션 로그라이크(뱀서라이크), 모바일, 3인(기획 1, 프로그래머 2)</li>
<li>담당: 기획 문서, 시스템 기획, 레벨 디자인, 플레이 테스트 기반 난이도 밸런싱, 컨셉 기획</li>
<li>목표: 점진적 레벨 디자인, 경험치 시스템을 통한 밸런스 조절, 로그라이크 플레이 스타일 차별화, 플레이 테스트를 통한 세부 밸런스 조정</li></ul>
<h2>핵심 시스템</h2>
<p><strong>전투 → 경험치 획득 → 레벨업 → 보상 선택</strong><br>시간이 갈수록 몬스터 종류가 늘고 강해짐, 플레이어는 자동 공격과 회피 중심 이동으로 전투, 레벨업마다 3가지 선택지 중 하나를 골라 무기 조합 구성</p>
<figure class="dfig"><img src="docs/sbpt-06.jpg" alt="플레이 사이클 설계" loading="lazy"><figcaption>플레이 사이클 설계</figcaption></figure>
<h2>문제 해결</h2>
<ul>
<li>초반 적 체력이 의도보다 높아 난이도 과도 → 초반 적 체력 하향 → 초반 성장 속도 증가, 난이도 완화</li>
<li>후반 몬스터 부족으로 긴장감 감소 → 시간 기반 몬스터 추가 → 긴장감 유지, 몬스터 개성</li>
<li>어려워서 플레이 의욕 저하 → 경험치 획득량, 무기 데미지 상향 → 쾌적감과 성장 체감 개선</li></ul>
<figure class="dfig"><img src="docs/sbpt-08.jpg" alt="플레이 테스트 문제와 해결" loading="lazy"><figcaption>플레이 테스트 문제와 해결</figcaption></figure>
<h2>회고</h2>
<p>성장의 재미 다음에 핵 앤 슬래시의 재미를 주는 방향으로 기획했으나 UI 구성과 카메라 위치가 아쉬움 / 다음 목표: 장비 확인 UI, 시간대별 몬스터 컨셉, 보스 몬스터, 무기 시너지 추가</p>
<h1 style="font-size:28px;margin-top:56px">Project 02, PoodTool</h1>
<h2>개요</h2>
<ul>
<li>캐주얼 퍼즐, 모바일, 기획 3, 프로그래머 2, 아트 1</li>
<li>담당: 아이디어 기획, 시장 조사, 컨셉 제안, 씬 디자인, DB 작성, 레벨 디자인(냉장고, 거실), 빌드 테스트</li>
<li>목표: 쉬운 조작의 캐주얼 퍼즐 구조, DB 기반 데이터 관리로 콘텐츠 확장성, 스테이지형 레벨 디자인으로 난이도 곡선, 아트 리소스를 활용한 BM</li></ul>
<h2>핵심 시스템</h2>
<p><strong>게임 플레이 → 클리어 → 보상 획득 → 상점 구매 → 다음 스테이지</strong><br>캐릭터는 자동 이동, 플레이어는 장애물에 맞는 아이템을 써서 길을 염, 스테이지별 아이템 구성과 개수로 난이도 설계, 별 획득으로 다음 스테이지 해금, 실패 시 광고 시청 후 재도전</p>
<figure class="dfig"><img src="docs/sbpt-12.jpg" alt="인게임 화면, 클리어, 게임 오버 UI" loading="lazy"><figcaption>인게임 화면, 클리어, 게임 오버 UI</figcaption></figure>
<h2>BM</h2>
<p>클리어 보상과 광고 보상으로 인게임 재화(쿠키) 획득, 유료 재화(별사탕) 별도 운영, 스킨과 아이템 2종은 인게임 재화로 구매 가능하게 해 플레이 동기로 연결</p>
<figure class="dfig"><img src="docs/sbpt-13.jpg" alt="상점과 재화 구조" loading="lazy"><figcaption>상점과 재화 구조</figcaption></figure>
<h2>DB</h2>
<p>확장성을 고려해 파트별로 DB 파일 분리, DB마다 개요 탭을 두어 용어 통일, 탭과 이름에 네이밍 규칙 적용, 고유 번호, 이름, 데이터 타입을 정의해 실제 게임 데이터로 파싱되게 연동</p>
<h2>회고</h2>
<p>간트 차트로 일정 관리, DB 설계로 확장 구조를 만들어 실제 프로젝트와 데이터 연동, 자체 맵 툴로 레벨 디자인 이해도 향상, 개발 회의로 커뮤니케이션 역량 향상</p>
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
<figure class="dfig"><img src="docs/woo-06.jpg" alt="P의 거짓 차기작 원페이지" loading="lazy"><figcaption>P의 거짓 차기작 원페이지</figcaption></figure>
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
  sum: '직접 만든 Claude 개인 스킬 11종의 용도와 동작 조건, AI별 역할 분담과 서브에이전트 분업 오케스트레이션, 상황별 조합 정리',
  body: `
<p>2026-11-27, 현덕</p>
<h2>한눈에 보기</h2>
<p>개인 스킬 11개, 이름을 부르지 않아도 요청 내용에 맞으면 자동 호출 / 기본 지침 3개는 거의 모든 요청에 적용, 나머지는 해당 주제가 나올 때만 동작</p>
<div class="tw">
<table>
<thead>
<tr>
<th>분류</th>
<th>스킬</th>
<th>한 줄 용도</th>
<th>켜지는 때</th>
<th>크기</th>
</tr>
</thead>
<tbody>
<tr>
<td>기본 지침</td>
<td>critical-partner</td>
<td>지시를 무조건 따르지 않고 근거로 문제점, 대안 제기</td>
<td>모든 요청</td>
<td>2.9KB</td>
</tr>
<tr>
<td>기본 지침</td>
<td>project-memory</td>
<td>CLAUDE.md <code>## 기억</code> + 주간 파일로 실패, 교정, 결정 기록</td>
<td>프로젝트 폴더 작업, 교정, 실패 발생</td>
<td>4.8KB</td>
</tr>
<tr>
<td>기본 지침</td>
<td>code-evidence</td>
<td>코드 쓰기 전 코드베이스, 버전, 공식 문서 검색 후 근거 보고</td>
<td>코드 작성, 수정, 블루프린트</td>
<td>3.3KB</td>
</tr>
<tr>
<td>작업 관리</td>
<td>progress-doc</td>
<td>plan 고정 형식 + 루트 <code>문서.md</code> 현황 기록</td>
<td>여러 파일, 여러 단계, 서브에이전트</td>
<td>6.5KB</td>
</tr>
<tr>
<td>작업 관리</td>
<td>progress-doc-parallel</td>
<td>서브에이전트 병렬 시 겹침 판정, 웨이브, 대상 열거</td>
<td>서브에이전트 2개 이상 동시</td>
<td>3.0KB</td>
</tr>
<tr>
<td>작업 관리</td>
<td>skill-manager</td>
<td>개인 스킬 점검, 합치기, 압축, 수정 제안</td>
<td>스킬 정리, 수정, 제작 요청</td>
<td>4.3KB</td>
</tr>
<tr>
<td>게임 기획</td>
<td>projecta-fps-roguelike-ref</td>
<td>프로젝트A 확정 컨셉, 성장, 재화 리스크 기준</td>
<td>프로젝트A 기획 질문</td>
<td>3.2KB + 참조 4</td>
</tr>
<tr>
<td>게임 기획</td>
<td>cozy-incremental-design</td>
<td>귀엽고 편안한 인크리멘탈 기획 방향</td>
<td>인크리멘탈 기획 질문</td>
<td>3.7KB</td>
</tr>
<tr>
<td>게임 AI</td>
<td>goap-fps-ai-skill</td>
<td>GOAP 이론, 설계 규칙, 검토 체크리스트</td>
<td>GOAP 이론, 설계 검토</td>
<td>9.9KB</td>
</tr>
<tr>
<td>언리얼 구현</td>
<td>ue5-goap-ai</td>
<td>GOAP + StateTree 블루프린트 구현(설계 기준 포함)</td>
<td>언리얼 적 AI, StateTree, EQS</td>
<td>7.8KB + 참조 4</td>
</tr>
<tr>
<td>언리얼 구현</td>
<td>ue5-lan-coop</td>
<td>LAN 리슨 서버 협동 블루프린트 구현</td>
<td>언리얼 멀티, 세션, RPC</td>
<td>3.4KB + 참조 3</td>
</tr>
</tbody>
</table></div>
<p>플러그인 스킬(llm-wiki의 wiki-* 4종, taste-skill)은 개인 스킬이 아니라 제외, 옵시디언 볼트 작업에는 llm-wiki가 별도로 동작</p>
<h2>기본 지침 3종</h2>
<p>세 스킬은 따로 부르지 않아도 항상 적용, 사용자 선호에도 같은 내용이 있어 스킬에는 세부 규칙만 기록</p>
<h3>critical-partner - 비판적 파트너</h3>
<ul>
<li><strong>하는 일</strong><br>지시를 문제 없음 / 사소 / 중대로 판정, 중대(근거상 틀림, 되돌리기 어려움, 확실히 더 나은 대안)면 수행 전에 제기</li>
<li><strong>답변 형식</strong><br><code>우려 / 근거([확인], [추론]) / 대안 / 트레이드오프 / 추천</code>, 결정은 사용자</li>
<li><strong>사용법</strong><br>새 근거를 주면 Claude가 입장 변경, 근거 없이 같은 지시를 반복하면 한 번만 짧게 말하고 수행</li>
<li><strong>끄는 법</strong><br>"그냥 해", "토론 없이" → 바로 수행 (데이터 손실, 보안 위험만 한 줄 경고)</li>
</ul>
<h3>project-memory - 프로젝트 기억</h3>
<ul>
<li><strong>하는 일</strong><br>프로젝트 루트 <code>CLAUDE.md</code>의 <code>## 기억</code>(40줄 이하)과 <code>기억/YYYY-Www.md</code> 주간 파일에 실패, 교정, 결정, 프로젝트 정보 기록</li>
<li><strong>기록 트리거</strong><br>"아니", "틀렸어" 같은 교정 / 원인이 밝혀진 실패 / 확정된 결정 / 알려준 규칙, 기록 시 <code>기억에 추가: …</code> 한 줄 출력</li>
<li><strong>사용법</strong><br>틀린 줄은 CLAUDE.md에서 직접 고치거나 말로 요청, 주가 바뀌면 첫 작업 때 주간 압축 1회 실행</li>
<li><strong>주의</strong><br>프로젝트 폴더가 없는 대화에서는 파일 미생성</li>
</ul>
<h3>code-evidence - 코드 근거 우선</h3>
<ul>
<li><strong>하는 일</strong><br>코드베이스(재사용, 호출부) → 버전과 의존성 → 공식 문서 순으로 검색, 정확성, 안정화, 유지보수로 후보를 거른 뒤 가장 단순한 것 선택</li>
<li><strong>규모</strong><br>오타와 한 줄 수정은 파일만 / 일반 작업은 외부 검색 3회 안팎 / 처음 쓰는 API는 공식 문서 필수</li>
<li><strong>결과물</strong><br>코드 뒤에 <code>근거</code> 블록(재사용 경로, 문서 링크, [추론] 부분), 블루프린트처럼 실행해 볼 수 없는 것은 <code>[확인 필요]</code> 표시</li>
</ul>
<h2>작업 관리 스킬</h2>
<p>큰 작업을 안전하게 끌고 가기 위한 스킬, 작은 단발 작업에는 동작하지 않음</p>
<h3>progress-doc - plan + 문서.md</h3>
<ul>
<li><strong>하는 일</strong><br>plan을 <code>구현 목표(세부 계획, 도구, 마일스톤) + 지침(계획, 승인)</code> 형식으로 작성, 프로젝트 루트 <code>문서.md</code> 하나에 현황 누적</li>
<li><strong>동작 규모</strong><br>여러 파일, 여러 단계, 서브에이전트 사용 시, 한 파일 수정이나 질문은 생략</li>
<li><strong>사용법</strong><br>"플랜 짜줘" → 고정 형식 plan 출력, <code>승인 필요</code> 항목(삭제, 새 의존성, 스키마 변경)은 승인 전까지 보류</li>
<li><strong>다른 스킬과의 관계</strong><br>문서.md는 이번 작업 현황, CLAUDE.md <code>## 기억</code>은 다시 쓸 규칙(project-memory), 문서.md 이슈에서 재사용할 규칙이 나오면 기억으로 이동</li>
</ul>
<h3>progress-doc-parallel - 병렬 서브에이전트</h3>
<ul>
<li><strong>하는 일</strong><br>서브에이전트 2개 이상을 동시에 띄울 때 산출물 겹침을 판정해 병렬 / 한 에이전트로 묶기 / 웨이브 / 순차 중 선택</li>
<li><strong>핵심 규칙</strong><br>겹치면 대상을 닫아서 전달("버튼 A, B, C만"), 문서.md 쓰기는 메인만</li>
<li><strong>사용법</strong><br>"서브에이전트 여럿으로 나눠서 돌려줘"처럼 병렬을 명시할 때, 하나만 띄우거나 순차면 동작하지 않음</li>
</ul>
<h3>skill-manager - 스킬 총관리</h3>
<ul>
<li><strong>하는 일</strong><br>개인 스킬의 중복, 비대(5KB 초과), 트리거 충돌, 끊긴 참조, 낡음을 점검하고 수정안을 검토 카드(한 번에 최대 3개)로 제출</li>
<li><strong>사용법</strong><br>"스킬 점검해줘", "이 두 스킬 합쳐줘", "스킬 토큰 줄여줘", 스킬 방식에 대한 새 선호를 말하면 스킬 자신의 1절에 반영</li>
<li><strong>주의</strong><br>카드를 저장하기 전에는 변경 없음, 스킬 삭제와 references 파일 수정은 카드로 불가 → 삭제는 직접, references는 .zip으로 수령</li>
</ul>
<h2>게임 기획, 개발 스킬</h2>
<p>프로젝트A(UE 5.8.4, 블루프린트) 전용 3종과 엔진 무관 2종, 프로젝트A 스킬 3개는 서로를 <code>연관 스킬</code>로 참조</p>
<h3>projecta-fps-roguelike-ref - 프로젝트A 기획 기준</h3>
<ul>
<li><strong>담긴 것</strong><br>2026-11-19 회의 기준 확정 컨셉 표(세계관, 전투, 시간, 루프, 성장, 단일 재화, LAN 협동)와 미결 쟁점(귀속 기준, 사망 손실, 협동 재화 분배)</li>
<li><strong>참조 파일</strong><br>mod-progression(개조, 무게 패널티) / currency-risk(재화, 리스크) / games-techniques(레퍼런스, 기법) / ue-mapping(기획 → BP)</li>
<li><strong>사용법</strong><br>"프로젝트A 재화 귀속 어떻게 할까?", "총기 강화 패널티 아이디어", 답에 <code>[확인]/[일반]/[제안]</code> 태그 부착, 확정 사항과 충돌하면 충돌부터 언급</li>
<li><strong>갱신</strong><br>회의로 컨셉이 바뀌면 skill-manager로 확정 표 수정</li>
</ul>
<h3>ue5-goap-ai - GOAP 적 AI 구현</h3>
<ul>
<li><strong>담긴 것</strong><br>Utility(목표 선택) → GOAP(플랜) → StateTree(실행) 구조, 에셋 목록(<code>BPC_GoapBrain</code>, <code>BP_GoapManager</code>, <code>ST_EnemyGoap</code> 등), 자주 틀리는 점(Exact 태그 비교), 엔진 무관 설계 기준 요약</li>
<li><strong>참조 파일</strong><br>planner / statetree / squad-enemies-debug / ue58-notes</li>
<li><strong>사용법</strong><br>"적이 엄폐만 반복해", "StateTree에서 행동 실행 어떻게 붙여?", "분대 토큰 구현", 노드 이름에 <code>[확인 필요]</code>가 붙으면 에디터에서 확인</li>
</ul>
<h3>goap-fps-ai-skill - GOAP 이론, 규칙</h3>
<ul>
<li><strong>담긴 것</strong><br>World State, Goal, Action 정의, 기본 목표와 행동 표, 설계 규칙 10개, 행동 다양화, 방식 비교, 파이썬 의사코드, 검토 체크리스트</li>
<li><strong>사용법</strong><br>엔진과 무관한 이론 질문이나 다른 엔진(Unity 등) 설계 검토, 언리얼 구현은 ue5-goap-ai 사용</li>
<li><strong>주의</strong><br>ue5-goap-ai의 'GOAP 설계 기준' 절과 내용이 크게 겹침 (점검 메모 참고)</li>
</ul>
<h3>ue5-lan-coop - LAN 리슨 서버 협동</h3>
<ul>
<li><strong>담긴 것</strong><br>OSS Null + 기본 세션 노드 + 기본 리플리케이션 결정과 이유, 서버 권한, RPC, Multicast 규칙, 클래스별 역할 표</li>
<li><strong>참조 파일</strong><br>session(방 만들기, 방화벽) / systems(사격, 재화 등 협동화) / testing(버그, 점검)</li>
<li><strong>사용법</strong><br>"클라에서 쏜 총이 다른 사람한테 안 보여", "방 찾기가 안 돼"</li>
</ul>
<h3>cozy-incremental-design - 인크리멘탈 방향</h3>
<ul>
<li><strong>담긴 것</strong><br>경험 목표 3개, 코어 루프, 세션 종료 조건 2안, 자원 → 재화, 가시적 성장과 톤, 성장 곡선 계산 코드, 레퍼런스 5종(영감용)</li>
<li><strong>사용법</strong><br>MoreMush 같은 인크리멘탈 기획에서 방향이 없을 때 기본값, 사용자 요청이 항상 우선, FPS 등에는 미적용</li>
</ul>
<h2>AI 오케스트레이션</h2>
<p>작업 하나를 여러 AI와 에이전트에 역할별로 나눠 맡기고, 메인이 결과를 모아 검수하는 방식</p>
<h3>AI별 역할 분담</h3>
<div class="tw"><table><thead><tr><th>AI</th><th>역할</th><th>사용처</th></tr></thead><tbody>
<tr><td>Claude</td><td>규칙 문서 기반 제작, 구현, 자동 검수, 렌더 검수, 완료 보고</td><td>기획서, 웹 포트폴리오, Unity, 언리얼 구현, 로그 서버</td></tr>
<tr><td>Gemini</td><td>윤문, 단어 정리, 자료 검색</td><td>기획서 문장 다듬기, 레퍼런스 조사</td></tr>
<tr><td>ChatGPT</td><td>예시 이미지, 키 비주얼, 스프라이트 생성</td><td>기획서 예시 컷 (해당 이미지에 표기)</td></tr>
<tr><td>ComfyUI</td><td>캐릭터 아트 생성, 하이도트 LoRA로 화풍 통일</td><td>다크판타지 프로젝트</td></tr>
</tbody></table></div>
<ul><li><strong>원칙</strong><br>레퍼런스 확인, 자료 조사, 내용 설정은 직접 진행, AI는 제작과 다듬기 담당</li><li><strong>규칙 문서</strong><br>문체, 색, 레이아웃, 검수 항목을 md 규칙 문서로 고정해 어떤 AI가 작업해도 같은 기준 적용</li></ul>
<h3>서브에이전트 분업</h3>
<div class="tw"><table><thead><tr><th>역할</th><th>모델</th><th>하는 일</th></tr></thead><tbody>
<tr><td>관리자 (메인)</td><td>Opus</td><td>작업 분배, 결과 취합, 코드와 표 수정 권한 단독 보유</td></tr>
<tr><td>조사</td><td>Sonnet</td><td>코드, 데이터 현황 파악</td></tr>
<tr><td>이론</td><td>Opus</td><td>수치 설계, 코드 수정 없음</td></tr>
<tr><td>검증</td><td>Opus, Sonnet</td><td>별도 스크립트로 독립 재계산, 코드 대조</td></tr>
<tr><td>실측</td><td>Sonnet</td><td>실제 게임 DLL을 호출하는 시뮬레이터로 도달 시간 측정</td></tr>
</tbody></table></div>
<ul><li><strong>충돌 방지</strong><br>공유 폴더에서 한 파일 = 한 작성자, 요청은 #번호로 교환</li><li><strong>병렬 판정</strong><br>산출물 겹침을 보고 병렬 / 한 에이전트로 묶기 / 웨이브 / 순차 중 선택, 겹치면 대상을 닫아서 전달</li><li><strong>승인 지점</strong><br>구조 변경, 목표, 기준은 사용자 승인 후 구현, 에이전트는 설계안과 권장 기본값만 제시</li><li><strong>적용 사례</strong><br>MoreMustMush 모바일 방치형 밸런스, 세계수 밸런스 v3~v7 (「MoreMustMush 모바일 AI 활용 경험」)</li></ul>
<h2>상황별 조합</h2>
<p>실제 요청에서는 여러 스킬이 함께 동작, 대표 상황별 기대 흐름</p>
<div class="tw">
<table>
<thead>
<tr>
<th>상황 (예시 요청)</th>
<th>켜지는 스킬</th>
<th>기대되는 흐름</th>
</tr>
</thead>
<tbody>
<tr>
<td>"프로젝트A 적 AI에 수류탄 행동 추가해줘"</td>
<td>ue5-goap-ai + code-evidence + project-memory + critical-partner</td>
<td>기억 확인 → 기존 행동 BP 재사용 검색 → 노드 이름 문서 확인 → 구현 + 근거 블록</td>
</tr>
<tr>
<td>"협동에서 재화를 개인/공유 중 뭐로 할까?"</td>
<td>projecta-fps-roguelike-ref + ue5-lan-coop + critical-partner</td>
<td>확정 컨셉과 충돌 점검 → 기획 대안과 네트워크 구현 비용 비교 → 결정을 CLAUDE.md <code>### 결정</code>에 기록</td>
</tr>
<tr>
<td>"여러 파일 리팩터링 계획 짜고 진행해줘"</td>
<td>progress-doc + code-evidence + project-memory</td>
<td>문서.md 읽기 → 고정 형식 plan → 승인 항목 대기 → 마일스톤마다 문서.md 갱신</td>
</tr>
<tr>
<td>"서브에이전트 3개로 나눠서 같이 돌려줘"</td>
<td>progress-doc + progress-doc-parallel</td>
<td>산출물 겹침 판정 → 병렬/묶기/웨이브 결정 → 인계 3줄(+대상 2줄) → 메인만 문서.md 쓰기</td>
</tr>
<tr>
<td>"MoreMush 다음 업그레이드 곡선 짜줘"</td>
<td>cozy-incremental-design + critical-partner</td>
<td>방향성 기본값으로 제안, 요청과 다르면 요청 우선, 성장 곡선 코드로 대기 시간 점검</td>
</tr>
<tr>
<td>"GOAP랑 HTN 중 뭐가 나아?"</td>
<td>goap-fps-ai-skill (또는 ue5-goap-ai) + critical-partner</td>
<td>방식 비교 표 + 프로젝트 규모에 맞춘 추천</td>
</tr>
<tr>
<td>"스킬 정리해줘 / 새 스킬 만들어줘"</td>
<td>skill-manager (+ skill-creator)</td>
<td>점검표 → 영향 큰 순 보고 → 검토 카드 최대 3개</td>
</tr>
</tbody>
</table></div>
<p>요청에 스킬 이름을 넣으면(예: "ue5-lan-coop 기준으로") 트리거가 모호할 때 원하는 스킬을 확실히 호출</p>
`
},
{
  folder: 'AI 활용 경험', type: 'AI 활용', date: '2026.11',
  title: '언리얼프로젝트A AI 활용 경험',
  sum: '처음 쓰는 언리얼에서 Claude Code + unreal-mcp로 열흘 만에 적 AI, 보스, 랜덤 맵, GAS까지 만든 과정과 교훈',
  body: `
<p>작성: 2026-11-27 / 기간: 2026-11-16 ~ 11-25 (약 열흘) / 브랜치 <code>main</code>, <code>feat/room-system</code>, <code>LKH</code>
근거 자료: 인계, 기획 문서 8개(약 1,850줄), 커밋 40개, Claude Code 작업 메모(자동 메모리)</p>
<hr />
<h2>0. 한눈에 보기</h2>
<div class="tw">
<table>
<thead>
<tr>
<th>항목</th>
<th>내용</th>
</tr>
</thead>
<tbody>
<tr>
<td>팀</td>
<td>2인, 둘 다 언리얼 처음 (한 명은 Unity 프로젝트 약 7개 경험의 기획자)</td>
</tr>
<tr>
<td>목표</td>
<td>열흘 안에 FPS 로그라이크 프로토타입 + "Unity와 다른 점", "언리얼 MCP로 AI가 어디까지 하나" R&amp;D</td>
</tr>
<tr>
<td>사용한 AI</td>
<td>Claude Code(데스크톱 앱) + <code>unreal-mcp</code>(에디터 조작 도구)</td>
</tr>
<tr>
<td>AI가 만든 것</td>
<td>블루프린트 대부분(적 AI, 방, HUD, 스킬, 보스), C++ 약 5,700줄(GAS, 아웃게임, UI), 기획, 인계 문서 8개, 패키지 빌드</td>
</tr>
<tr>
<td>사람이 한 것</td>
<td>방향, 기획 결정, 수치 승인, 직접 플레이 확인, 레벨 배치 일부, 커밋 시점 결정</td>
</tr>
<tr>
<td>커밋</td>
<td>40개 (Hyeondeck 26, LKH 13, 기타 1). LKH 쪽 12개는 커밋에 <code>Co-Authored-By: Claude</code> 표기 → <strong>두 사람 모두 AI로 작업</strong></td>
</tr>
<tr>
<td>가장 큰 효과</td>
<td>처음 쓰는 엔진에서 열흘 만에 "적 AI 6종 + 보스 + 랜덤 맵 + 메타 성장 + GAS"까지 도달</td>
</tr>
<tr>
<td>가장 큰 비용</td>
<td>AI가 "확인했다"고 한 범위와 실제로 눈으로 본 범위의 차이 → 직접 플레이 확인이 계속 필요</td>
</tr>
</tbody>
</table></div>
<hr />
<h2>1. 일하는 방식 (어떻게 AI를 썼나)</h2>
<h3>1-1. 기본 흐름</h3>
<ol>
<li><strong>설명 먼저, 실행은 요청 뒤</strong><br>AI가 방식을 Unity에 빗대어 설명 → 사람이 "진행"이라고 하면 MCP로 에디터를 직접 조작. (<code>인계_적AI_공통기반.md</code> 1절에 규칙으로 명시)</li>
<li><strong>MCP로 에디터 조작</strong><br>블루프린트 그래프를 텍스트(DSL)로 작성, 에셋 생성, 속성 변경, 레벨 배치, PIE 실행, 스크린샷까지 AI가 직접 수행</li>
<li><strong>검증</strong><br>컴파일 → PIE 실행 → 로그에서 <code>Blueprint Runtime Error</code> 검색 → 스크린샷 확인, 사격처럼 입력이 필요한 항목은 사람이 플레이</li>
<li><strong>인계 문서로 마감</strong><br>작업 묶음이 끝나면 인계 문서를 한 번에 작성하고 커밋</li>
</ol>
<h3>1-2. 인계 문서 = AI의 기억 장치</h3>
<p>AI는 대화가 길어지면 앞 내용을 요약해 버리고, 다른 PC나 세션에서는 이전 내용을 모름 → <strong>"다음 세션은 이 문서부터 읽고 시작"</strong>하는 인계 문서 운영</p><ul><li>사람이 읽어도 되고, AI에게 "이 문서 읽고 이어서"만 요청하면 작업 재개</li><li>집 PC ↔ 작업 PC, 팀원 브랜치 ↔ 내 브랜치 사이를 넘길 때도 같은 문서 사용</li><li>"검증됨 / 미검증"을 구분해 다음 사람이 확인 시작 지점을 바로 파악</li></ul>
<h3>1-3. 자동 메모리 (대화를 넘어 남는 규칙)</h3>
<p>Claude Code가 프로젝트별로 남기는 메모, 이번 프로젝트에서 쌓인 항목</p><div class="tw"><table><thead><tr><th>종류</th><th>내용</th></tr></thead><tbody><tr><td>사용자 배경</td><td>Unity 경험 기획자, 언리얼 처음 → Unity 대응 개념으로 설명</td></tr><tr><td>작업 규칙</td><td>인계 문서는 단계마다가 아닌 <strong>마지막에 한 번에</strong> / 보스 패턴은 따로 말이 없으면 <strong>끝날 때까지 재계획 금지</strong> / GAS는 <strong>이해 확인 후 다음 단계</strong></td></tr><tr><td>프로젝트 결정</td><td>메타 성장은 C++ 대기실 우선(BP 실험실 루프 대체), 재화는 C++ 크레드로 통합</td></tr><tr><td>MCP 함정</td><td>50개 이상 누적 (4절)</td></tr></tbody></table></div>
<h3>1-4. 그 밖에 쓴 AI 기능</h3>
<ul>
<li><strong>커스텀 스킬</strong><br>GOAP 적 AI 설계 기준(F.E.A.R. 기반), 프로젝트A 기획 기준 문서를 스킬로 만들어 관련 질문이면 AI가 자동 참고</li>
<li><strong>별도 에이전트 검토</strong><br>기획 초안과 C++ 코드를 다른 에이전트에게 따로 비판, 검토 요청 (2-4, 2-5)</li>
<li><strong>계산 스크립트</strong><br>경제와 성장 수치를 Node 스크립트로 시뮬레이션해 표로 정리 (<code>기획_경제시뮬레이션_가안.md</code>)</li>
<li><strong>"구몬식" 학습 모드</strong><br>GAS(언리얼 스킬, 스탯 시스템)는 AI가 대신 짜면 유지보수가 어렵다는 판단 → 한 과씩 설명 → 문제 출제 → 채점 → 통과 시 다음 단계</li>
</ul>
<hr />
<h2>2. 인계 문서를 통한 사용 내역</h2>
<div class="tw">
<table>
<thead>
<tr>
<th>날짜</th>
<th>문서</th>
<th>무엇을 했나</th>
<th>AI 사용 방식</th>
</tr>
</thead>
<tbody>
<tr>
<td>11/17</td>
<td><code>작업공유_적AI.md</code></td>
<td>GOAP 적 AI(행동 카드 11종, 원거리, 근거리), 재장전</td>
<td>MCP로 BP 전체 작성, PIE에서 "18m 뒤 피격 → 돌진 → 3~4초 안에 근접 명중" 같은 동작을 로그로 측정</td>
</tr>
<tr>
<td>11/17~20</td>
<td><code>인계_적AI_공통기반.md</code> (736줄)</td>
<td>감각, NavMesh 밖 대응, 방 시스템, 보스, 증강, 탄창, 드롭, 피격 연출, 수류탄 스킬, HUD, 최적화, 렌더링 설정</td>
<td>하루 단위로 기능을 쌓고 같은 문서에 절을 추가. MCP 작업 메모를 문서 안에 함께 남김</td>
</tr>
<tr>
<td>11/18</td>
<td><code>보스패턴_초안.md</code></td>
<td>황소 보스 패턴(돌진, 점프, 연타, 분노)</td>
<td>애니메이션 29개를 보고 패턴, 월드 상태, 카드 구성까지 설계 → 같은 날 구현</td>
</tr>
<tr>
<td>11/23</td>
<td><code>기획_아웃게임루프_모듈_탄종_초안.md</code></td>
<td>대기실, 모듈(연산력), 탄종/방어층, 성장형 총</td>
<td>회의록 2개 + 메모 → 초안 → <strong>별도 에이전트 비판 검토</strong> → 수치 수정("검토 반영" 표기)</td>
</tr>
<tr>
<td>11/23</td>
<td><code>기획_경제시뮬레이션_가안.md</code></td>
<td>수입, 진화 시점, 메타 속도 검증</td>
<td>스크립트로 계산. "진화 뒤 데이터 공급이 쓸모없어진다"는 설계 문제를 숫자로 찾아냄</td>
</tr>
<tr>
<td>11/23</td>
<td><code>기획_로봇적AI_설계.md</code></td>
<td>로봇 적 3종(안드로이드, 메크, 크롤러), 새 카드 7종</td>
<td>기존 GOAP 구조 위에 얹는 설계. 근거를 <code>[F.E.A.R.]</code>/<code>[일반]</code>/<code>[제안]</code> 태그로 구분</td>
</tr>
<tr>
<td>11/23~24</td>
<td><code>인계_아웃게임_모듈_탄종_GAS.md</code></td>
<td>C++ 모듈 + GAS 이전, 대기실, 모듈 9칸, 진화 외형, 스킬 이펙트</td>
<td>C++ 25개 파일 작성 → <strong>별도 에이전트가 엔진 헤더와 대조 리뷰 → 런타임 버그 10건 + 경미 3건 수정</strong> → 빌드</td>
</tr>
<tr>
<td>11/24~25</td>
<td><code>인계_로봇적AI_구현.md</code></td>
<td>C++↔BP 연결, 무기 피해 차등, 로봇 적 구현, 엄폐물, 웨이브</td>
<td>설계 문서대로 구현하고 "설계와 다른 점"을 따로 기록</td>
</tr>
</tbody>
</table></div>
<h3>문서가 실제로 도움이 된 장면</h3>
<ul>
<li><strong>PC를 옮길 때</strong><br>다른 PC에서 C++ 커밋 후, 이쪽 PC에서 "인계 문서 읽고 BP 연결"만으로 작업 재개 (<code>인계_아웃게임_모듈_탄종_GAS.md</code> 0절 "작업 컴퓨터에서 이어 하기")</li>
<li><strong>팀원 브랜치 머지 후</strong><br>머지로 빠진 변경을 문서와 대조해 재적용 (커밋 <code>8818756</code>)</li>
<li><strong>결정 대기 목록</strong><br>기획 결정 6개를 문서에 표로 올려 두고, 사람이 "다 맞음" 확인 후 한 번에 확정</li>
</ul>
<hr />
<h2>3. 프로젝트에서 AI로 만든 것 (기능별)</h2>
<div class="tw">
<table>
<thead>
<tr>
<th>영역</th>
<th>내용</th>
<th>형태</th>
</tr>
</thead>
<tbody>
<tr>
<td>적 AI</td>
<td>GOAP 플래너 + 행동 카드 방식. 일반 2종 + 로봇 3종(안드로이드, 메크, 크롤러) + 엘리트 + 보스</td>
<td>BP (MCP)</td>
</tr>
<tr>
<td>로봇 연출</td>
<td>눈 LED 색으로 의도 전달, 강한 행동 동시 1명 제한(토큰), 메크 코어 노출 표시</td>
<td>C++ + BP</td>
</tr>
<tr>
<td>레벨</td>
<td>방 시스템(트리거→잠금→웨이브→클리어), 랜덤 맵 생성기(팀원), 엄폐물 21개, 대기실 골목 장면</td>
<td>BP + 레벨 배치</td>
</tr>
<tr>
<td>전투</td>
<td>탄종(철갑, 실드 파괴, EMP), 방어층(갑옷, 실드), 무기별 피해, 헤드샷 배율, 피격 숫자, 연출</td>
<td>C++(GAS) + BP</td>
</tr>
<tr>
<td>성장</td>
<td>성장형 총(경험치→진화 형태 7종, 형태별 외형), 증강, 모듈 9칸(스킬 2 + 패시브 7)</td>
<td>C++</td>
</tr>
<tr>
<td>메타</td>
<td>대기실, 상점, 런 정산(사망 50%), 저장</td>
<td>C++</td>
</tr>
<tr>
<td>UI</td>
<td>HUD, 스킬 Q/E 칸, 적 실드, 갑옷 막대, 대기실, 진화 창 (코드로 생성)</td>
<td>C++</td>
</tr>
<tr>
<td>스킬</td>
<td>신경 가속기(슬로우), 침투 데크(해킹 기절), 미사일, 대시, 블레이드 + 이펙트, 소리</td>
<td>C++(GAS)</td>
</tr>
<tr>
<td>최적화</td>
<td>빈 Tick 정리, 피격 숫자 누수 수정, HUD 갱신 최소화</td>
<td>BP</td>
</tr>
<tr>
<td>빌드</td>
<td>Windows 패키지 빌드, 쿠킹 누락 원인 분석, 설정</td>
<td>설정</td>
</tr>
</tbody>
</table></div>
<hr />
<h2>4. 잘 안 된 것, 사고 기록</h2>
<h3>4-1. MCP(에디터 조작 도구)의 한계</h3>
<div class="tw">
<table>
<thead>
<tr>
<th>사례</th>
<th>결과</th>
<th>대응</th>
</tr>
</thead>
<tbody>
<tr>
<td>BP 부모 변경(<code>set_parent</code>)</td>
<td><strong>에디터 크래시</strong>, 저장 안 한 보스 작업 전체 소실</td>
<td>부모는 처음 만들 때 지정, <strong>단계마다 저장</strong></td>
</tr>
<tr>
<td>클래스 참조 변수 생성 불가</td>
<td>적 종류를 클래스로 못 고름</td>
<td>이름(Name) 분기로 우회</td>
</tr>
<tr>
<td>키보드 이벤트, 부모 이벤트 호출을 DSL로 못 씀</td>
<td>노드를 하나씩 만들어 핀 연결</td>
<td>우회법을 메모로 누적</td>
</tr>
<tr>
<td>이벤트를 다시 쓰면 고아 노드, 빈 이벤트가 생김</td>
<td>타이머 연결이 끊김</td>
<td>전체 재작성 대신 노드 단위 패치</td>
</tr>
<tr>
<td>PIE에서 조준, 사격 입력을 못 넣음</td>
<td>전투 결과는 AI가 확인 불가</td>
<td>"미검증"으로 표시하고 사람이 플레이</td>
</tr>
<tr>
<td>자식 BP 컴포넌트 값 변경 실패</td>
<td>일부 적 수치 적용 안 됨</td>
<td>C++이 BP 변수를 읽도록 우회</td>
</tr>
</tbody>
</table></div>
<p>→ 이런 함정이 <strong>50개 이상</strong> 누적, 메모리에 남겨 같은 실수 반복 방지</p>
<h3>4-2. AI가 만든 버그</h3>
<ul>
<li><strong>피격 숫자 누수</strong><br><code>SetLifeSpan</code>에 0(=영원히)이 들어가 쏠수록 프레임 하락, DSL에서 실수를 위치 인자로 넘기면 0이 되는 함정이 원인, 사람이 "오래 켜면 느려진다"고 알려 발견</li>
<li><strong>기절 미작동</strong><br>AI 두뇌 정지 함수를 폰에서만 찾았으나 실제 위치는 컨트롤러, 사람이 "Q가 데미지만 들어간다"고 알려 발견</li>
<li><strong>총마다 같은 피해</strong><br>탄의 Owner를 캐릭터로 둬서 무기별 배율 탐색 실패</li>
</ul>
<h3>4-3. 환경, 작업 흐름 사고</h3>
<ul>
<li><strong>브랜치 전환 시 파일 잠금</strong><br>에디터가 켜진 채 <code>main</code>으로 전환하자 잠긴 <code>.uasset</code> 5개가 다른 브랜치 버전으로 남아 "변경된 파일"로 표시 → <strong>브랜치 전환 전 에디터 종료</strong> 규칙화</li>
<li><strong>패키지 빌드에서 스테이지 누락</strong><br>랜덤 맵이 방 레벨을 실행 중 이름으로 불러오는데 패키징은 참조된 에셋만 포함해 방 레벨과 발광 머티리얼 누락, 에디터 PIE에서는 정상이라 미발견 / 첫 수정(폴더 지정)도 맵에는 효과 없음 → <strong>결과물 내부를 직접 열어 확인</strong> 후 맵 목록 지정으로 해결</li>
<li><strong>Live Coding</strong><br>에디터가 켜져 있으면 외부 C++ 빌드 차단 → 에디터 종료 후 빌드</li>
</ul>
<h3>4-4. 교훈</h3>
<ul>
<li>AI의 "확인했다"는 <strong>확인 수단</strong>(컴파일, 로그, 스크린샷, 플레이)까지 함께 확인 필요, 실제 문제는 대부분 사람의 직접 플레이로 발견</li>
<li>에디터 안(PIE)과 패키지 빌드는 별개, 빌드는 결과물 자체를 열어 확인</li>
<li>AI에게 맡길수록 저장과 커밋 단위를 작게 (크래시 한 번에 반나절 작업 소실)</li>
</ul>
<hr />
<h2>5. 잘 된 것</h2>
<ul>
<li><strong>처음 쓰는 엔진의 진입 비용 감소</strong><br>Unity 대응 개념(GameObject ↔ Actor, Prefab ↔ Blueprint 등)으로 설명받으며 바로 결과물 제작</li>
<li><strong>기획 → 구현 거리 단축</strong><br>기획 초안과 설계 문서를 쓴 당일 BP, C++ 구현까지 연결, 수치는 프로젝트 설정(ini)으로 분리해 코드 수정 없이 조정</li>
<li><strong>검토 에이전트</strong><br>같은 AI가 쓰고 다른 에이전트가 검토하는 구조로 빌드 전 런타임 버그 13건 발견, 기획 초안도 검토 후 수치 밸런스(철갑탄 독식 등) 수정</li>
<li><strong>숫자로 하는 기획 검증</strong><br>경제 시뮬레이션으로 "진화 뒤 공급이 무의미" 같은 설계 문제를 플레이 전에 발견</li>
<li><strong>학습 병행</strong><br>GAS는 "구몬식"으로 이해를 확인하며 진행, AI 없이도 구조를 설명할 수 있는 상태가 목표</li>
<li><strong>문서 습관</strong><br>인계 문서 덕분에 PC, 사람, 세션이 바뀌어도 작업 연속성 유지</li>
</ul>
<hr />
<h2>6. 다음 프로젝트에 가져갈 규칙</h2>
<ol>
<li><strong>설명 → 승인 → 실행</strong> 순서, 묻지 않은 변경 금지</li>
<li><strong>에셋 생성 때마다 저장</strong>, 작업 묶음마다 커밋</li>
<li>인계 문서는 <strong>작업 묶음이 끝날 때 한 번에</strong>, "검증됨 / 미검증" 구분</li>
<li>AI 보고는 <strong>확인 수단</strong>까지 받기 (컴파일 / 로그 / 스크린샷 / 직접 플레이)</li>
<li>브랜치 전환과 외부 빌드 전에는 <strong>에디터 종료</strong></li>
<li>실행 중 이름(경로)으로 불러오는 에셋은 <strong>패키징 설정에 미리 등록</strong>, 빌드 뒤 결과물 확인</li>
<li>핵심 시스템(GAS 등)은 AI에게 대신 맡기지 않고 <strong>이해 확인을 거쳐</strong> 진행</li>
<li>AI 도구의 함정은 메모로 쌓아 두고 다음 세션이 읽게 하기</li>
</ol>
<hr />
<h2>부록: 참고 문서</h2>
<div class="tw">
<table>
<thead>
<tr>
<th>문서</th>
<th>내용</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>작업공유_적AI.md</code></td>
<td>팀 공유용 적 AI 요약 (11/17)</td>
</tr>
<tr>
<td><code>인계_적AI_공통기반.md</code></td>
<td>GOAP 적 AI, 방, 보스, HUD, 최적화 + MCP 작업 메모</td>
</tr>
<tr>
<td><code>보스패턴_초안.md</code></td>
<td>황소 보스 패턴 설계</td>
</tr>
<tr>
<td><code>기획_아웃게임루프_모듈_탄종_초안.md</code></td>
<td>아웃게임, 모듈, 탄종 기획 (검토 반영판)</td>
</tr>
<tr>
<td><code>기획_경제시뮬레이션_가안.md</code></td>
<td>경제, 성장 수치 시뮬레이션</td>
</tr>
<tr>
<td><code>기획_로봇적AI_설계.md</code></td>
<td>로봇 적 3종 설계</td>
</tr>
<tr>
<td><code>인계_아웃게임_모듈_탄종_GAS.md</code></td>
<td>C++, GAS 구조, 콘텐츠, 외형 작업</td>
</tr>
<tr>
<td><code>인계_로봇적AI_구현.md</code></td>
<td>로봇 적 구현, 엄폐물, 웨이브</td>
</tr>
</tbody>
</table></div>
`
},
{
  folder: 'AI 활용 경험', type: 'AI 활용', date: '2026.11',
  title: 'MoreMustMush 모바일 AI 활용 경험',
  sum: '인계문서, 밸런스 에이전트 팀, Unity MCP로 4인 팀이 방치형 모바일 전환과 출시 준비를 진행한 기록',
  body: `
<blockquote>
<div class="tw"><table><tbody><tr><th>대상 프로젝트</th><td><strong>MoreMustMush 모바일</strong> (Unity 6000.3, URP, 안드로이드 세로)</td></tr><tr><th>기간</th><td>2026-10-22 ~ 2026-11-16 (커밋 기준)</td></tr><tr><th>근거</th><td>저장소 인계문서 11종, <code>AGENT_WORKLOG.md</code>, <code>밸런스설계/</code>, <code>.claude/agents/</code>, git 커밋 기록</td></tr><tr><th>작성</th><td>Hyeondeck (KHD 브랜치), 팀 전체 사용 내역 정리, 본인 사용 내역은 4장에 별도 정리</td></tr></tbody></table></div>
</blockquote>
<hr />
<h2>0. 한눈에 보기</h2>
<div class="tw">
<table>
<thead>
<tr>
<th>항목</th>
<th>내용</th>
</tr>
</thead>
<tbody>
<tr>
<td>프로젝트</td>
<td>itch.io에 PC 웹으로 낸 MoreMustMush를 모바일 <strong>방치형</strong>으로 옮겨 구글 플레이 출시 준비(versionCode 4 빌드까지)</td>
</tr>
<tr>
<td>팀</td>
<td>LKH, Hyeondeck(KHD), Edjeodhe(PJS, UI), kms - 브랜치별로 나눠 작업하고 main에 합침</td>
</tr>
<tr>
<td>주로 쓴 AI</td>
<td><strong>Claude Code (Claude Opus 5.5)</strong> - 구현, 리팩터링, 최적화, 문서 / <strong>Claude 서브에이전트(Opus, Sonnet)</strong> - 밸런스 팀, 코드 리뷰, 버그 분석 / <strong>Codex CLI</strong> - 이미지 생성, 데이터 조사 / <strong>Unity MCP</strong> - 에디터 조작, 플레이 확인</td>
</tr>
<tr>
<td>인계 방식</td>
<td>작업 하나 = 인계문서 하나. 다음 세션(사람이든 AI든)이 문서를 먼저 읽고 이어서 작업, 끝나면 갱신</td>
</tr>
<tr>
<td>규모</td>
<td>전체 커밋 299개 중 AI 공동작성 표시(Co-Authored-By Claude) <strong>186개</strong>, 인계, 기록 문서 11종 약 3,450줄, 밸런스 작업 폴더 파일 2,039개(파이썬 116개), 프로젝트 전용 에이전트 6종</td>
</tr>
</tbody>
</table></div>
<blockquote>
<p>커밋 표시 수는 실제보다 적음, Hyeondeck 환경은 ECC 설정(<code>includeCoAuthoredBy: false</code>)으로 공동작성 표시가 꺼져 89개 중 2개만 표시, 10-30 이후 본문이 긴 커밋 대부분이 Claude Code 작업</p>
</blockquote>
<hr />
<h2>1. 사용한 AI 도구와 역할</h2>
<div class="tw">
<table>
<thead>
<tr>
<th>도구</th>
<th>어디에 썼나</th>
<th>근거</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Claude Code (Opus 5.5)</strong></td>
<td>기능 구현(방치 전투, 강화, 뽑기, 던전, 퀘스트, 출석, 룰렛, 특성), 최적화, 안정화, 표 연동, 번역, 빌드 설정, 인계문서, 커밋 메시지 작성</td>
<td>커밋 본문, <code>HANDOFF*.md</code></td>
</tr>
<tr>
<td><strong>Claude 서브에이전트</strong></td>
<td>① 밸런스 에이전트 팀(조사, 이론, 검증, 실측) ② 버그 원인 분석(이론 Opus → 검증 Sonnet) ③ 코드 리뷰</td>
<td><code>.claude/agents/*.md</code>, <code>밸런스설계/README.md</code>, <code>AGENT_WORKLOG.md</code>, <code>HANDOFF_OPTIMIZATION.md</code></td>
</tr>
<tr>
<td><strong>Codex CLI</strong></td>
<td>던전, 뽑기 탭, 인게임 임시 그림 생성(<code>codex exec</code> + <code>image_generation</code>), 표 데이터 추가 조사(23시트, 1,116행 대조)</td>
<td><code>HANDOFF.md</code> 8장, <code>DATA_AUDIT.md</code>, 커밋 <code>cfbfc2c</code>, <code>c2814a2</code>, <code>3e4b73a</code></td>
</tr>
<tr>
<td><strong>Unity MCP</strong> (<code>.mcp.json</code>, <code>localhost:8080</code>)</td>
<td>에디터 안에서 코드 실행(<code>execute_code</code>), 씬 저장, 스크린샷, 플레이 모드 확인, 밸런스 측정기(<code>BalanceBot</code>) 실행, 빌드</td>
<td><code>HANDOFF.md</code> 8장, <code>UI_REWORK_GUIDE.md</code></td>
</tr>
<tr>
<td><strong>claude.ai 아티팩트</strong></td>
<td>팀 공유용 인계 요약 "MoreMustMush 모바일 인계문서", 작업 연표(<code>Docs/mmm_timeline.html</code> → PDF)</td>
<td><code>HANDOFF.md</code> 머리말, 커밋 <code>76f0953</code>, <code>8adcd6b</code></td>
</tr>
</tbody>
</table></div>
<hr />
<h2>2. 인계문서를 통한 사용 내역</h2>
<h3>2.1 왜 인계문서를 썼나</h3>
<p>AI 세션은 대화가 끝나면 맥락이 사라지고, 팀원 4명이 브랜치를 나눠 같은 프로젝트를 작업 → <strong>"작업 시작 전 인계문서 읽기 → 작업 → 끝나면 인계문서 갱신"</strong> 규칙 운영, 인계문서가 AI의 기억과 팀원 간 전달 역할을 함께 수행</p>
<h3>2.2 문서 목록</h3>
<div class="tw">
<table>
<thead>
<tr>
<th>문서</th>
<th>처음 작성</th>
<th>다룬 것</th>
<th>AI가 한 일</th>
</tr>
</thead>
<tbody>
<tr>
<td><code>HANDOFF.md</code> (985줄)</td>
<td>LKH 10-22, 이후 LKH 56회, Hyeondeck 14회 갱신</td>
<td>프로젝트 전체: 지금 상태, 빌드 설정, 출시 체크리스트, 날짜별 커밋 표, 씬 구조, 데이터 표, 남은 일</td>
<td>작업이 끝날 때마다 커밋 해시와 함께 기록, 정리, 남은 일 목록 통합 (11-11)</td>
</tr>
<tr>
<td><code>HANDOFF_IDLE_PIVOT.md</code></td>
<td>Hyeondeck 10-29</td>
<td>방치형 전환 기획 논의, 결정(✅ 확정 / 🟡 방향 / ❓ 미정)</td>
<td>와이어프레임을 읽고 화면 구조 정리, 결정 사항 추적</td>
</tr>
<tr>
<td><code>BALANCE_IDLE.md</code></td>
<td>Hyeondeck 10-29</td>
<td>방치형 강화, 성장 곡선 초안, 레퍼런스(레전드 오브 슬라임, 먼작귀 포켓)</td>
<td>공식, 비용 곡선 설계, 시뮬 결과표</td>
</tr>
<tr>
<td><code>HANDOFF_OPTIMIZATION.md</code></td>
<td>Hyeondeck 10-30</td>
<td>1, 2차 최적화, 안정화: 무엇을 왜 바꿨나, 확인 방법, 되돌릴 곳</td>
<td>점검 결과, 변경 파일, 다음 작업자 규칙 기록</td>
</tr>
<tr>
<td><code>HANDOFF_BALANCE_V3.md</code></td>
<td>Hyeondeck 11-02</td>
<td>방치형 밸런스 v3(첫 7일 리텐션 중심)</td>
<td>에이전트 팀 결과, 사용자 결정 정리</td>
</tr>
<tr>
<td><code>작업준비_261106.md</code></td>
<td>Hyeondeck 11-06</td>
<td>다음 날 작업(광고 버섯, 던전 1~5, 꼬마 트리) 사전 조사와 "먼저 정할 질문"</td>
<td>코드 위치 조사, 결정이 필요한 질문 Q1~Q6 정리</td>
</tr>
<tr>
<td><code>AGENT_WORKLOG.md</code></td>
<td>LKH 10-27</td>
<td>버그 T1~T6을 에이전트들이 나눠 분석, 수정한 기록</td>
<td>이론(Opus) → 검증(Sonnet) → 재설정 → 검증 2</td>
</tr>
<tr>
<td><code>DATA_AUDIT.md</code></td>
<td>LKH 11-03</td>
<td>표, 코드, 씬 대조 결과</td>
<td>Codex, Claude가 데이터 누락 조사</td>
</tr>
<tr>
<td><code>HANDOFF_DEVMODE.md</code></td>
<td>LKH 11-05</td>
<td>테스트용 개발자 모드</td>
<td>사용법, 기능 추가 규칙</td>
</tr>
<tr>
<td><code>UI_REWORK_GUIDE.md</code></td>
<td>Edjeodhe 10-28</td>
<td>와이어프레임 ↔ 프로젝트 대응, <strong>유니티 초보자용</strong> 작업 가이드</td>
<td>코드 없이 할 수 있는 범위와 코드가 필요한 곳(⚠️) 구분</td>
</tr>
<tr>
<td><code>UI_REWORK_LOG.md</code></td>
<td>Edjeodhe 11-04 (15회 갱신)</td>
<td>UI 개편 1~24차 변경, 충돌 주의</td>
<td>머지할 때 볼 변경 기록, 공통 규격(<code>UiSkin</code>)</td>
</tr>
</tbody>
</table></div>
<h3>2.3 인계문서 형식 (공통으로 굳어진 것)</h3>
<ul>
<li>머리말에 <strong>작성일, 기준 브랜치, 기준 커밋 해시</strong> 기재, 어느 시점 기준인지 바로 파악</li>
<li>상태 표시 <strong>✅ 확인됨 / ⚠️ 확인 필요 / ❓ 결정 필요</strong>, AI가 확인하지 못한 항목(실기기, 에디터 플레이 등)을 숨기지 않고 기록</li>
<li><strong>"왜 했나 → 무엇을 바꿨나 → 어떻게 확인하나 → 문제가 생기면 무엇을 되돌리나 → 남은 일"</strong> 순서</li>
<li><strong>사용자 결정은 번호로 고정</strong> (밸런스 D1~D11, 기획 Q1~Q6), 다음 세션이 결정을 다시 뒤집지 않게 방지</li>
<li>짧은 한국어 문장, 날짜별 요약은 아래로, "지금 상태"는 맨 위로 (11-11 재구성)</li>
</ul>
<h3>2.4 효과</h3>
<ul>
<li>브랜치 4개를 계속 머지하면서도 다음 사람이 문서 하나로 진행 상황 파악</li>
<li>AI가 새 세션에서 같은 조사를 반복하지 않음 (<code>AGENT_WORKLOG.md</code> 규칙: "이미 기록된 조사, 결론은 다시 하지 않는다")</li>
<li>미확인 항목(⚠️)이 남은 일 목록으로 이어져 출시 체크리스트(<code>HANDOFF.md</code> 0.3)로 전환</li>
</ul>
<hr />
<h2>3. 프로젝트에서 AI 사용 내용 (영역별)</h2>
<h3>3.1 버그 분석 - 역할을 나눈 에이전트 (10-27, LKH)</h3>
<ul>
<li>버그와 설계 6건(T1 콤보 초기화, T2 스킬 중복, T3 재시도 버튼, T4 황금 변종, T5 보스 보상, T6 단계적 허들) 분담</li>
<li>순서: <strong>이론(Opus, 코드 수정 없음) → 검증 1(Sonnet, 코드 대조) → 재설정(Opus, 수정) → 검증 2(Sonnet)</strong></li>
<li>설계안(T5, T6)은 "구현은 사용자 승인 후"로 묶고, 사용자 결정 목록을 따로 정리한 뒤 2차 구현</li>
</ul>
<h3>3.2 방치형 전환과 기능 구현 (10-29 ~ 11-12)</h3>
<ul>
<li>판 플레이 게임을 방치형으로 바꾸는 구조 변경 (Main 씬 허브, 기존 판은 던전 1로)</li>
<li>장비, 꼬마 합성, 뽑기, 강화, 던전 2~5, 일일과 주간 퀘스트, 7일 출석, 룰렛, 도감 세트, 해금 팝업, 버섯 특성 등 대부분의 기능을 Claude Code로 구현</li>
<li>PC판 MoreMustMush 코드(<code>Game.Farm*.cs</code>, <code>Game.Quests</code>, 타격 이펙트)를 읽고 모바일에 맞게 이식</li>
</ul>
<h3>3.3 밸런스 에이전트 팀 (11-02 ~ 11-12) - 가장 큰 AI 활용</h3>
<ul>
<li><strong>관리자(메인, Opus) + 조사(Sonnet), 이론(Opus), 검증(Opus), 실측(Sonnet)</strong>, 정의는 <code>.claude/agents/idle-*.md</code>, 세계수용 <code>worldtree-theory/verify</code></li>
<li>공유 폴더 <code>밸런스설계/</code>에서 <strong>한 파일 = 한 작성자</strong> 규칙, 요청은 <code>#번호</code>로 주고받고 <code>요청보기.py</code>로 확인, 코드와 표는 관리자만 수정</li>
<li>실측 에이전트는 <strong>실제 게임 DLL(Assembly-CSharp)을 호출하는 시뮬레이터</strong>로 스테이지별 도달 시간 측정, 이론 수치를 실제 코드로 재확인</li>
<li>검증은 <strong>별도 스크립트로 독립 재계산</strong>, 같은 계산을 두 가지 방법으로</li>
<li>사용자 기준(스테이지 1~5는 무강화로, 첫 1시간 동안 5분 넘는 허들 없음, 광고 "절반" 시청 기준 등)과 결정(D1~D11)을 README에 고정</li>
<li>결과: 방치 밸런스 v3(11-02) → 1차 완료(11-03) → 11-10 개편, 재측정 / 세계수 밸런스 v3~v7 (검증 라운드 7회 이상)</li>
</ul>
<h3>3.4 최적화, 안정화 (10-30, 11-02, 11-06, 11-10, 11-12)</h3>
<ul>
<li>점검 → 수정 → <code>dotnet build</code>로 컴파일 확인 → <strong>서브에이전트 코드 리뷰</strong> → 지적 반영 순서</li>
<li>주요 결과: PlayerPrefs 캐시(10만 회 737ms → 0.5ms), 저장 모으기, 전투 서브 캔버스, 시계 조작 차단(<code>GameClock</code>), 광고 동의(UMP), 세이브 백업, 폰트 아틀라스 33% 감소, 미사용 리소스와 코드 전수 정리</li>
</ul>
<h3>3.5 데이터 표 정리 (11-02 ~ 11-12)</h3>
<ul>
<li>코드에 박힌 수치를 <code>GameBalance.xlsx</code>(→ <code>MainTable.xlsx</code>)로 옮기고 게임이 표를 읽도록 연동</li>
<li>Codex와 Claude로 <strong>전수 조사 1~3차</strong>, 표 23시트, 코드, 씬, 프리팹, Resources를 대조해 누락 행 추가와 ID 겹침 정리, 재대조 스크립트 <code>Tools/audit_game_data.py</code></li>
<li>브랜치 머지 때 엑셀 충돌은 시트 단위 병합 스크립트로 처리 (<code>밸런스설계/tools/merge_*.py</code>)</li>
</ul>
<h3>3.6 아트 (Codex 이미지 생성)</h3>
<ul>
<li>던전과 뽑기 탭 배너, 카드, 인게임 버섯, 수확기, 아이콘 등 <strong>임시 그림</strong>을 Codex CLI로 생성 (기존 수채화 그림을 참고 이미지로)</li>
<li>이후 정식 리소스가 나오면 교체 (11-04~11-05)</li>
</ul>
<h3>3.7 UI 개편 (Edjeodhe, 11-04 ~ 11-06)</h3>
<ul>
<li>와이어프레임 기준 UI 1~24차 개편, AI가 <strong>유니티 초보자용 가이드</strong>를 만들어 디자이너가 코드 없이 할 수 있는 범위 구분</li>
<li>공통 규격(색은 그림으로, 층 순서, 하단 바)을 <code>UiSkin.cs</code> 상수로 고정, 변경 기록으로 머지 충돌 대비</li>
</ul>
<h3>3.8 Unity 에디터 조작 (Unity MCP)</h3>
<ul>
<li>에디터 안 코드 실행, 씬과 프리팹 수정, 스크린샷, 플레이 모드 확인, 빌드 실행</li>
<li>알게 된 제약을 인계문서에 기록: 스크린샷에 오버레이 캔버스 미포함, 에디터가 뒤에 있으면 프레임 정지(<code>EditorApplication.Step()</code>으로 진행), <code>AssetDatabase.DeleteAsset</code> 차단(<code>git rm</code>으로 대체), 빌드는 <code>delayCall</code> 안에서 실행</li>
</ul>
<h3>3.9 출시 준비</h3>
<ul>
<li>구글 플레이 대상 API 36, 업로드 키 설정, AAB 빌드, 개발자 모드 출시 빌드 제외, 실제 광고 ID 적용, 영어 번역(문자열 표, 기기 언어 자동 선택)</li>
<li>Firebase Test Lab Game Loop 벤치마크 (FPS, CPU, GPU, 메모리 자동 측정)</li>
</ul>
<hr />
<h2>4. 내(Hyeondeck) AI 사용 내역</h2>
<div class="tw">
<table>
<thead>
<tr>
<th>날짜</th>
<th>AI로 한 일</th>
<th>방식</th>
</tr>
</thead>
<tbody>
<tr>
<td>10-29</td>
<td>방치형 전환 기획 정리(<code>HANDOFF_IDLE_PIVOT.md</code>), 밸런스 초안(<code>BALANCE_IDLE.md</code>)</td>
<td>와이어프레임, 레퍼런스를 읽혀 결정 사항, 공식 정리</td>
</tr>
<tr>
<td>10-30</td>
<td>강화, 성장 곡선 재설계, 꼬마 합성, 뽑기 연출, 절전 모드, 1차 최적화</td>
<td>Claude Code 구현 → <code>dotnet build</code> → 서브에이전트 코드 리뷰 3건 반영 → <code>HANDOFF_OPTIMIZATION.md</code></td>
</tr>
<tr>
<td>11-02</td>
<td>수치 표 이전, AdMob, 광고 상자, 일일 퀘스트, 2차 최적화, <strong>방치 밸런스 v3</strong></td>
<td><strong>밸런스 에이전트 팀을 처음 꾸림</strong>(<code>.claude/agents/idle-*.md</code>, <code>밸런스설계/README.md</code>), 사용자 결정 D1~D10</td>
</tr>
<tr>
<td>11-03</td>
<td>밸런스 1차 완료(D11), 광고 미디에이션</td>
<td>에이전트 결과 적용, 실제 광고 ID 노출 위험을 보고 테스트 ID로 되돌림</td>
</tr>
<tr>
<td>11-06</td>
<td>던전 2~5, 출시 안정화 1, 2차, 7일 출석</td>
<td><code>작업준비_261106.md</code>로 전날 조사, 질문 정리 → 다음 날 구현</td>
</tr>
<tr>
<td>11-09</td>
<td>영어 번역, 해금 팝업, 코드 UI 캔버스화, 폰트 굽기 최적화</td>
<td>코드로 만들던 팝업을 프리팹으로 옮겨 디자이너가 고칠 수 있게</td>
</tr>
<tr>
<td>11-10</td>
<td>밸런스 개편, 가이드 퀘스트, 시뮬 갱신, 재측정, 룰렛</td>
<td>시뮬을 지금 규칙에 맞추고(<code>f6dcef5</code>) 120일 안정성 시뮬</td>
</tr>
<tr>
<td>11-12</td>
<td>버섯 특성 창</td>
<td>편성 화면에 특성 나무 추가(효과 적용은 남음)</td>
</tr>
</tbody>
</table></div>
<hr />
<h2>5. 잘 된 점</h2>
<ol>
<li><strong>역할 분리와 상호 검증</strong><br>이론과 검증을 다른 에이전트, 다른 스크립트로 계산해 계산 실수와 코드와 어긋난 가정 차단 (예: 공격속도 상한 적용 시점 정정, 펫 삭제 후 무기 효과 1.75배 보정)</li>
<li><strong>실제 게임 코드로 재는 시뮬</strong><br>엑셀, 파이썬 모델만이 아니라 실제 DLL을 불러 측정, 표 변경 후 진행 속도를 숫자로 확인</li>
<li><strong>결정을 문서에 번호로 고정</strong><br>세션이 바뀌어도 "첫 7일 리텐션 중심", "광고 절반 기준" 같은 방향 유지</li>
<li><strong>인계문서로 브랜치 4개 머지 관리</strong><br>겹치는 ID, 코드, 씬을 문서에 기록하고 머지 때 확인 (<code>UI_REWORK_LOG.md</code> 주의사항, 엑셀 ID 대역 규칙)</li>
<li><strong>사람이 정할 것과 AI가 할 것 구분</strong><br>구조 변경, 목표, 기준은 사용자에게 확인, AI는 설계안과 권장 기본값만 제시 (<code>AGENT_WORKLOG.md</code> "구현은 사용자 승인 후")</li>
<li><strong>반복 작업 대행</strong><br>전수 조사, 미사용 리소스 정리, 번역 누락 점검, 커밋 메시지와 인계문서 작성처럼 길고 반복적인 작업 위임</li>
</ol>
<h2>6. 어려웠던 점과 한계</h2>
<ol>
<li><strong>에디터, 실기기 확인 공백</strong><br>Unity MCP가 자주 끊겨 코드는 컴파일까지만 확인, 에디터 플레이와 실기기 확인은 ⚠️로 남은 작업 다수 (<code>HANDOFF_OPTIMIZATION.md</code>), 실기기 터치 테스트는 출시 체크리스트에 잔류</li>
<li><strong>시뮬과 게임 규칙의 괴리</strong><br>기능이 빠르게 늘면서 밸런스 시뮬이 새 보상원(도감 세트, 주간 퀘스트, 룰렛)을 반영하지 못함, 삭제된 상수를 읽는 스크립트도 발생 (<code>HANDOFF.md</code> 9.2)</li>
<li><strong>에셋 파일 충돌</strong><br>폰트 동적 아틀라스, 엑셀, 씬 파일이 커밋마다 바뀌어 충돌 빈발 → 아틀라스 비워 고정 → 정적 굽기로 해결, 엑셀은 병합 스크립트</li>
<li><strong>위험한 설정의 즉시 적용</strong><br>개발 중 실제 광고 ID를 넣었다가 무효 트래픽 제재 위험으로 테스트 ID로 복구, 출시 직전에만 실제 ID로 바꾸는 순서 필요</li>
<li><strong>에이전트 작업 중단</strong><br>펫 삭제 밸런스 검증이 중간에 멈춰 다음 날 이어서 적용, 긴 작업은 단계마다 인계 기록이 있어야 재개 가능</li>
<li><strong>문서 양 증가</strong><br><code>HANDOFF.md</code>가 985줄까지 늘어 11-11에 "지금 상태"를 맨 위로, 날짜별 기록은 아래로 재구성</li>
<li><strong>임시 리소스 관리</strong><br>Codex로 만든 임시 그림과 정식 그림이 섞여 별도 정리 작업 발생 (미사용 리소스 59개 삭제 등)</li>
</ol>
<h2>7. 다음에 쓸 때 (정리)</h2>
<ul>
<li>작업 하나 = 인계문서 하나, 머리말에 기준 커밋, ✅⚠️❓ 표시, 남은 일, 이 형식은 그대로 유지</li>
<li>밸런스처럼 숫자가 중요한 작업은 <strong>이론 / 독립 검증 / 실제 코드 실측</strong>으로 나눈 팀 구조 유지, 게임 규칙이 바뀔 때마다 시뮬도 함께 고치는 단계를 작업 목록에 추가</li>
<li>에디터와 실기기 확인은 AI가 대신할 수 없는 부분이 남아, 사람이 확인할 목록을 처음부터 별도 관리</li>
<li>광고 ID, 서명 키처럼 되돌리기 어려운 설정은 AI가 바꾸기 전에 확인받는 규칙 적용</li>
<li>사용자 결정은 번호로 문서에 고정해 세션이 바뀌어도 유지</li>
</ul>
`
},
{
  folder: 'AI 활용 경험', type: 'AI 활용', date: '2026.11',
  title: 'Cloudflare 로그 서버 연결',
  sum: '서버 경험 없이 웹 콘솔만으로 로그 수집 → 분석 → 대시보드 → 종료까지 진행하며 AI의 틀린 안내를 교정한 기록',
  body: `
<p>작성: 현덕, 기간: 2026-10 ~ 2026-11, 도구: Claude(여러 세션), Cloudflare Workers + D1, Unity C#</p>
<h2>1. 한 줄 요약</h2>
<p>itch.io에 올린 인크리멘탈 게임(웹 + exe)의 <strong>분석용 로그만</strong> Cloudflare 무료 플랜으로 수집, AI와 함께 지표를 뽑아 밸런스 판단에 활용 / 서버 운영 경험이 없는 기획자가 <strong>웹 콘솔만으로</strong> 수집 → 분석 → 대시보드 → 종료까지 1회 완주</p>
<h2>2. 목표와 제약</h2>
<div class="tw">
<table>
<thead>
<tr>
<th>항목</th>
<th>내용</th>
</tr>
</thead>
<tbody>
<tr>
<td>목표</td>
<td>초반 이탈, 재방문, 보스 밸런스, 경제 곡선을 데이터로 보기</td>
</tr>
<tr>
<td>제약</td>
<td>무료 플랜(D1 쓰기 하루 10만 행, 읽기 500만 행, Worker 요청 하루 10만 건)</td>
</tr>
<tr>
<td>제약</td>
<td>wrangler(CLI) 없이 Cloudflare 대시보드로만 작업</td>
</tr>
<tr>
<td>원칙</td>
<td>재화, 저장 데이터는 유저 기기에 암호화 저장, 서버에는 <strong>로그만</strong></td>
</tr>
<tr>
<td>원칙</td>
<td>IP는 저장하지 않음, 유저는 무작위 <code>uid</code>로만 구분</td>
</tr>
</tbody>
</table></div>
<h2>3. 구조</h2>
<pre><code>게임(클라) → 로컬 큐(암호화) → POST /?k=KEY → Worker → D1
                                                    ├ logs (범용 이벤트)
                                                    ├ stage_end (스테이지 종료 전용)
                                                    └ suspect (분석에서 제외할 uid)
</code></pre>
<ul>
<li>이벤트: <code>session_start</code>, <code>stage_end</code>, <code>tree_up</code>, <code>tree_build</code>, <code>tree_act</code>, <code>quest_clear</code>, <code>ftue</code>, <code>crash</code>, <code>error</code>, <code>game_clear</code></li>
<li>중복 방지: 로그마다 <code>eid</code>를 붙이고 <code>INSERT OR IGNORE</code></li>
<li>이상 값 차단: Worker가 수신 시 형식과 범위를 검사, 비정상 묶음은 저장하지 않고 <code>suspect</code>에 기록</li>
<li>대시보드: Claude Artifact(Dashboard 타입)가 Cloudflare 커넥터로 D1을 <strong>실시간 조회</strong>, 5개 탭(개요, 퍼널과 스테이지, 밸런스, 세계수와 꼬마버섯, 안정성)</li>
</ul>
<h2>4. 진행 순서</h2>
<ol>
<li><strong>설계</strong><br>로그 이벤트와 스키마를 직접 먼저 정의해 AI에게 전달 (AI가 처음 제안한 스키마 대신 직접 설계한 스키마 기준)</li>
<li><strong>서버</strong><br>D1 생성 → 테이블 마이그레이션(SQL 붙여넣기) → Worker 코드를 대시보드 편집기에 붙여 배포 → 시크릿 <code>MMM_LOG_KEY</code> 설정 → curl 시험 로그로 확인</li>
<li><strong>클라이언트</strong><br><code>Telemetry.cs</code> 병합, <code>LogConfig.json</code>에 키 입력 후 재빌드, 웹과 exe에서 로그 수신 확인</li>
<li><strong>분석</strong><br>D1 콘솔 쿼리 → 지표 → 이상 발견 시 원인 추적</li>
<li><strong>대시보드</strong><br>반복해서 보는 지표를 Artifact로 고정</li>
<li><strong>개선</strong><br>국가 칸 추가, 개발자 모드 로그 제외, 버전 비교</li>
<li><strong>종료</strong><br>전체 CSV 백업 → 키 변경으로 전송 차단 → (며칠 뒤) Worker와 D1 삭제</li>
</ol>
<h2>5. AI 활용 방식</h2>
<ul>
<li><strong>역할 분리</strong><br>Claude 하나는 서버(Worker, SQL 마이그레이션), 다른 하나는 분석과 대시보드 담당, 결과물은 <strong>인수인계 문서(<code>HANDOFF.md</code>)</strong>로 교환, 이후 지표 조사용, 밸런스 근거용 문서도 별도로 만들어 다른 에이전트에게 전달</li>
<li><strong>설계는 직접, 구현은 AI</strong><br>스키마, 이벤트 이름, 제외 기준은 직접 결정, AI는 코드, 쿼리, 검증 담당</li>
<li><strong>경로는 한 번에 하나씩 질문</strong><br>"어디서 보냐고", "하나씩 경로설명해줘"처럼 콘솔의 정확한 메뉴 위치를 확인하며 진행</li>
<li><strong>결과는 수치로 확인</strong><br>쿼리 결과의 <code>rows_read</code>(읽은 행 수)를 함께 보고 무료 한도 안에서 동작하는지 확인</li>
</ul>
<h2>6. AI가 틀리거나 위험했던 것과 교정</h2>
<div class="tw">
<table>
<thead>
<tr>
<th>문제</th>
<th>원인</th>
<th>해결</th>
</tr>
</thead>
<tbody>
<tr>
<td>대시보드가 Worker 주소를 직접 호출할 수 있다고 안내</td>
<td>Artifact는 외부 호스트 호출이 막혀 있음 (AI가 확인 없이 단정)</td>
<td>Cloudflare 커넥터로 D1을 직접 조회하는 방식으로 변경</td>
</tr>
<tr>
<td><code>forbidden</code>(403)이 계속 나옴</td>
<td>시크릿 값에 공백, <code>&lt;&gt;</code>가 섞이거나 따옴표 누락</td>
<td>시크릿을 다시 설정하고 URL을 따옴표로 감쌈</td>
</tr>
<tr>
<td>D1 콘솔에서 "Requests without any query"</td>
<td>주석만 있는 SQL을 실행</td>
<td>주석 없는 붙여넣기용 SQL을 따로 제공</td>
</tr>
<tr>
<td>스테이지 지표가 비어 보임</td>
<td>다른 AI가 <code>stage_end</code>를 <code>logs</code>에서 조회하라고 안내 (테이블이 따로 있음)</td>
<td>테이블 구조를 확인하고 쿼리를 수정</td>
</tr>
<tr>
<td>재방문 쿼리가 30만 행을 읽음</td>
<td>상관 서브쿼리(EXISTS)</td>
<td>JOIN 방식으로 바꿔 약 1만 행으로 감소</td>
</tr>
<tr>
<td>튜토리얼 5단계가 0명</td>
<td>이탈이 아니라 <strong>로그 호출 누락</strong></td>
<td>클라에서 <code>Ftue(FTUE_FIRST_TREE)</code> 호출 추가 필요하다고 정리</td>
</tr>
<tr>
<td>크래시율 15%</td>
<td>웹 탭을 닫아도 크래시로 집계됨</td>
<td>지표에 "과대 집계" 주석</td>
</tr>
<tr>
<td>평균 잔액이 1e25로 치솟음</td>
<td>uid 1명의 잔액 1e27이 평균을 왜곡</td>
<td>해당 uid를 <code>suspect</code>로 제외, 평균 대신 중앙값 검토</td>
</tr>
<tr>
<td>보스 위치가 10/20/30과 14/24/34로 섞임</td>
<td>버전 문자열이 0.0.2 그대로라 신구 빌드가 섞임</td>
<td>시각과 첫 접속 버전으로 그룹을 나눠 비교, 빌드마다 버전을 올리도록 규칙화</td>
</tr>
<tr>
<td>개발자 계정이 지표에 섞임</td>
<td>개발 중 로그가 그대로 전송됨</td>
<td>개발자 모드 시 전송 차단 코드, 이미 쌓인 uid는 <code>suspect</code>에 수동 추가</td>
</tr>
</tbody>
</table></div>
<h2>7. 성과</h2>
<ul>
<li>로그 약 5,500건(<code>logs</code>), 스테이지 종료 7,100건(<code>stage_end</code>) 수집, 유저 300명 이상</li>
<li>지표로 확인한 것: 첫 보스(스테이지 10)에서 막힌 유저 비율, 튜토리얼 4단계 이탈, 후반 보스 실패율</li>
<li>보스 구조를 14로 바꾼 뒤 첫 보스 클리어율이 도전 51명 중 16명(31%)에서 11명 중 11명(100%)으로 상승 (표본이 작아 참고용)</li>
<li>밸런스 에이전트에게 넘길 근거 문서(<code>BALANCE_EVIDENCE.md</code>)와 지표 조사 문서(<code>METRICS_TASKS.md</code>) 작성</li>
</ul>
<h2>8. 배운 점 (재사용용)</h2>
<ol>
<li><strong>로그 설계가 분석의 한계를 결정</strong><br>5단계 로그가 빠지면 이탈이 아닌 "기록 없음", 새 로그는 실제 수신 여부를 첫날 확인</li>
<li><strong>버전 문자열은 빌드마다 상향</strong><br>올리지 않으면 신구 빌드 로그가 섞여 비교 불가</li>
<li><strong>개발자, 테스트 로그는 처음부터 분리</strong><br>보내지 않거나, 보낸다면 표시 부착</li>
<li><strong>평균은 이상치에 취약</strong><br>큰 수가 나오는 게임은 중앙값이나 유저별 첫 판 기준을 함께 확인, 반복 파밍이 평균을 부풀림</li>
<li><strong>AI의 "된다"는 확인 전까지 가설</strong><br>환경 제약(외부 호출 차단 등)은 안내를 받은 뒤 직접 1회 확인</li>
<li><strong>무료 한도는 숫자로 관리</strong><br>쿼리마다 읽은 행 수 확인, 상관 서브쿼리 지양</li>
<li><strong>쓰기는 사람이 확정</strong><br><code>suspect</code> 추가, 삭제 같은 변경은 AI가 제안하고 직접 승인</li>
<li><strong>인수인계 문서 우선 작성</strong><br>세션이 길어지면 맥락이 사라짐, 현재 상태, 확정 결정, 미결 사항, 쓰지 않기로 한 것을 문서로 남기면 다른 에이전트가 바로 이어받음</li>
<li><strong>키는 어디에도 기록하지 않음</strong><br>채팅, 저장소, 문서에 값을 남기지 않고, 웹 빌드에 들어간 키는 스팸 방지용일 뿐 보안 수단이 아님</li>
</ol>
<h2>9. 종료 절차 (진행 상황)</h2>
<div class="tw">
<table>
<thead>
<tr>
<th>단계</th>
<th>상태</th>
</tr>
</thead>
<tbody>
<tr>
<td>1. 로그 백업 (<code>logs</code> 5,540행, <code>stage_end</code> 7,121행, <code>suspect</code> 1행, CSV)</td>
<td>완료</td>
</tr>
<tr>
<td>2. 게임에서 전송 끄기 (<code>LogConfig.json</code> 키 비우고 재빌드)</td>
<td>예정</td>
</tr>
<tr>
<td>3. Worker 막기 (<code>MMM_LOG_KEY</code> 값 변경 후 Deploy)</td>
<td>오늘 할 일</td>
</tr>
<tr>
<td>4. 막혔는지 확인 (<code>MAX(ts)</code>가 더 이상 바뀌지 않는지)</td>
<td>며칠 뒤</td>
</tr>
<tr>
<td>5. Worker, D1 삭제</td>
<td>확인 후</td>
</tr>
<tr>
<td>6. 대시보드 정리 (D1을 지우면 조회가 안 됨)</td>
<td>마지막</td>
</tr>
</tbody>
</table></div>
<h2>10. 다음에 같은 작업을 한다면</h2>
<ul>
<li>시작 전에 <strong>이벤트 명세와 버전 규칙</strong> 확정</li>
<li>튜토리얼과 핵심 구간 로그가 실제로 들어오는지 <strong>빌드 직후 5분 안에</strong> 확인</li>
<li>대시보드는 처음부터 만들지 않고 <strong>쿼리로 먼저 지표를 확인한 뒤</strong> 반복해서 보는 것만 고정</li>
<li>수집 종료 시 필요한 <strong>백업 → 차단 → 삭제 순서</strong>를 처음부터 계획에 포함</li>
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

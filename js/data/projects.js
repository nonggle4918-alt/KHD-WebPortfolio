// 프로젝트 데이터. 항목 하나 = 프로젝트 카드 하나 + 상세 패널 하나.
// 기간(p) 기준으로 최신순 자동 정렬된다.
const SYM='assets/img/symbion.jpg';

const P=[
 {t:'언리얼프로젝트A',eng:'unreal',pc:1,sub:1,role:'기획, GOAP 적 AI 설계, 구현',key:'처음 쓰는 언리얼로 약 19일 만에 적 AI 7종, 보스, 랜덤 맵까지',p:'2026.11 (약 19일)',team:'2명 / 학습 프로젝트',d:'UE 5.8 사이버펑크 FPS 로그라이크 학습 프로젝트, Claude Code와 unreal-mcp로 블루프린트를 작성하며 GOAP 적 AI 설계, 구현',bg:'linear-gradient(160deg,#0e4a5a,#0b1418)',shape:'cone'},
 {t:'MoreMustMush',cs:'mmm',itch:'https://minsung0421.itch.io/moremustmush',eng:'unity',pc:1,mob:1,img:ASSET['img/mmm.jpg'],fit:'cover',pos:'center 30%',bgc:'#2a2233',role:'시스템·데이터 기획, 구현, Excel DB 연동, 로그 수집',key:'300명+ 로그 1만 2천여 건으로 보스 병목 수정',p:'2026.09 - 2026.11',team:'5명 / 기획 5',d:'버섯 핀볼 인크리멘탈 게임, Excel 게임 DB를 직접 설계해 Unity에 연동하고, Web 빌드에 Cloudflare 로그 수집 연결',bg:'linear-gradient(160deg,#4a2a5a,#150e1b)',shape:'orb'},
 {t:'심비온',itch:'https://mystia1.itch.io/symbion',eng:'unity',pc:1,cs:'sy',role:'메인 시스템 기획, 구현, 맵 툴 제작, 빌드·사후 관리',key:'46일 만에 itch.io 1.00 버전 출시',p:'2026.07 - 2026.09',team:'5명 / 기획 5 (바이브 코딩 구현)',d:'2D 횡스크롤 액션 플랫포머, 5인 기획 팀이 46일 동안 바이브 코딩으로 구현해 itch.io 출시',bg:'linear-gradient(160deg,#2b2350,#121019)',img:SYM},
 {t:'체스 랜덤 디펜스',eng:'unity',pc:1,img:'assets/img/chess.jpg',role:'UI, 콘텐츠 기획, 전투 레벨, 데이터 연동',key:'로그라이크 전투 레벨과 데이터 연동',p:'2026.06 - 2026.07',team:'2명 / 기획 2',d:'로그라이크 장르의 전투 레벨 디자인과 데이터 연동 파이프라인 구축 프로젝트',bg:'linear-gradient(160deg,#1f3550,#0f141c)',shape:'orb'},
 {t:'보드게임 프로젝트',eng:'unity',pc:1,role:'시스템 기획, 구현',key:'인게임 경제 구조 설계와 QA 리드',p:'2026.05 - 2026.06',team:'5명 / 기획 5',d:'인게임 경제 구조 설계와 QA 리드를 통한 시스템 루프 검증 프로젝트',bg:'linear-gradient(160deg,#4a3818,#16110a)',shape:'cube'},
 {t:'SurvivalBreak',eng:'unity',vid:ASSET['vid/sb.mp4'],vpo:ASSET['vid/sb_poster.jpg'],mob:1,img:'assets/img/survivalbreak.png',fit:'auto 46%',pos:'center 32%',role:'단독 기획 (성장 구조, 몬스터, 밸런스 설계)',key:'6차 빌드까지 플레이 테스트로 밸런스 개선',p:'2024.03 - 2024.09',team:'3명 / 기획 1(본인), 프로그래머 2',d:'캐주얼과 로그라이크를 결합한 2D 톱뷰 모바일 서바이벌, 6차 빌드까지 밸런스 조정',bg:'linear-gradient(160deg,#1f4030,#0d1510)',shape:'cone',cs:'sb'},
 {t:'PoodTool',eng:'unity',mob:1,yt:'https://www.youtube.com/watch?v=zxG4G_Cmkqo',img:'assets/img/poodtool.jpg',pos:'center 0%',role:'레벨 설계, DB 문서, 플레이 흐름',key:'맵 툴로 3개 스테이지 레벨 구조 설계',p:'2021.06 - 2021.12',team:'6명 / 기획 3, 프로그래머 2, 아트 1',d:'적과의 상호작용으로 출구까지 가는 모바일 캐주얼 퍼즐, 자체 맵 툴로 스테이지 설계',bg:'linear-gradient(160deg,#3a2550,#120c19)',shape:'cube',cs:'pt'},
 {t:'쯔꾸르 공포게임',eng:'unity',pc:1,sub:1,role:'콘텐츠 기획, 레벨 디자인',key:'연출 중심 공포감과 이벤트 동선 설계',p:'2021.06 - 2021.07',team:'5명 / 기획 2, 프로그래머 2, 아트 1',d:'단순한 조작과 강렬한 연출로 공포감을 키우고 이벤트 동선 개선',bg:'linear-gradient(160deg,#4a1d24,#14090b)',shape:'orb'},
];

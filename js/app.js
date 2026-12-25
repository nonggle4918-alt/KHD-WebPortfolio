const focusStack=[];
function openCS(k){const p=document.getElementById('panel-'+k);if(!p)return;if(p.hidden){focusStack.push(document.activeElement);history.pushState({cs:k},'')}p.hidden=false;p.scrollTop=0;p.querySelectorAll('[data-poster]').forEach(v=>{v.poster=v.dataset.poster;v.removeAttribute('data-poster')});p.querySelectorAll('.tw,pre').forEach(x=>{if(x.scrollWidth>x.clientWidth)x.tabIndex=0});document.body.style.overflow='hidden';p.querySelector('[data-close]').focus()}
// 열린 패널 중 맨 위(z-index가 큰 것)
const topCS=()=>[...document.querySelectorAll('.cs-panel:not([hidden])')].sort((a,b)=>(+b.style.zIndex||0)-(+a.style.zIndex||0))[0];
// 휴대폰 뒤로 버튼으로도 창 닫기: 열 때 기록 추가, 버튼으로 닫으면 그 기록 회수
let backSkip=0;
addEventListener('popstate',()=>{if(backSkip){backSkip--;return}if(closeContact){closeContact(true);return}if(topCS())closeCS(null,true)});
let closeContact=null; // 연락처 창이 열려 있을 때만 닫기 함수
function closeCS(p,byBack){p=p||topCS();if(p){if(!byBack&&history.state?.cs){backSkip++;history.back()}p.hidden=true;p.querySelectorAll('video').forEach(v=>v.pause());const f=focusStack.pop();if(!document.querySelector('.cs-panel:not([hidden])'))document.body.style.overflow='';f?.focus()}}
document.addEventListener('click',e=>{const o=e.target.closest('[data-cs]');if(o){openCS(o.dataset.cs);return}const pd=e.target.closest('[data-pdoc-title]');if(pd){openDoc(pd.dataset.pdocTitle);return}
 if(e.target.closest('[data-close]')){closeCS(e.target.closest('.cs-panel'));return}
 const a=e.target.closest('[data-anchor]');if(a){e.preventDefault();document.querySelector(a.getAttribute('href'))?.scrollIntoView({behavior:'smooth'})}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!closeContact)closeCS();
 // 열린 창 안에서만 Tab 이동
 if(e.key!=='Tab')return;const m=document.querySelector('.cmodal:not([hidden])')||topCS();if(!m)return;
 const f=[...m.querySelectorAll('a[href],button,video[controls],[tabindex="0"]')].filter(x=>x.offsetParent!==null),a=f[0],z=f[f.length-1],c=document.activeElement;
 if(!m.contains(c)||c===(e.shiftKey?a:z)){e.preventDefault();(e.shiftKey?z:a).focus()}});
const EMAIL='gusejr2845@naver.com', PHONE='010-5594-2845';
document.getElementById('mail').textContent=EMAIL;
(()=>{const m=document.getElementById('contactModal');let back=null;
 const close=byBack=>{if(m.hidden)return;if(byBack!==true){backSkip++;history.back()}m.hidden=true;closeContact=null;back?.focus()};
 const open=()=>{back=document.activeElement;m.hidden=false;history.pushState({contact:1},'');closeContact=close;m.querySelector('[data-cclose]').focus()};
 document.querySelectorAll('[data-contact]').forEach(b=>b.addEventListener('click',open));
 m.addEventListener('click',e=>{if(e.target===m||e.target.closest('[data-cclose]'))close();const c=e.target.closest('[data-cv]');if(c){const v=c.dataset.cv;navigator.clipboard?.writeText(v).then(()=>toast('복사했습니다'),()=>toast(v))}});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!m.hidden){e.stopImmediatePropagation();close()}});
})();
// 휴대폰 섹션 메뉴
(()=>{const b=document.getElementById('mbtn'),n=document.getElementById('secnav');
 const set=o=>{n.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.textContent=o?'닫기':'메뉴'};
 b.addEventListener('click',e=>{e.stopPropagation();set(!n.classList.contains('open'))});
 document.addEventListener('click',()=>set(false));addEventListener('popstate',()=>set(false));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&n.classList.contains('open')){set(false);b.focus()}});
})();
function toast(m){const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent=m;document.body.appendChild(t);setTimeout(()=>t.remove(),1800)}
document.querySelectorAll('[data-copy],a[href="#contact"].pill:not(.blue)').forEach(b=>b.addEventListener('click',e=>{if(b.getAttribute('href')==='#contact')e.preventDefault();navigator.clipboard?.writeText(EMAIL).then(()=>toast('이메일을 복사했습니다'),()=>toast(EMAIL))}));

// 프로젝트는 항상 최신순 (기간 시작일 내림차순)
P.sort((a,b)=>b.p.localeCompare(a.p));
document.querySelectorAll('.tool').forEach(b=>{const fit=()=>{const t=b.querySelector('.tip');if(!t)return;t.style.setProperty('--dx','0px');const r=t.getBoundingClientRect(),over=r.right-(document.documentElement.clientWidth-12);if(over>0)t.style.setProperty('--dx',-over+'px')};b.addEventListener('mouseenter',fit);b.addEventListener('focus',fit)});

// 문서: 여기 배열에 추가하면 카드와 읽기 화면이 자동으로 생깁니다

const renderDoc=d=>{const b=document.getElementById('docBody');document.getElementById('docTop').textContent=[...new Set([d.folder,d.type])].join(' / ');
 b.innerHTML=`<span class="mono">${[...new Set([d.folder,d.type,d.date])].join(' / ')}</span><h1>${d.title}</h1>${d.body.replace(/docs\/[\w.-]+/g,m=>ASSET[m]||m)}`;
 // 목차를 누르면 해당 제목으로 이동
 const hs=[...b.querySelectorAll('h2')].filter(h=>h.querySelector('.mono'));
 // 제목 단계 보정: h2 바로 아래 h4는 h3로
 let lv=2;b.querySelectorAll('h2,h3,h4').forEach(h=>{const n=+h.tagName[1];if(n===4&&lv===2){const x=document.createElement('h3');x.className='sub4';x.innerHTML=h.innerHTML;h.replaceWith(x)}else lv=n});
 b.querySelectorAll('.dtoc li').forEach((l,i)=>{if(!hs[i])return;hs[i].id='doc-s'+i;l.innerHTML=`<a href="#doc-s${i}" data-anchor>${l.innerHTML}</a>`});zoomable(b)};
// 기획서 그림을 누르면 원본 크기로 새 탭에 열기
const zoomable=el=>el.querySelectorAll('.dfig img').forEach(m=>{if(m.closest('a'))return;const a=document.createElement('a');a.href=m.getAttribute('src');a.target='_blank';a.rel='noopener';a.title='크게 보기';m.replaceWith(a);a.append(m)});
document.querySelectorAll('.cs-panel').forEach(zoomable);
function openDocIdx(i){renderDoc(DOCS[i]);openCS('doc')}
// 문서 본문(docs.js)은 페이지가 다 뜬 뒤에 불러온다. 그 전에 누르면 바로 불러와서 연다
let docsP;const loadDocs=()=>docsP||=new Promise((ok,no)=>{const s=document.createElement('script');s.src='js/data/docs.js';s.onload=()=>{initDocs();ok()};s.onerror=()=>{docsP=null;no()};document.body.append(s)});
const openDoc=t=>loadDocs().then(()=>openDocIdx(DOCS.findIndex(d=>d.title===t)),()=>toast('문서를 불러오지 못했습니다. 다시 눌러 주세요'));
addEventListener('load',()=>setTimeout(()=>loadDocs().catch(()=>{}),200));
function initDocs(){
// 원본 기획서: 구글 드라이브 링크가 있으면 '원본 보기' 버튼
DOCS.forEach(d=>{if(d.link)d.body=`<p class="docact"><a class="pill" href="${d.link}" target="_blank" rel="noopener">원본 보기 ↗</a></p>`+d.body});
// 묶음 문서: 원본 기획서 목록. link를 하나라도 넣으면 목록과 '열기' 버튼이 보임
DOCS.forEach(d=>{if(d.sources?.some(x=>x.link))d.body+=`<h2>원본 기획서</h2><ul class="srcs">${d.sources.map(x=>`<li><span>${x.title}</span> <span class="mono">${x.date}</span>${x.link?` <a class="pill" href="${x.link}" target="_blank" rel="noopener">열기 ↗</a>`:''}</li>`).join('')}</ul>`});
buildFolders()}
document.addEventListener('click',e=>{
 const l=e.target.closest('[data-doc-link]');
 if(l){e.preventDefault();const d=DOCS.find(x=>x.title===l.dataset.docLink);if(!d)return;
  renderDoc(d);
  document.getElementById('panel-doc').scrollTop=0}});
function buildFolders(){
 // 문서철: 대분류(이력서 / 프로젝트 / AI 활용) → 프로젝트는 프로젝트별 폴더 → 문서
 const FC={'프로젝트':'#7A3E00','전투 기획서':'#8A3B2A','학습 문서':'#5F5A22','AI 활용 경험':'#5A4636'};
 const TOP=['이력서','통합 경험 문서','전투 기획서','학습 문서','AI 활용 경험'], grp=d=>TOP.includes(d.folder)?d.folder:'프로젝트';
 const tops=['프로젝트','전투 기획서','학습 문서','AI 활용 경험'].filter(n=>DOCS.some(d=>grp(d)===n));
 const LOOSE=DOCS.map((rd,ri)=>rd.folder==='이력서'?`<button type="button" class="dcard loose" data-doc="${ri}"><span class="dtype r">${rd.type}</span><h3>${rd.title}</h3><p>${rd.sum}</p><span class="dmeta"><span>${rd.date}</span><span>읽기 →</span></span></button>`:'').join('');

 const subs=[...new Set(DOCS.filter(d=>grp(d)==='프로젝트').map(d=>d.folder))];
 const box=document.getElementById('folders');
 const fold=(n,ds,attr,meta,list)=>`<button type="button" class="folder" ${attr}="${n}" style="--fc:${FC[n]||FC['프로젝트']}" aria-label="${n} 문서철, ${meta.replace(/<.*?>/g,'')}">
   ${ds.slice(0,3).map((t,k)=>`<span class="sheet" style="--k:${k}" aria-hidden="true"></span>`).join('')}
   <span class="front"><b>${n}</b><span class="flist">${list.join(', ')}</span><span class="fmeta">${meta}</span></span></button>`;
 box.innerHTML=LOOSE+tops.map(n=>{const ds=DOCS.filter(d=>grp(d)===n);
  return n==='프로젝트'?fold(n,ds,'data-folder',`<span class="fp">프로젝트 ${subs.length+2}개 / </span>문서 ${ds.length+DOCS.filter(d=>d.folder==='통합 경험 문서').length}개`,[...subs,'SurvivalBreak','PoodTool']):fold(n,ds,'data-folder',`문서 ${ds.length}개`,ds.map(d=>d.title))}).join('')
  +'<div class="finline" id="folderDocs"><div class="fhead"><button type="button" class="pill" id="folderBack">← 전체 문서철</button></div><div class="fgrid" id="folderGrid"></div></div>';
 const card=(d,i)=>`<button type="button" class="dcard" data-doc="${i}"><span class="dtype ${d.type==='AI 활용'?'a':'r'}">${d.type}</span><h3>${d.title}</h3><p>${d.sum}</p><span class="dmeta"><span>${d.date}</span><span>읽기 →</span></span></button>`;
 const grid=document.getElementById('folderGrid'),back=document.getElementById('folderBack');let sub=null;
 const docsOf=n=>DOCS.map((d,i)=>[d,i]).filter(([d])=>d.folder===n).map(([d,i])=>card(d,i)).join('');
 function showTop(n){sub=null;back.textContent='← 전체 문서철';
  grid.innerHTML=n==='프로젝트'?docsOf('통합 경험 문서')+subs.map(p=>{const ds=DOCS.filter(d=>d.folder===p);return ds.length===1?docsOf(p):fold(p,ds,'data-sub',`문서 ${ds.length}개`,ds.map(d=>d.title))}).join(''):DOCS.map((d,i)=>[d,i]).filter(([d])=>grp(d)===n).map(([d,i])=>card(d,i)).join('')}
 function closeF(){sub=null;box.classList.remove('open');box.querySelectorAll(':scope>.folder').forEach(x=>{x.classList.remove('on');x.setAttribute('aria-expanded','false')})}
 box.addEventListener('click',e=>{
  const dd=e.target.closest('.dcard.loose');if(dd){openDocIdx(+dd.dataset.doc);return}
  if(e.target.closest('#folderBack')){if(sub){showTop('프로젝트');return}const on=box.querySelector(':scope>.folder.on');closeF();on?.focus();return}
  const s2=e.target.closest('[data-sub]');if(s2){sub=s2.dataset.sub;back.textContent='← 프로젝트';grid.innerHTML=docsOf(sub);return}
  const b=e.target.closest('[data-folder]');if(!b)return;
  if(b.classList.contains('on')){closeF();return}
  box.querySelectorAll(':scope>.folder').forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-expanded',on)});
  showTop(b.dataset.folder);box.classList.add('open');if(box.getBoundingClientRect().top<72)box.scrollIntoView({block:'start'})});
 grid.addEventListener('click',e=>{const c=e.target.closest('[data-doc]');if(!c)return;openDocIdx(+c.dataset.doc)});
}


const cls={orb:'orb',cube:'cube',cone:'cone'};
// B안 히어로: 콘텐츠 폭 전체가 영상 영역, 양옆 여백에 이전, 다음 프로젝트 미리보기
(()=>{
 const L=P.filter(x=>!x.sub&&x.cs!=='ua').flatMap(x=>x.t!=='MoreMustMush'?[x]:[{...x,t:'MoreMustMush / Web',mob:0,hvid:ASSET['vid/mmm_web.mp4'],hpo:ASSET['vid/mmm_web.jpg'],img:ASSET['vid/mmm_web.jpg'],fit:'cover',pos:'center',bgc:'#000'},{...x,t:'MoreMustMush / Mobile',pc:0,vid:ASSET['vid/mmm_mob.mp4'],vpo:ASSET['vid/mmm_mob.jpg'],p:'2026.10 - 2026.11',team:'4명 팀 / 브랜치별 협업',role:'방치형 전환 기획, 밸런스, 최적화, 기능 구현',key:'방치형 전환 기획, 밸런스 설계',kl:'담당',d:'PC 웹판을 안드로이드 방치형으로 옮긴 버전, 같은 버섯 세계를 다른 관점의 게임으로 재설계'}]),N=L.length,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,SYP='assets/img/symbion-hero.jpg';
 const $=id=>document.getElementById(id),st=$('stage'),tl=$('tl3');
 const bg=x=>x.t==='심비온'?`#000 center/cover no-repeat url(${SYP})`:x.img?`#000 ${x.pos||'center'}/${x.fit||'cover'} no-repeat url(${x.img})`:x.bg;
 tl.innerHTML=L.map((x,i)=>`<button type="button" role="tab" data-i="${i}" title="${x.t}" aria-label="${x.t}"><span class="mono">${x.p.split(' - ')[0]}</span><b>${x.t.replace('MoreMustMush / ','MMM ')}</b></button>`).join('');
 let stop=reduce||!!navigator.connection?.saveData,cur=0,ready=document.readyState==='complete',vis=true;
 // 첫 화면은 포스터 이미지만, 영상은 페이지 로드가 끝난 뒤 재생 (초기 전송량 절감)
 addEventListener('load',()=>setTimeout(()=>{ready=true;const v=$('fmedia').querySelector('video');if(v&&!stop&&vis){v.preload='auto';v.play().catch(()=>{})}},300));
 let go=function(i){cur=(i+N)%N;const x=L[cur];
  st.querySelector('.feat').classList.toggle('vert',!!x.vid||x.t==='PoodTool');$('fmedia').innerHTML=x.hvid?`<video src="${x.hvid}" poster="${x.hpo}" muted loop playsinline ${reduce||!ready?'':'autoplay'} preload="${ready?'auto':'none'}" aria-label="${x.t} PV"></video>`:x.vid?`<div class="vbg" style="background-image:url(${x.vpo})"></div><video class="vph" src="${x.vid}" poster="${x.vpo}" muted loop playsinline ${reduce||!ready?'':'autoplay'} preload="${ready?'auto':'none'}" aria-label="${x.t} 플레이 영상"></video>`:x.t==='심비온'?`<video src="${ASSET['hero.mp4']}" poster="${SYP}" muted playsinline ${reduce||!ready?'':'autoplay'} preload="${ready?'auto':'none'}" aria-label="심비온 하이라이트 영상" loop></video>`
   :x.t==='PoodTool'?`<div class="vbg" style="background-image:url(${x.img})"></div><video class="vph" src="${ASSET['pood.mp4']||'pood.mp4'}" poster="${x.img}" muted loop playsinline ${reduce||!ready?'':'autoplay'} preload="${ready?'auto':'none'}" aria-label="PoodTool 플레이 영상"></video>`
   :`<div class="vis" style="background:${bg(x)}">${x.img?'':`<div style="transform:scale(2.4)"><div class="piece ${cls[x.shape]}" style="position:static"></div></div>`}</div>`;
  const pb0=$('fpause'),pf=document.activeElement===pb0;$('finfo').innerHTML=`<span class="fdate-row"><span class="mono fdate">${x.p}</span></span><b>${x.t}</b>
   <span class="fbtns">${x.yt?`<a class="pill" href="${x.yt}" target="_blank" rel="noopener">▶ 플레이 영상 ↗</a>`:''}</span>`;
  $('finfo').firstChild.prepend(pb0);if(pf)pb0.focus();
  $('hkey').innerHTML=x.key?`<i class="hlab">${x.kl||'성과'}</i><span>${x.key}</span>`:'';$('hchips').innerHTML='<i class="hlab">작업</i>'+(x.role||'').replace(/\s*\(([^)]*)\)/,', $1').split(/,\s*/).map(r=>`<span>${r}</span>`).join('');
  {const v=$('fmedia').querySelector('video.vph');if(v&&x.t==='MoreMustMush / Mobile'){v.defaultPlaybackRate=v.playbackRate=.75;v.addEventListener('loadedmetadata',()=>{v.playbackRate=.75})}}$('fmedia').classList.remove('in');void $('fmedia').offsetWidth;$('fmedia').classList.add('in');
  st.querySelector('.prev .pimg').style.background=bg(L[(cur-1+N)%N]);st.querySelector('.next .pimg').style.background=bg(L[(cur+1)%N]);st.querySelector('.prev').dataset.t=L[(cur-1+N)%N].t;st.querySelector('.next').dataset.t=L[(cur+1)%N].t;
  [...tl.children].forEach((d,k)=>d.setAttribute('aria-selected',k===cur));
  const v=$('fmedia').querySelector('video[data-hl]');if(v){const[a,b2]=v.dataset.hl.split(',').map(Number);v.addEventListener('timeupdate',()=>{if(v.currentTime>=b2||v.currentTime<a-0.5)v.currentTime=a})}}
 st.querySelector('.prev').onclick=()=>go(cur-1);st.querySelector('.next').onclick=()=>go(cur+1);
 tl.addEventListener('click',e=>{const b=e.target.closest('button');if(b)go(+b.dataset.i)});
 st.addEventListener('keydown',e=>{if(e.target.isContentEditable)return;if(e.key==='ArrowLeft')go(cur-1);if(e.key==='ArrowRight')go(cur+1)});
 // 휴대폰: 좌우로 밀어서 넘기기
 let tx=0,ty=0;st.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});st.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.5)go(cur+(dx<0?1:-1))},{passive:true});
 // 영상 멈춤 버튼 (자동 재생 영상 제어)
 const pb=$('fpause');const lab=()=>{pb.textContent=stop?'▶':'❚❚';pb.setAttribute('aria-label',stop?'영상 재생':'영상 멈춤')};
 pb.onclick=()=>{stop=!stop;const v=$('fmedia').querySelector('video');if(v)stop?v.pause():(v.preload='auto',v.play().catch(()=>{}));lab()};
 const go0=go;go=i=>{go0(i);const v=$('fmedia').querySelector('video');pb.hidden=!v;if(v&&stop){v.autoplay=false;v.pause()}else if(v&&ready&&vis)v.play().catch(()=>{})};lab();
 go(cur);
 // 히어로가 화면 밖이면 영상 정지 (스크롤 아래에서 불필요한 디코딩 방지)
 new IntersectionObserver(([e])=>{vis=e.isIntersecting;const v=$('fmedia').querySelector('video');if(!v||stop||!ready)return;vis?v.play().catch(()=>{}):v.pause()}).observe(st);
})();

const ICO={unity:['Unity',`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12.9288 4.2939 3.7997 2.1929c.1366.077.1415.2905 0 .3675l-4.515 2.6076a.4192.4192 0 0 1-.4246 0L7.274 6.8543c-.139-.0745-.1415-.293 0-.3675l3.7972-2.193V0L1.3758 5.5977V16.793l3.7177-2.1456v-4.3858c-.0025-.1565.1813-.2682.318-.1838l4.5148 2.6076a.4252.4252 0 0 1 .2136.3676v5.2127c.0025.1565-.1813.2682-.3179.1838l-3.7996-2.1929-3.7178 2.1457L12 24l9.6954-5.5977-3.7178-2.1457-3.7996 2.1929c-.1341.082-.3229-.0248-.3179-.1838V13.053c0-.1565.087-.2956.2136-.3676l4.5149-2.6076c.134-.082.3228.0224.3179.1838v4.3858l3.7177 2.1456V5.5977L12.9288 0Z"/></svg>`],unreal:['Unreal',`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M9 7.5v6.2a3 3 0 0 0 6 0V7.5"/><path d="M15 16.5l1.8 1.2"/></svg>`],ios:['iOS',`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 18.5h3" stroke-linecap="round"/></svg>`],pc:['PC',`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M9 20h6M12 16v4"/></svg>`],android:['Android(모바일)',`<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 17.5a8 8 0 0 1 16 0z"/><path d="M7.2 9.6 5.6 7.2M16.8 9.6l1.6-2.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="9" cy="14.2" r="1" fill="#18181d"/><circle cx="15" cy="14.2" r="1" fill="#18181d"/></svg>`]};
const badge=x=>`<span class="tbadge">${[x.eng,x.pc&&'pc',x.mob&&'android',x.ios&&'ios'].filter(Boolean).map(k=>`<i role="img" title="${ICO[k][0]}" aria-label="${ICO[k][0]}">${ICO[k][1]}</i>`).join('')}</span>`;
(()=>{const card=(x,i)=>`<${x.cs?'button':'div'} class="thumb${i?'':' big'}${x.sub?' subp':''}" ${x.cs?`data-cs="${x.cs}" type="button" aria-label="${x.t} 상세 열기"`:''}>
 ${x.img?`<div class="img" data-bg="${`${x.bgc||'#000'} ${x.pos||'center'}/${x.fit||'cover'} no-repeat url(${x.img})`}"></div>`:''}

 <div class="ttxt"><span class="trow"><span class="mono">${x.p}</span>${badge(x)}</span><h3>${x.t}</h3>${i?'':`<p>${x.d}</p>`}<span class="trole">${x.role}</span><em class="tkey">${x.key}</em>${x.cs?'<span class="tmore">자세히 →</span>':''}</div></${x.cs?'button':'div'}>`,M=P.filter(x=>!x.sub).sort((a,b)=>(b.cs==='mmm')-(a.cs==='mmm')),S=P.filter(x=>x.sub),g=document.getElementById('latestGrid');
g.innerHTML=M.map(card).join('')+(S.length?`<button type="button" class="thumb pfold" aria-expanded="false"><b class="pplus" aria-hidden="true">+</b><span class="ttxt"><h3>세부 프로젝트 ${S.length}개</h3><span class="mono">${S.map(x=>x.t).join(', ')}</span></span></button><div class="subs">${S.map((x,k)=>card(x,k+1)).join('')}</div>`:'');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.style.background=e.target.dataset.bg;io.unobserve(e.target)}}),{rootMargin:'400px'});g.querySelectorAll('[data-bg]').forEach(x=>io.observe(x));
g.querySelector('.pfold')?.addEventListener('click',e=>{const b=e.currentTarget,o=g.classList.toggle('showsub');b.setAttribute('aria-expanded',o);b.querySelector('.pplus').textContent=o?'−':'+';if(o)g.querySelector('.subp')?.scrollIntoView({behavior:'smooth',block:'nearest'})});})();

// itch.io 플레이 링크
P.forEach(x=>{if(!x.itch)return;const p=document.getElementById('panel-'+x.cs);const c=p&&p.querySelector('.cs-top [data-close]');if(c&&!p.querySelector('.itch-link'))c.insertAdjacentHTML('beforebegin',`<a class="pill itch-link" href="${x.itch}" target="_blank" rel="noopener">itch.io에서 플레이 ↗</a>`)});

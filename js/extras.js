// 편집 모드: 페이지 글자를 바로 고치고 edits.json(원문 → 수정본)에 저장. 소유자에게만 버튼이 보임
(()=>{
 // Claude 아티팩트 호스팅에서만 동작 (GitHub Pages에서는 저장 수단이 없어 전체 DOM 감시를 끔)
 if(!window.claude?.use)return;
 let E={},on=false,q=0;
 const IN=new Set(['STRONG','EM','B','I','BR','SPAN','CODE','MARK','U','S']);
 const SKIP='script,style,svg,video,iframe,textarea,input,select,#guide button,#editbar,#editbar *';
 const cand=el=>!!el&&el.nodeType===1&&el!==document.body&&!el.matches(SKIP)&&!!el.textContent.trim()&&[...el.children].every(c=>IN.has(c.tagName));
 const leaves=()=>[...document.body.querySelectorAll('*')].filter(el=>cand(el)&&!cand(el.parentElement));
 function apply(){for(const el of leaves()){
   if(el===document.activeElement)continue;
   const h=el.innerHTML,o=el.dataset.o;
   if(o===undefined||E[o]!==h){el.dataset.o=h;if(Object.hasOwn(E,h))el.innerHTML=E[h]}
   if(on)el.contentEditable='plaintext-only'}}
 new MutationObserver(()=>{if(!q){q=1;requestAnimationFrame(()=>{q=0;apply()})}}).observe(document.body,{childList:true,subtree:true,characterData:true});
 fetch('edits.json').then(r=>r.ok?r.json():{}).catch(()=>({})).then(j=>{E=j&&typeof j==='object'?j:{};apply()});

 const $=id=>document.getElementById(id),msg=t=>$('eMsg').textContent=t;
 document.addEventListener('input',e=>{const el=on&&e.target.closest?.('[data-o]');if(!el)return;
  const o=el.dataset.o,h=el.innerHTML;if(h===o)delete E[o];else E[o]=h;$('eSave').hidden=false;msg('저장 안 됨')});
 document.addEventListener('click',e=>{if(on&&e.target.closest?.('[contenteditable]')){e.preventDefault();e.stopPropagation()}},true);
 const PH='59a46b111fe459b58a170f4f0acdbd945c9fb1db5d71d6f1c38f3765c32a6225';let ok=false;try{ok=sessionStorage.getItem('khdEdit')===PH}catch{}
 const sha=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].map(b=>b.toString(16).padStart(2,'0')).join('');
 $('ePw').onkeydown=async e=>{if(e.key!=='Enter')return;if(await sha(e.target.value)!==PH){msg('비밀번호가 달라요');e.target.select();return}
  ok=true;try{sessionStorage.setItem('khdEdit',PH)}catch{}e.target.value='';e.target.hidden=true;msg('');$('eToggle').click()};
 $('eToggle').onclick=()=>{if(!ok){const p=$('ePw');p.hidden=!p.hidden;if(!p.hidden)p.focus();return}on=!on;document.body.classList.toggle('editing',on);$('eToggle').textContent=on?'편집 끝내기':'편집';
  if(on)apply();else document.querySelectorAll('[contenteditable]').forEach(x=>x.removeAttribute('contenteditable'))};
 $('eSave').onclick=async()=>{const a=await window.claude?.use?.('artifact');if(!a)return msg('여기서는 저장할 수 없어요');
  msg('저장 중…');try{await a.publish({'edits.json':JSON.stringify(E)});$('eSave').hidden=true;msg('저장됨')}
  catch(err){msg(err.code==='conflict'?'다른 곳에서 먼저 저장돼 새로고침돼요':'저장 실패 ('+err.code+')')}};
 (async()=>{const u=await window.claude?.use?.('user');if(await u?.canEdit())$('editbar').hidden=false})();
})();

(()=>{const hd=document.querySelector('header'),secs=[...document.querySelectorAll('[data-guide]')];let busy=0;
 const tops=()=>secs.map((s,i)=>i?Math.round(s.getBoundingClientRect().top+scrollY-hd.offsetHeight):0);
 const go=y=>{busy=1;scrollTo({top:y,behavior:'smooth'});setTimeout(()=>busy=0,700)};
 addEventListener('wheel',e=>{if(document.body.style.overflow==='hidden'||e.ctrlKey||e.target.closest('.cs-panel,[role=dialog],.finline'))return;
  if(busy){e.preventDefault();return}
  const T=tops(),y=scrollY,c=T.findLastIndex(t=>t<=y+4),vh=innerHeight-hd.offsetHeight;
  if(e.deltaY>0){const n=T[c+1];if(n!=null&&n-y<=vh){e.preventDefault();go(n)}}
  else if(e.deltaY<0&&y>4){const t=T[c];if(y-t<4){if(c>0){e.preventDefault();go(T[c-1])}}else if(y-t<=vh){e.preventDefault();go(t)}}
 },{passive:false});
 // ponytail: 휠만 단계 스냅, 화면보다 긴 섹션은 내부 자유 스크롤 후 다음 단계로
})();

document.querySelectorAll("[data-asset]").forEach(e=>{e.src=ASSET[e.dataset.asset]});

// 스크롤 등장: 섹션 머리, 카드, 이력서 줄, 문서철을 화면에 들어올 때 순차 표시
(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window))return;
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('shown');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
 const tag=()=>document.querySelectorAll('.sec .head,#latestGrid>.thumb,.cvrow,#tools .tools2,.folders>.folder,.folders>.dcard,.contact2,#games .head~*').forEach((el,i,all)=>{if(el.classList.contains('rv'))return;el.classList.add('rv');const sib=[...el.parentElement.children].indexOf(el);el.style.setProperty('--d',Math.min(sib,6));io.observe(el)});
 tag();setTimeout(tag,800);
})();

// 이력서 탭
(function(){const tabs=[...document.querySelectorAll('.rtabs [role=tab]')];if(!tabs.length)return;
function sel(t,focus){tabs.forEach(b=>{const on=b===t;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;document.getElementById(b.getAttribute('aria-controls')).hidden=!on});if(focus)t.focus()}
tabs.forEach((t,i)=>{t.addEventListener('click',()=>sel(t));t.addEventListener('keydown',e=>{let j=null;if(e.key==='ArrowRight')j=(i+1)%tabs.length;else if(e.key==='ArrowLeft')j=(i-1+tabs.length)%tabs.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=tabs.length-1;if(j!==null){e.preventDefault();sel(tabs[j],true)}})});})();

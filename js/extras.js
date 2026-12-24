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

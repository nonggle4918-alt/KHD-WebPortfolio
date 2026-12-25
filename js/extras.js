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
// 사이트 글꼴 파일에 없는 글자용: 해당 글자가 있을 때만 CDN에서 조각을 받는다
addEventListener('load',()=>{const l=document.createElement('link');l.rel='stylesheet';l.href='https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css';document.head.append(l)});

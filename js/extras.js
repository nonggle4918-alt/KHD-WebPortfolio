document.querySelectorAll("[data-asset]").forEach(e=>{e.src=ASSET[e.dataset.asset]});

// 지금 보고 있는 섹션을 상단 메뉴에 표시
(()=>{const L=[...document.querySelectorAll('#secnav a')],S=L.map(a=>document.querySelector(a.getAttribute('href')));
 const set=()=>{const y=innerHeight*.35;let k=-1;S.forEach((s,i)=>{if(s.getBoundingClientRect().top<=y)k=i});if(k>=0&&innerHeight+scrollY>=document.documentElement.scrollHeight-40)k=S.length-1;
  L.forEach((a,i)=>i===k?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))};
 let w=0;addEventListener('scroll',()=>{if(!w)w=requestAnimationFrame(()=>{w=0;set()})},{passive:true});set()})();

// 이력서 탭
(function(){const tabs=[...document.querySelectorAll('.rtabs [role=tab]')];if(!tabs.length)return;
function sel(t,focus){tabs.forEach(b=>{const on=b===t;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1;document.getElementById(b.getAttribute('aria-controls')).hidden=!on});if(focus)t.focus()}
tabs.forEach((t,i)=>{t.addEventListener('click',()=>sel(t));t.addEventListener('keydown',e=>{let j=null;if(e.key==='ArrowRight')j=(i+1)%tabs.length;else if(e.key==='ArrowLeft')j=(i-1+tabs.length)%tabs.length;else if(e.key==='Home')j=0;else if(e.key==='End')j=tabs.length-1;if(j!==null){e.preventDefault();sel(tabs[j],true)}})});})();
// 사이트 글꼴 파일에 없는 글자용: 해당 글자가 있을 때만 CDN에서 조각을 받는다
addEventListener('load',()=>{const l=document.createElement('link');l.rel='stylesheet';l.href='https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css';document.head.append(l)});

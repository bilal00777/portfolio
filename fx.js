// shared: particles, icons, scroll progress and reveal
const $=s=>document.querySelector(s);
const ICO={search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',bars:'<path d="M5 20V10M12 20V4M19 20v-7"/>',bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/>',trend:'<path d="M3 17l6-6 4 4 8-8M15 7h6v6"/>'};
const ico=n=>`<span class="ib"><svg viewBox="0 0 24 24">${ICO[n]}</svg></span>`;
(()=>{const c=document.createElement("canvas");c.id="fx";document.body.prepend(c);const x=c.getContext("2d");let w,h;
 const rs=()=>{w=c.width=innerWidth;h=c.height=innerHeight};rs();addEventListener("resize",rs);
 const P=Array.from({length:55},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.8+.4,v:Math.random()*.25+.05}));
 const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
 (function f(){x.clearRect(0,0,w,h);x.fillStyle="#ff7a14";P.forEach(p=>{if(!still){p.y-=p.v;if(p.y<0){p.y=h;p.x=Math.random()*w}}x.globalAlpha=.25+p.r/4;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()});requestAnimationFrame(f)})()})();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
const watch=()=>document.querySelectorAll(".rv:not(.in)").forEach(el=>io.observe(el));watch();
addEventListener("scroll",()=>{const h=document.documentElement;const b=$("#bar");if(b)b.style.transform=`scaleX(${scrollY/(h.scrollHeight-innerHeight||1)})`},{passive:true});

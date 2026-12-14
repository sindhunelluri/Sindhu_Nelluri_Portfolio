(() => {
"use strict";
document.documentElement.classList.add("js");
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine=matchMedia("(hover:hover) and (pointer:fine)").matches&&!calm;

/* ---------- CONTENT (edit here) ---------- */
const projects=[
 {t:"KaasuPay Wallet",d:"Digital wallet web application for managing money and making payments, built with a clean and responsive interface and deployed live on the web.",g:["React.js","Node.js","Express.js","MongoDB","Razorpay","Render"],l:[["Live demo","https://kaasupay-frontend.onrender.com/","globe"]],i:"KaasuPay Wallet.png"},
 {t:"Transformer Based Melanoma Detection",d:"AI-powered skin cancer detection system built using Vision Transformer to classify melanoma images from the HAM10000 dataset with deep learning.",g:["Python","PyTorch","Vision Transformer","OpenCV"],l:[["GitHub","https://github.com/sindhunelluri/Transformer-based-melanoma-detection","github"]],i:"Melanoma Detection.png"},
 {t:"CiviCare",s:"AI-Assisted Sustainability Platform",d:"AI-assisted community sustainability platform that allows citizens to report local issues such as waste, drainage, water, and infrastructure problems and receive structured issue analysis.",g:["React","JavaScript","Vite","AI-Assisted Analysis"],l:[["Live demo","https://civicare-nu.vercel.app/","globe"],["GitHub","https://github.com/sindhunelluri/CiviCare","github"]],i:"CiviCare.png"}];
const jobs=[
 {w:["2025 – 2026","Leadership"],t:"Placement Coordinator",o:"KKR & KSR Institute of Technology and Sciences, Guntur",p:["Coordinated campus placement activities and maintained communication between students, recruiters, and the placement cell.","Managed student placement data and recruitment updates using Google Forms and Microsoft Excel.","Assisted in organizing placement drives, interview schedules, and recruitment documentation."],g:["Google Forms","Microsoft Excel","Communication"]},
 {w:["Jan 2025 – Mar 2025","Virtual internship"],t:"Full Stack Development Intern",o:"Blackbucks Engineer, Remote",p:["Designed and developed responsive web applications using HTML5, CSS3, and JavaScript.","Implemented responsive user interfaces following web development and SDLC best practices.","Used Git and GitHub for version control, code management, and project collaboration.","Performed application testing and debugging to identify and resolve functional issues.","Applied software development concepts through practical assignments and hands-on projects."],g:["HTML5","CSS3","JavaScript","Git & GitHub"]},
 {w:["May 2024 – Jul 2024","Virtual internship"],t:"AI-ML-DS Intern",o:"Blackbucks Engineer, Remote",p:["Developed and evaluated 3+ machine learning models using Python, Pandas, and NumPy on real-world datasets.","Performed data cleaning, preprocessing, EDA, and data visualization on 10,000+ records.","Applied machine learning techniques to extract insights and improve model performance, achieving 85% accuracy during initial experimentation."],g:["Python","Pandas","NumPy"]}];
const skills=[
 ["Programming languages",[["python","brands","Python"],["java","brands","Java"],["database","solid","SQL"],["c","solid","C"]]],
 ["Web development",[["html5","brands","HTML5"],["css3-alt","brands","CSS3"],["js","brands","JavaScript"],["react","brands","React.js"]]],
 ["Backend & APIs",[["plug","solid","REST API"],["key","solid","JWT Authentication"],["leaf","solid","MongoDB"],["database","solid","MySQL"],["paper-plane","solid","Postman"],["indian-rupee-sign","solid","Razorpay"]]],
 ["AI & machine learning",[["fire","solid","PyTorch"],["brain","solid","Deep Learning"],["images","solid","Data Augmentation"]]],
 ["Tools & CS fundamentals",[["git-alt","brands","Git & GitHub"],["code","solid","VS Code"],["code-branch","solid","Data Structures & Algorithms"],["cubes","solid","Object-Oriented Programming"],["desktop","solid","Operating Systems"],["network-wired","solid","Computer Networks"],["diagram-project","solid","SDLC"],["microsoft","brands","MS Office Tools"],["file-excel","solid","Excel"],["linux","brands","Linux"],["bug","solid","Software Testing"]]]];
const certs=[
 ["code","Wipro TalentNext","Java Full Stack","Java Full Stack.jpg","Skills: Core Java, OOP, JDBC, Servlets, JSP, HTML, CSS, JavaScript, SQL, and Full Stack Development."],
 ["cloud","NPTEL","Cloud Computing","Cloud Computing.jpg","Skills: Cloud Architecture, Virtualization, Distributed Systems, Storage, Security, and Cloud Service Models."],
 ["python","Infosys Springboard","Python Foundation","Python.jpg","Skills: Python Basics, OOP, Functions, File Handling, Exception Handling, Modules, and Data Structures."],
 ["laptop-code","Forage, Commonwealth Bank","Software Engineering Job Simulation","SE.jpg","Skills: APIs, Git, Software Testing, Debugging, Agile, SDLC, Code Review, and Problem Solving."],
 ["database","IBM Skills Network","SQL & Relational Databases 101","SQL.jpg","Skills: SQL, Joins, CRUD, DDL/DML, Subqueries, Views, Stored Procedures, and Query Optimization."]];
const courses=[
 ["laptop-code","Skill-oriented course","Android Studio","Android Studio.jpg","Kotlin Programming, Android Application Development, User Interface Design, Android Studio IDE, and Mobile App Development Fundamentals."],
 ["code","Skill-oriented course","Drone Technology","Drone Technology.jpg","Drone Technology Principles, Drone Components, Drone Component Assembly, Calibration, Component Testing, Drone Flying, Positioning, and Navigation through hands-on practical experience."],
 ["globe","Skill-oriented course and hackathon","Internet of Things (IoT)","IOT.jpg","IoT-Based Automation, Weather Monitoring, Sensor Integration, Rainfall Detection, and Automated Crop Protection. Developed Agro Shield, an IoT-based system designed to protect harvested chilli (mirchi) and cotton crops stored in the kallam from unexpected rainfall."],
 ["globe","Skill-oriented course","Ethereum Blockchain","Ethereum.jpg","Blockchain Fundamentals, Ethereum Basics, Decentralization, Smart Contract Concepts, Blockchain Transactions, and Decentralized Applications (DApps)."]];

/* ---------- render ---------- */
const tags=a=>`<ul class="tg">${a.map(x=>`<li>${x}</li>`).join("")}</ul>`;
$("#stack").innerHTML=projects.map((p,n)=>`<article class="pc" style="--i:${n}" data-cursor="Open"><div class="im"><img src="assets/${p.i}" alt="${p.t} screenshot" loading="lazy" width="800" height="500"></div><div><h3>${p.t}</h3>${p.s?`<p class="sub">${p.s}</p>`:""}<p class="de">${p.d}</p>${tags(p.g)}<div class="lk">${p.l.map(l=>`<a href="${l[1]}" target="_blank" rel="noopener"><i class="fa-${l[2]=="github"?"brands":"solid"} fa-${l[2]}"></i>${l[0]}</a>`).join("")}</div></div></article>`).join("");
$("#tl").insertAdjacentHTML("beforeend",jobs.map(j=>`<article class="job" data-r><div class="jc"><div class="when"><span>${j.w[0]}</span><span>${j.w[1]}</span></div><h3>${j.t}</h3><p class="org">${j.o}</p><ul class="pts">${j.p.map(x=>`<li>${x}</li>`).join("")}</ul>${tags(j.g)}</div></article>`).join(""));
const skp=$("#skillGrid");
skp.innerHTML=skills.flatMap(s=>s[1]).map((k,i)=>`<span class="skc" role="listitem" style="--i:${i}"><i class="fa-${k[1]} fa-${k[0]}"></i>${k[2]}</span>`).join("");
skp.addEventListener("pointermove",e=>{const r=skp.getBoundingClientRect();skp.style.setProperty("--mx",e.clientX-r.left+"px");skp.style.setProperty("--my",e.clientY-r.top+"px")});
const sk=t=>t.replace(/^Skills:\s*/,"").split(". Developed")[0].replace(/ through hands-on practical experience/,"").replace(/\.$/,"").replace(/, and /,", ").split(", ");
const chips=(a,n=99)=>`<ul class="tg">${a.slice(0,n).map(x=>`<li>${x}</li>`).join("")}${a.length>n?`<li class="mr">+${a.length-n} more</li>`:""}</ul>`;
const fa=(n)=>`fa-${n=="python"?"brands":"solid"} fa-${n}`;
$("#certs").innerHTML=certs.map(c=>`<article class="cc" role="listitem" data-cursor="View"><div class="sp"><i class="${fa(c[0])} ph"></i><img src="${encodeURI("assets/"+c[3])}" alt="${c[2]} certificate" loading="lazy" draggable="false" onerror="this.remove()"></div><div class="sb"><p class="is"><span class="seal"><i class="fa-solid fa-award"></i></span>${c[1]}</p><h3><a href="${encodeURI("assets/"+c[3])}" target="_blank" rel="noopener">${c[2]}</a></h3>${chips(sk(c[4]),3)}<span class="go">View certificate <i class="fa-solid fa-arrow-right"></i></span></div></article>`).join("");
const feat=courses.find(c=>/hackathon/i.test(c[1])),rest=courses.filter(c=>c!==feat),story="Developed"+feat[4].split(". Developed")[1];
const flow=[["cloud-showers-heavy","Rainfall detection"],["shield-halved","Automated crop protection"],["wheat-awn","Harvested crops stay protected"]];
$("#courses").innerHTML=`<article class="feat" data-r data-cursor="View"><div class="fx"><span class="hb"><i class="fa-solid fa-trophy"></i> Hackathon project</span><h3><a href="assets/${feat[3]}" target="_blank" rel="noopener">Agro Shield</a></h3><p class="story">${story}</p><p class="from">${feat[2]}, skill-oriented course</p>${chips(sk(feat[4]))}<span class="go">View certificate <i class="fa-solid fa-arrow-right"></i></span></div><ol class="flow" aria-label="How Agro Shield works">${flow.map(f=>`<li><span class="fi"><i class="fa-solid fa-${f[0]}"></i></span><span>${f[1]}</span></li>`).join("")}</ol></article><div class="mn">${rest.map((c,n)=>`<article class="cr" data-r style="--dl:${n}" data-cursor="View"><div class="top"><span class="ic"><i class="${fa(c[0])}"></i></span><i class="fa-solid fa-arrow-up-right-from-square ar"></i></div><p class="ty">${c[1]}</p><h3><a href="assets/${c[3]}" target="_blank" rel="noopener">${c[2]}</a></h3>${chips(sk(c[4]),4)}</article>`).join("")}</div>`;
const mq=["Python","Java","SQL","React.js","JavaScript","Node.js","Git & GitHub","Machine Learning","Full Stack"].map(x=>`<span>${x}</span>`).join("");
$("#marq").innerHTML=mq+mq;

/* split headings into words */
$$(".split").forEach(h=>{let k=0;h.innerHTML=h.textContent.split(" ").map(w=>`<span class="w"><i style="--k:${k++}">${w}</i></span> `).join("");h.dataset.split=1});
/* about: words light up on scroll */
const big=$("#big");big.innerHTML=big.textContent.trim().split(/\n\s*\n/).map(p=>`<span class="par">${p.trim().split(/\s+/).map(w=>`<span class="wd">${w}</span>`).join(" ")}</span>`).join("");
const wds=$$(".wd");

/* ---------- preloader ---------- */
const pre=$("#pre");let preDone=false,seen=false;
try{seen=sessionStorage.getItem("pre")==="1"}catch{}
const go=()=>{if(preDone)return;preDone=true;try{sessionStorage.setItem("pre","1")}catch{}document.body.classList.add("ready");$$(".hero [data-r]").forEach(e=>e.classList.add("in"))};
if(calm){document.body.classList.add("ready");$$("[data-r],.split").forEach(e=>e.classList.add("in"))}
else if(seen){pre.style.display="none";go()} /* already seen this visit: straight to the page */
else{setTimeout(go,1700);pre.addEventListener("click",go)} /* name reveal, click to skip */

/* ---------- reveal on scroll ---------- */
/* effects replay every time a section comes into view, scrolling down or up */
const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle("in",e.isIntersecting)),{threshold:0,rootMargin:"0px 0px 14% 0px"});
if(!calm)$$("[data-r]:not(.hero [data-r]),.split,.pc").forEach(e=>io.observe(e));

/* ---------- typing ---------- */
const ty=$("#typing"),words=["Software Engineer","Python Developer","Frontend Developer"];let wi=0,ci=0,del=false;
(function tick(){const w=words[wi];ty.textContent=w.slice(0,ci);if(calm){ty.textContent=words[0];return}
 if(!del){if(ci===w.length){del=true;return setTimeout(tick,1600)}ci++}else if(ci===0){del=false;wi=(wi+1)%words.length}else ci--;
 setTimeout(tick,del?45:90)})();

/* ---------- counters: count up again every time the numbers come into view ---------- */
const dec=el=>+el.dataset.d||0;
const cio=new IntersectionObserver(es=>es.forEach(e=>{const el=e.target,id=el._run=(el._run||0)+1;el.classList.remove("pop");
 const n=parseFloat(el.dataset.n),f=parseFloat(el.dataset.f)||0,d=dec(el),suf=el.dataset.s||"";
 if(!e.isIntersecting){el.textContent=f.toFixed(d)+suf;return}
 const t0=performance.now(),D=1500;
 (function s(t){if(id!==el._run)return;const k=Math.min(1,(t-t0)/D),v=f+(n-f)*(1-Math.pow(1-k,4));el.textContent=(k<1?v:n).toFixed(d)+suf;if(k<1)requestAnimationFrame(s);else el.classList.add("pop")})(t0)}),{threshold:.3,rootMargin:"0px 0px 8% 0px"});
$$("[data-n]").forEach(e=>{e.textContent=(calm?parseFloat(e.dataset.n):parseFloat(e.dataset.f)||0).toFixed(dec(e))+(e.dataset.s||"");if(!calm)cio.observe(e)});

/* ---------- scroll-linked: progress, nav, about words, timeline ---------- */
const HIDE_NAV=false; /* true = hide the navbar while scrolling down */
const topBtn=document.createElement("button");topBtn.className="btt";topBtn.type="button";topBtn.setAttribute("aria-label","Back to top");topBtn.innerHTML='<i class="fa-solid fa-arrow-up"></i>';document.body.appendChild(topBtn);topBtn.onclick=()=>scrollTo({top:0,behavior:calm?"auto":"smooth"});
const pcs=$$(".pc"),stackEl=$("#stack");
const depth=()=>{if(calm)return;const gap=parseFloat(getComputedStyle(stackEl).rowGap)||0;
 pcs.forEach((c,i)=>{const n=pcs[i+1];if(!n){c.style.setProperty("--p",0);return}
  const a=c.getBoundingClientRect(),b=n.getBoundingClientRect(),full=a.height+gap,step=(parseFloat(getComputedStyle(n).top)-parseFloat(getComputedStyle(c).top))||18;
  c.style.setProperty("--p",Math.min(1,Math.max(0,(full-(b.top-a.top))/(full-step))).toFixed(3))})};
const bar=$(".bar"),nav=$(".nav"),fill=$(".fill"),jobsEl=$$(".job"),tl=$("#tl");let lastY=0,tick2=false;
const onScroll=()=>{tick2=false;const y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
 bar.style.transform=`scaleX(${h?y/h:0})`;topBtn.style.setProperty("--pg",h?Math.round(y/h*100):0);topBtn.classList.toggle("show",y>700);depth();nav.classList.toggle("up",HIDE_NAV&&y>lastY&&y>400&&!nav.classList.contains("open"));lastY=y;
 const vh=innerHeight;
 if(!calm){const r=big.getBoundingClientRect(),p=Math.min(1,Math.max(0,(vh*.85-r.top)/(r.height+vh*.35)));const n=Math.floor(p*wds.length);wds.forEach((w,i)=>w.classList.toggle("on",i<n))}else wds.forEach(w=>w.classList.add("on"));
 const t=tl.getBoundingClientRect();fill.style.height=Math.min(t.height,Math.max(0,vh*.78-t.top))+"px";
 jobsEl.forEach(j=>j.classList.toggle("on",j.getBoundingClientRect().top<vh*.8))};
addEventListener("scroll",()=>{if(!tick2){tick2=true;requestAnimationFrame(onScroll)}},{passive:true});addEventListener("resize",onScroll);onScroll();

/* active nav link */
const links=$$(".nav li a");
const navIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle("on",a.hash==="#"+e.target.id))}),{rootMargin:"-40% 0px -55% 0px"});
$$("main section[id]").forEach(s=>navIO.observe(s));

/* mobile menu */
const bg=$(".burger"),setMenu=o=>{nav.classList.toggle("open",o);bg.setAttribute("aria-expanded",o);document.body.classList.toggle("noscroll",o)};
bg.onclick=()=>setMenu(!nav.classList.contains("open"));links.forEach(a=>a.addEventListener("click",()=>setMenu(false)));
addEventListener("keydown",e=>{if(e.key==="Escape"){setMenu(false);r.open=false}});

/* resume dropdown */
const r=$(".resume");document.addEventListener("click",e=>{if(!r.contains(e.target))r.open=false});

/* ---------- certificates: pinned while scrolling, cards appear one by one, all visible at the end ---------- */
const cwrap=$("#cscroll"),cgrid=$("#certs"),cards=$$(".cc",cgrid),CN=cards.length;
cwrap.style.setProperty("--n",CN);
let shown=-1,pinned=false;
const showCards=n=>{if(n===shown)return;shown=n;
 cards.forEach((c,i)=>{c.classList.toggle("show",i<n);c.inert=i>=n});
};
/* desktop-size screens: pin the section; the grid is scaled down a little if the screen is short */
const fitCards=()=>{cgrid.style.scale="";cgrid.style.width="";cgrid.style.marginBottom="";
 if(!pinned)return 1;
 const avail=innerHeight-92-30,h=cgrid.offsetHeight,k=Math.min(1,avail/h);
 if(k<.999){cgrid.style.width=100/k+"%";cgrid.style.scale=k;cgrid.style.marginBottom=cgrid.offsetHeight*(k-1)+"px"}
 return k};
const updateCards=()=>{
 if(calm){showCards(CN);return}
 if(!pinned)return;
 const r=cwrap.getBoundingClientRect(),span=Math.max(1,r.height-innerHeight),p=Math.min(1,Math.max(0,-r.top/span));
 showCards(r.top<=innerHeight*.4?Math.min(CN,1+Math.floor(p*(CN+.8))):0)};
/* phones, tablets and short screens: no pinning, each card appears as it scrolls into view */
const certIO=new IntersectionObserver(es=>es.forEach(e=>{if(pinned||!e.isIntersecting)return;e.target.classList.add("show");e.target.inert=false;certIO.unobserve(e.target)}),{rootMargin:"0px 0px -10% 0px"});
const setCards=()=>{
 pinned=!calm&&innerWidth>1000&&innerHeight>=680;
 cwrap.classList.toggle("pinned",pinned);
 if(pinned&&fitCards()<.7){pinned=false;cwrap.classList.remove("pinned")}
 if(!pinned)fitCards();
 shown=-1;
 if(calm){showCards(CN);return}
 if(pinned)updateCards();
 else cards.forEach(c=>{certIO.unobserve(c);certIO.observe(c);if(!c.classList.contains("show"))c.inert=true})};
let cq=false,crt;
addEventListener("scroll",()=>{if(!cq){cq=true;requestAnimationFrame(()=>{cq=false;updateCards()})}},{passive:true});
addEventListener("resize",()=>{clearTimeout(crt);crt=setTimeout(setCards,150)});
addEventListener("load",setCards);setCards();

/* ---------- contact ---------- */
const MAIL="sindhunelluri3016@gmail.com",cpt=$("#cp");
/* open the mail composer: Gmail in a new tab on a computer, the phone's mail app on touch devices */
const desk=matchMedia("(hover:hover) and (pointer:fine)").matches;
const openMail=(su="",body="")=>{const q=`subject=${encodeURIComponent(su)}&body=${encodeURIComponent(body)}`;
 if(desk)window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${MAIL}&su=${encodeURIComponent(su)}&body=${encodeURIComponent(body)}`,"_blank","noopener");else location.href=`mailto:${MAIL}?${q}`};
$$('a[href^="mailto:"]').forEach(a=>a.addEventListener("click",e=>{if(desk){e.preventDefault();openMail()}}));
$("#copy").onclick=async()=>{try{await navigator.clipboard.writeText(MAIL);cpt.textContent="Copied to clipboard"}catch{openMail()}setTimeout(()=>cpt.textContent=MAIL,1800)};
const clk=$("#clock"),tm=()=>clk&&(clk.textContent=new Intl.DateTimeFormat("en-IN",{timeZone:"Asia/Kolkata",hour:"numeric",minute:"2-digit",hour12:true}).format(new Date()));tm();setInterval(tm,30000);
$("#cform").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);
 openMail("Portfolio enquiry from "+f.get("n"),f.get("m")+"\n\n"+f.get("n")+"\n"+f.get("e"))});

/* ---------- hero: interactive particle network ---------- */
const hero=$(".hero");
if(!calm){
 const cv=document.createElement("canvas"),ctx=cv.getContext("2d");cv.className="net";cv.setAttribute("aria-hidden","true");hero.prepend(cv);
 let W=0,H=0,pts=[],mx=-999,my=-999,run=false;const L=130,M=170;
 const size=()=>{const dpr=Math.min(2,devicePixelRatio||1);W=hero.clientWidth;H=hero.clientHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
  const n=Math.round(Math.min(innerWidth<700?30:64,Math.max(22,W*H/17000)));
  while(pts.length<n)pts.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*1.5+.6});pts.length=n};
 const draw=()=>{if(!run)return;ctx.clearRect(0,0,W,H);
  for(const p of pts){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1}
  for(let i=0;i<pts.length;i++){const a=pts[i];ctx.fillStyle="rgba(255,107,0,.7)";ctx.beginPath();ctx.arc(a.x,a.y,a.r,0,6.283);ctx.fill();
   for(let k=i+1;k<pts.length;k++){const b=pts[k],dx=a.x-b.x,dy=a.y-b.y,d=dx*dx+dy*dy;
    if(d<L*L){ctx.strokeStyle=`rgba(255,107,0,${(.22*(1-Math.sqrt(d)/L)).toFixed(3)})`;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}}
   const dx=a.x-mx,dy=a.y-my,d=dx*dx+dy*dy;
   if(d<M*M){ctx.strokeStyle=`rgba(255,255,255,${(.32*(1-Math.sqrt(d)/M)).toFixed(3)})`;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(mx,my);ctx.stroke()}}
  requestAnimationFrame(draw)};
 const go2=on=>{if(on&&!run){run=true;requestAnimationFrame(draw)}else if(!on)run=false};
 let vis=true;new IntersectionObserver(([e])=>{vis=e.isIntersecting;go2(vis&&!document.hidden)}).observe(hero);
 document.addEventListener("visibilitychange",()=>go2(vis&&!document.hidden));
 hero.addEventListener("pointermove",e=>{const r=hero.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
 hero.addEventListener("pointerleave",()=>{mx=my=-999});
 let rt;addEventListener("resize",()=>{clearTimeout(rt);rt=setTimeout(size,150)});size();
 /* scroll hint */
 const hint=document.createElement("a");hint.className="hint";hint.href="#about";hint.setAttribute("aria-label","Scroll to About");hero.appendChild(hint);
 addEventListener("scroll",()=>hint.classList.toggle("gone",scrollY>80),{passive:true});
}

/* ---------- touch effects (phones and tablets) ---------- */
if(!fine&&!calm){
 /* cards "hover" while they sit in the middle of the screen */
 const hot=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle("hot",e.isIntersecting)),{rootMargin:"-38% 0px -38% 0px"});
 $$(".pc,.jc,.cr,.cc,.feat,.lt,.photo").forEach(e=>hot.observe(e));
 /* hero: drifting glow that follows a finger, photo parallax on scroll, outlined name fills in */
 const g=$(".glow"),ph=$(".photo");g.classList.add("auto");
 const moveGlow=e=>{const t=e.touches[0];g.style.left=t.clientX+"px";g.style.top=t.clientY+scrollY+"px"};
 addEventListener("touchstart",moveGlow,{passive:true});addEventListener("touchmove",moveGlow,{passive:true});
 let sp=false;addEventListener("scroll",()=>{if(sp)return;sp=true;requestAnimationFrame(()=>{sp=false;if(scrollY<900)ph.style.translate=`0 ${scrollY*.07}px`})},{passive:true});
 setTimeout(()=>$(".ln.o").classList.add("hot"),2600);
 /* tap ripple, the touch version of the custom cursor */
 document.addEventListener("pointerdown",e=>{if(e.pointerType==="mouse")return;const s=document.createElement("span");s.className="rp";s.style.left=e.clientX+"px";s.style.top=e.clientY+"px";document.body.appendChild(s);setTimeout(()=>s.remove(),700)},{passive:true});
}

/* ---------- pointer effects (desktop only) ---------- */
if(fine){
 const cur=$(".cur"),dot=$("span",cur);let mx=innerWidth/2,my=innerHeight/2,cx=mx,cy=my;
 addEventListener("mousemove",e=>{mx=e.clientX;my=e.clientY;
  const g=$(".glow");g.style.left=mx+"px";g.style.top=my-scrollY+"px"});
 (function f(){cx+=(mx-cx)*.2;cy+=(my-cy)*.2;cur.style.transform=`translate3d(${cx}px,${cy}px,0)`;requestAnimationFrame(f)})();
 document.addEventListener("mouseover",e=>{const t=e.target.closest("[data-cursor]"),a=e.target.closest("a,button,summary");
  cur.classList.toggle("lb",!!t);cur.classList.toggle("hv",!t&&!!a);dot.textContent=t?t.dataset.cursor:""});
 /* card spotlight */
 $$(".pc,.jc,.cr,.feat").forEach(e=>e.classList.add("spot"));
 document.addEventListener("pointermove",e=>{const t=e.target.closest&&e.target.closest(".spot");if(!t)return;const r=t.getBoundingClientRect();t.style.setProperty("--mx",e.clientX-r.left+"px");t.style.setProperty("--my",e.clientY-r.top+"px")},{passive:true});
 /* magnetic buttons */
 $$(".mag").forEach(b=>{b.addEventListener("mousemove",e=>{const q=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-q.left-q.width/2)*.25}px,${(e.clientY-q.top-q.height/2)*.35}px)`});b.addEventListener("mouseleave",()=>b.style.transform="")});
 /* hero photo parallax */
 const ph=$(".photo");addEventListener("mousemove",e=>{ph.style.translate=`${(e.clientX/innerWidth-.5)*-24}px ${(e.clientY/innerHeight-.5)*-24}px`});
}
})();
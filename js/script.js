/* ===== EASY EDIT AREA ===== */
// Behind the Scenes: replace null with a photo path, e.g. "photos/annual-day-1.jpg". Add or remove rows freely.
const BEHIND_THE_SCENES=[
  "images/behind-the-scenes-01.jpg",
  "images/behind-the-scenes-02.jpg",
  "images/behind-the-scenes-03.jpg",
  "images/behind-the-scenes-04.jpg",
  "images/behind-the-scenes-05.jpg",
  "images/behind-the-scenes-06.jpg",
  "images/behind-the-scenes-07.jpg",
  "images/behind-the-scenes-08.jpg",
  "images/behind-the-scenes-09.jpg",
  "images/behind-the-scenes-10.jpg",
  "images/behind-the-scenes-11.jpg",
  "images/behind-the-scenes-12.jpg",
  "images/behind-the-scenes-13.jpg",
  "images/behind-the-scenes-14.jpg",
  "images/behind-the-scenes-15.jpg",
  "images/behind-the-scenes-16.jpg",
  "images/behind-the-scenes-17.jpg",
  "images/behind-the-scenes-18.jpg"
];
// Dignitary photos: replace null with a path, e.g. "photos/chief-guest.jpg"
const DIGNITARY_PHOTOS={chief:null,honour:null};
/* ========================== */
const PROG=[["A Melody of Memories", "School Choir"], ["The Voice Behind the Vision", "Welcome Address by the Principal"], ["A Grand Salutation", "Welcome of the Distinguished Dignitaries"], ["The Light of a New Beginning", "Ceremonial Lighting of the Lamp"], ["A Divine Prelude", "Inaugural Dance"], ["The Chronicles of The Maurya School", "Presentation of the Annual Report"], ["A Birthday with a Twist", "Pre-Primary Presentation"], ["A Salute to Success", "Prize Distribution Ceremony"], ["Pages of Pride", "Unveiling of the School Magazine"], ["A Message for Tomorrow", "Address by the Chief Guest"], ["The Significance of Every Day", "Primary School Presentation"], ["A Celebration of Togetherness", "Grand Finale"], ["A Moment of Gratitude", "Vote of Thanks"], ["And the Journey Continues.....", ""]];
const $=id=>document.getElementById(id);
$("prog").innerHTML=PROG.map((p,i)=>`<li><span class="n">${i+1}</span><div><h3>${p[0]}</h3>${p[1]?`<p>${p[1]}</p>`:""}</div></li>`).join("");
$("bts").innerHTML=BEHIND_THE_SCENES.map((s,i)=>s?`<img src="${s}" alt="Behind the scenes ${i+1}" loading="lazy">`:`<div class="ph">Photo ${i+1}<br>to be added</div>`).join("");
document.querySelectorAll("[data-photo]").forEach(e=>{const p=DIGNITARY_PHOTOS[e.dataset.photo];if(p){e.style.backgroundImage=`url(${p})`;e.textContent=""}});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("v");io.unobserve(e.target)}}),{threshold:.2});
document.querySelectorAll(".prog li").forEach(l=>io.observe(l));
/* countdown */
const T=new Date("2026-12-11T17:30:00+05:30").getTime(),pad=n=>String(n).padStart(2,"0");
function tick(){let r=T-Date.now();if(r<=0){r=0;$("live").hidden=false;clearInterval(iv)}
const s=Math.floor(r/1e3);$("d").textContent=pad(Math.floor(s/86400));$("h").textContent=pad(Math.floor(s%86400/3600));$("m").textContent=pad(Math.floor(s%3600/60));$("s").textContent=pad(s%60)}
const iv=setInterval(tick,1000);tick();
/* routing via hash */
const PAGES=["home","invitation","highlights","behind"];function openC(){const c=$("cur");if(c.classList.contains("open"))return;clearTimeout(window.t1);c.classList.add("open");window.t2=setTimeout(()=>$("hero").classList.add("shown"),1300);window.t3=setTimeout(()=>c.classList.add("gone"),3400)}
$("open").addEventListener("click",openC);
const RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
function route(){let h=location.hash.slice(1);if(!PAGES.includes(h))h="home";
PAGES.forEach(p=>$(p).classList.toggle("on",p===h));window.scrollTo(0,0);
document.title=({home:"HUES 2026 – Junior Annual Day | The Maurya School",invitation:"The Invitation | HUES 2026",highlights:"Tonight’s Highlights | HUES 2026",behind:"Behind the Scenes | HUES 2026"})[h];
const c=$("cur"),hero=$("hero");clearTimeout(window.t1);clearTimeout(window.t2);clearTimeout(window.t3);
if(h==="home"&&!RM){hero.classList.remove("shown");c.className="curtains";void c.offsetWidth;
window.t1=setTimeout(openC,7000)}
else{c.classList.add("gone");if(h==="home")hero.classList.add("shown")}
document.querySelectorAll(".prog li").forEach(l=>{if(h==="highlights")io.observe(l)})}
try{if(location.hash)history.replaceState(null,"",location.pathname+location.search)}catch(e){}
addEventListener("hashchange",route);route();
if(matchMedia("(prefers-reduced-motion:reduce)").matches){$("cur").classList.add("gone");$("hero").classList.add("shown")}

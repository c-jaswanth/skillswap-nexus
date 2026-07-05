/* ==========================
   CURSOR GLOW
========================== */

const glow =
document.querySelector(
".cursorGlow"
);

document.addEventListener(
"mousemove",
e=>{

glow.style.left =
e.clientX + "px";

glow.style.top =
e.clientY + "px";

});

/* ==========================
   SEARCH FILTER
========================== */

const searchInput =
document.getElementById(
"skillSearch"
);

const skillCards =
document.querySelectorAll(
".skillCard"
);

if(searchInput){

searchInput.addEventListener(
"keyup",
()=>{

let value =
searchInput.value
.toLowerCase();

skillCards.forEach(card=>{

let text =
card.innerText
.toLowerCase();

if(
text.includes(value)
){

card.style.display =
"block";

}else{

card.style.display =
"none";

}

});

});

}

/* ==========================
   REVEAL ANIMATION
========================== */

const revealElements =
document.querySelectorAll(
".categoryCard,.skillCard,.recommendCard,.roadmapStep,.mentorCard"
);

revealElements.forEach(el=>{

el.style.opacity="0";

el.style.transform=
"translateY(80px)";

el.style.transition=
"0.8s ease";

});

function revealOnScroll(){

revealElements.forEach(el=>{

let top =
el.getBoundingClientRect()
.top;

if(
top <
window.innerHeight - 100
){

el.style.opacity="1";

el.style.transform=
"translateY(0)";

}

});

}

window.addEventListener(
"scroll",
revealOnScroll
);

revealOnScroll();

/* ==========================
   BUTTON EFFECT
========================== */

document
.querySelectorAll(
".skillCard button"
)
.forEach(btn=>{

btn.addEventListener(
"click",
()=>{

btn.innerHTML =
"✅ Added";

btn.style.background =
"lime";

setTimeout(()=>{

btn.innerHTML =
"Start Learning";

btn.style.background =
"";

},2000);

});

});

/* ==========================
   FLOATING CARDS
========================== */

const cards =
document.querySelectorAll(
".skillCard,.mentorCard"
);

cards.forEach((card,index)=>{

card.style.animation =
`float 4s ease-in-out infinite`;

card.style.animationDelay =
(index * 0.3) + "s";

});

/* ==========================
   DYNAMIC TITLE GLOW
========================== */

setInterval(()=>{

document
.querySelectorAll(
".sectionTitle"
)
.forEach(title=>{

title.style.textShadow =
`0 0 ${
Math.random()*20+10
}px cyan`;

});

},1500);

/* ==========================
   SMOOTH SCROLL
========================== */

document
.querySelectorAll('a[href^="#"]')
.forEach(anchor=>{

anchor.addEventListener(
"click",
function(e){

e.preventDefault();

document
.querySelector(
this.getAttribute("href")
)
.scrollIntoView({

behavior:"smooth"

});

});

});

/* ==========================
   COUNTER EFFECT
========================== */

const counters = [

{
selector:".heroContent h1",
done:false
}

];

window.addEventListener(
"scroll",
()=>{

skillCards.forEach(card=>{

let top =
card.getBoundingClientRect()
.top;

if(
top <
window.innerHeight-50
){

card.style.borderColor =
"cyan";

}

});

});

/* ==========================
   PAGE LOADED
========================== */

window.addEventListener(
"load",
()=>{

document.body.style.opacity =
"1";

});
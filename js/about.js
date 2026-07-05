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

}
);

/* ==========================
   MATRIX EFFECT
========================== */

const canvas =
document.getElementById(
"matrix"
);

const ctx =
canvas.getContext("2d");

canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;

const letters =
"SKILLSWAPNEXUS0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const chars =
letters.split("");

const fontSize = 14;

const columns =
canvas.width / fontSize;

const drops = [];

for(let i=0;i<columns;i++){

drops[i]=1;

}

function drawMatrix(){

ctx.fillStyle =
"rgba(5,8,22,0.08)";

ctx.fillRect(
0,
0,
canvas.width,
canvas.height
);

ctx.fillStyle =
"cyan";

ctx.font =
fontSize +
"px Orbitron";

for(let i=0;i<drops.length;i++){

const text =
chars[
Math.floor(
Math.random()*
chars.length
)
];

ctx.fillText(
text,
i*fontSize,
drops[i]*fontSize
);

if(
drops[i]*fontSize >
canvas.height &&
Math.random()>0.975
){

drops[i]=0;

}

drops[i]++;

}

}

setInterval(
drawMatrix,
35
);

/* ==========================
   TIMELINE REVEAL
========================== */

const timelineItems =
document.querySelectorAll(
".timelineItem"
);

function revealTimeline(){

timelineItems.forEach(item=>{

const top =
item.getBoundingClientRect()
.top;

if(
top <
window.innerHeight-100
){

item.classList.add(
"show"
);

}

});

}

window.addEventListener(
"scroll",
revealTimeline
);

revealTimeline();

/* ==========================
   FEATURE CARD REVEAL
========================== */

const cards =
document.querySelectorAll(
".featureCard,.futureCard,.teamCard,.leaderCard,.overviewCard"
);

cards.forEach(card=>{

card.style.opacity="0";

card.style.transform=
"translateY(80px)";

card.style.transition=
"1s";

});

function revealCards(){

cards.forEach(card=>{

const top =
card.getBoundingClientRect()
.top;

if(
top <
window.innerHeight-80
){

card.style.opacity="1";

card.style.transform=
"translateY(0px)";

}

});

}

window.addEventListener(
"scroll",
revealCards
);

revealCards();

/* ==========================
   SMOOTH SCROLL
========================== */

function scrollToSection(id){

document
.getElementById(id)
.scrollIntoView({

behavior:"smooth"

});

}

window.scrollToSection =
scrollToSection;

/* ==========================
   HERO CARD FLOAT
========================== */

const projectCard =
document.querySelector(
".projectCard"
);

document.addEventListener(
"mousemove",
e=>{

if(!projectCard) return;

let x =
(
e.clientX /
window.innerWidth
-0.5
)*20;

let y =
(
e.clientY /
window.innerHeight
-0.5
)*20;

projectCard.style.transform =
`rotateY(${x}deg)
 rotateX(${-y}deg)`;

}
);

/* ==========================
   GLOW PULSE
========================== */

setInterval(()=>{

document
.querySelectorAll(
".featureCard,.futureCard,.teamCard"
)
.forEach(card=>{

card.style.boxShadow =
`0 0 ${
Math.random()*20+10
}px cyan`;

});

},1500);

/* ==========================
   RESIZE MATRIX
========================== */

window.addEventListener(
"resize",
()=>{

canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;

}
);

/* ==========================
   PAGE LOAD ANIMATION
========================== */

window.addEventListener(
"load",
()=>{

document.body.style.opacity=
"1";

}
);
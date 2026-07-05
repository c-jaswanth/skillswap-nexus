/* COUNTERS */

animate(
"users",
500
);

animate(
"sessions",
1200
);

animate(
"skills",
80
);

function animate(id,target){

let el=
document.getElementById(id);

let count=0;

let speed=
target/100;

let interval=
setInterval(()=>{

count+=speed;

if(count>=target){

count=target;

clearInterval(interval);

}

el.innerText=
Math.floor(count)+"+";

},20);

}

/* CURSOR */

let glow=
document.querySelector(
".cursorGlow"
);

document.addEventListener(
"mousemove",
e=>{

glow.style.left=
e.clientX+"px";

glow.style.top=
e.clientY+"px";

});

/* SCROLL REVEAL */

let cards=
document.querySelectorAll(
".glassCard,.featureCard,.statCard"
);

window.addEventListener(
"scroll",
()=>{

cards.forEach(card=>{

let top=
card.getBoundingClientRect().top;

if(top<window.innerHeight-100){

card.style.opacity=1;

card.style.transform=
"translateY(0px)";

}

});

});

cards.forEach(card=>{

card.style.opacity=0;

card.style.transform=
"translateY(100px)";

card.style.transition=
"1s";

});
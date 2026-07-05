window.onload=function(){

if(!sessionStorage.getItem("popupShown")){
document.getElementById("popup").style.display="block";
sessionStorage.setItem("popupShown","true");
}

document.getElementById("close").onclick=function(){
document.getElementById("popup").style.display="none";
};

createParticles();

};

function createParticles(){

const container=document.querySelector(".particles");

for(let i=0;i<80;i++){

let particle=document.createElement("div");

particle.style.position="absolute";
particle.style.width="4px";
particle.style.height="4px";
particle.style.borderRadius="50%";
particle.style.background="cyan";

particle.style.left=Math.random()*100+"vw";
particle.style.top=Math.random()*100+"vh";

particle.style.boxShadow="0 0 15px cyan";

particle.style.animation=`float ${Math.random()*6+4}s infinite`;

container.appendChild(particle);
}

}

const style=document.createElement("style");
style.innerHTML=`
@keyframes float{
0%{transform:translateY(0);}
50%{transform:translateY(-50px);}
100%{transform:translateY(0);}
}`;
document.head.appendChild(style);
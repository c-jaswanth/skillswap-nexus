/* ===========================
LOAD DATA
=========================== */

let current =
JSON.parse(localStorage.getItem("currentUser"));

let users =
JSON.parse(localStorage.getItem("users")) || [];

/* Remove invalid users */

users = users.filter(u =>
u &&
u.userId &&
u.name
);

/* Sort by XP (highest first) */

users = [...users].sort((a,b)=>
(b.xp||0)-(a.xp||0)
);

const box =
document.getElementById("leaderboardBox");

/* ===========================
RENDER
=========================== */

function render(){

if(users.length===0){

box.innerHTML="<h2>No Users Found</h2>";

return;

}

box.innerHTML =
users.map((u,index)=>`

<div class="glass"

style="
display:flex;
align-items:center;
gap:20px;
margin:20px 0;
padding:20px;
border:${current && current.userId===u.userId ? "2px solid cyan" : "none"};
">

<h2>#${index+1}</h2>

<img
src="${u.photo || "../assets/default.png"}"

style="
width:80px;
height:80px;
border-radius:50%;
object-fit:cover;
box-shadow:0 0 20px cyan;
">

<div style="flex:1;text-align:left;">

<h2>

${u.name}

${current && current.userId===u.userId ? " (You)" : ""}

</h2>

<p>

@${u.userId}

</p>

<p>

⭐ XP : ${u.xp || 0}

</p>

<p>

📈 Progress : ${u.progress || 0}%

</p>

<p>

🏅 Badges :
${(u.badges||[]).length ? u.badges.join(", ") : "None"}

</p>

</div>

</div>

`).join("");

}

/* ===========================
AUTO REFRESH
=========================== */

window.addEventListener("focus",()=>{

current =
JSON.parse(localStorage.getItem("currentUser"));

users =
JSON.parse(localStorage.getItem("users")) || [];

users = users.filter(u =>
u &&
u.userId &&
u.name
);

users = [...users].sort((a,b)=>
(b.xp||0)-(a.xp||0)
);

render();

});

/* ===========================
START
=========================== */

render();
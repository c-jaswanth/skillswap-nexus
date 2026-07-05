/* ===========================
   CONNECT V3
=========================== */

const profileContainer =
document.getElementById("profileContainer");

let currentUser =
JSON.parse(localStorage.getItem("currentUser"));

if(!currentUser){

window.location.href="account.html";

}

let users =
JSON.parse(localStorage.getItem("users")) || [];

let members =
users.filter(u=>u.userId!==currentUser.userId);

/* ===========================
PROFILE CARDS
=========================== */

function loadProfiles(data){

profileContainer.innerHTML="";

const me=
users.find(
u=>u.userId===currentUser.userId
);

me.connections=
me.connections || [];

data.forEach(member=>{

member.requests=
member.requests || [];

let buttonText="➕ Connect";
let buttonClass="connect";

if(me.connections.includes(member.userId)){

buttonText="🤝 Connected";
buttonClass="connected";

}

else if(member.requests.includes(me.userId)){

buttonText="⏳ Request Sent";
buttonClass="requested";

}

const card=document.createElement("div");

card.className="profileCard";

card.innerHTML = `

<div class="profileGlow"></div>

<img
class="profileImage"
src="${member.photo || "../assets/default.png"}">

<div class="info">

<h2>${member.name}</h2>

<p class="role">
${member.role || "Member"}
</p>

<div class="status">
${member.online ? "🟢 Online" : "🔴 Offline"}
</div>

<p class="skillTitle">
📚 Teaching
</p>

<div class="skillContainer">

${(member.teach || "")
.split(",")
.filter(s=>s.trim()!="")
.map(skill=>`
<div class="skill">
${skill.trim()}
</div>
`).join("")}

</div>

<p class="skillTitle">
🎯 Learning
</p>

<div class="skillContainer">

${(member.learn || "")
.split(",")
.filter(s=>s.trim()!="")
.map(skill=>`
<div class="skill">
${skill.trim()}
</div>
`).join("")}

</div>

<div class="xp">

⭐ ${member.xp || 0} XP

</div>

</div>

<div class="profileButtons">

<button
class="${buttonClass}"
data-user="${member.userId}">

${buttonText}

</button>

<button
class="view"
data-user="${member.userId}">

👁 View Profile

</button>

</div>

`;

profileContainer.appendChild(card);

});

attachButtons();

}

/* ===========================
FILTERS
=========================== */

const filters =
document.querySelectorAll(".filter");

filters.forEach(button=>{

button.addEventListener("click",()=>{

filters.forEach(btn=>
btn.classList.remove("active")
);

button.classList.add("active");

const type =
button.innerText
.toLowerCase()
.trim();

if(type==="all"){

loadProfiles(members);
return;

}

const filtered = members.filter(member=>{

const role =
(member.role || "")
.toLowerCase();

const teach =
(member.teach || "")
.toLowerCase();

const learn =
(member.learn || "")
.toLowerCase();

return (

role===type ||

teach.includes(type) ||

learn.includes(type)

);

});

loadProfiles(filtered);

});

});

/* ===========================
COUNTERS
=========================== */

function animateCounter(id,target){

const element =
document.getElementById(id);

if(!element) return;

let count=0;

const interval =
setInterval(()=>{

count++;

if(count>=target){

count=target;

clearInterval(interval);

}

element.innerText =
count + "+";

},15);

}

animateCounter(
"members",
users.length
);

animateCounter(
"teachers",
users.filter(u=>

(u.role||"")
.toLowerCase()==="mentor"

).length
);

animateCounter(
"connections",

users.reduce((total,u)=>{

return total +
((u.connections||[]).length);

},0)

);

let totalSkills=0;

users.forEach(u=>{

totalSkills +=

(u.teach||"")

.split(",")

.filter(skill=>skill.trim()!=="")

.length;

});

animateCounter(
"skills",
totalSkills
);

/* ===========================
PROFILE MODAL
=========================== */

const modal =
document.getElementById("profileModal");

const closeModal =
document.getElementById("closeModal");

function attachButtons(){

/* ===========================
VIEW PROFILE
=========================== */

document.querySelectorAll(".view")
.forEach(button=>{

button.onclick=()=>{

const id=
button.dataset.user;

const member=
users.find(
u=>u.userId===id
);

if(!member) return;

document.getElementById(
"modalName"
).innerText=
member.name || "Unknown User";

document.getElementById(
"modalRole"
).innerText=
member.role || "Member";

document.getElementById(
"modalImage"
).src=
member.photo ||
"../assets/default.png";

document.getElementById(
"modalExperience"
).innerText=
(member.xp||0)+" XP";

document.getElementById(
"modalAbout"
).innerText=
member.about ||
"No bio available.";

const teach=
document.getElementById(
"teachSkills"
);

teach.innerHTML="";

(member.teach||"")

.split(",")

.filter(s=>s.trim()!=="")

.forEach(skill=>{

teach.innerHTML+=`

<span>

${skill.trim()}

</span>

`;

});

const learn=
document.getElementById(
"learnSkills"
);

learn.innerHTML="";

(member.learn||"")

.split(",")

.filter(s=>s.trim()!=="")

.forEach(skill=>{

learn.innerHTML+=`

<span>

${skill.trim()}

</span>

`;

});

document.getElementById(
"modalConnectBtn"
).dataset.user=id;

document.getElementById(
"modalMessageBtn"
).dataset.user=id;

modal.style.display="flex";

};

});

/* ===========================
CONNECT BUTTONS
(Part 4 will continue here)
=========================== */

}
/* ===========================
CONNECT BUTTONS
=========================== */

document.querySelectorAll(".connect").forEach(button=>{

button.onclick=()=>{

const receiverId=
button.dataset.user;

const sender=
users.find(
u=>u.userId===currentUser.userId
);

const receiver=
users.find(
u=>u.userId===receiverId
);

if(!sender || !receiver){

alert("User not found");
return;

}

sender.connections=
sender.connections || [];

receiver.requests=
receiver.requests || [];

receiver.connections=
receiver.connections || [];

/* Already Connected */

if(sender.connections.includes(receiverId)){

alert("Already Connected");
return;

}

/* Already Requested */

if(receiver.requests.includes(sender.userId)){

alert("Request Already Sent");
return;

}

/* Save Request */

receiver.requests.push(sender.userId);

/* Save Users */

localStorage.setItem(
"users",
JSON.stringify(users)
);

/* Update Current User */

localStorage.setItem(
"currentUser",
JSON.stringify(sender)
);

/* Update Button */

button.innerText="⏳ Request Sent";

button.className="requested";

button.disabled=true;

alert("Connection Request Sent");

};

});

/* ===========================
MODAL CONNECT
=========================== */

document.getElementById(
"modalConnectBtn"
).onclick=()=>{

const receiverId=
document.getElementById(
"modalConnectBtn"
).dataset.user;

const sender=
users.find(
u=>u.userId===currentUser.userId
);

const receiver=
users.find(
u=>u.userId===receiverId
);

if(!sender || !receiver){

alert("User not found");
return;

}

sender.connections=
sender.connections || [];

receiver.requests=
receiver.requests || [];

receiver.connections=
receiver.connections || [];

/* Already Connected */

if(sender.connections.includes(receiverId)){

alert("Already Connected");
return;

}

/* Already Requested */

if(receiver.requests.includes(sender.userId)){

alert("Request Already Sent");
return;

}

/* Save Request */

receiver.requests.push(sender.userId);

/* Save */

localStorage.setItem(
"users",
JSON.stringify(users)
);

localStorage.setItem(
"currentUser",
JSON.stringify(sender)
);

modal.style.display="none";

alert("Connection Request Sent");

/* Refresh Cards */

members=
users.filter(
u=>u.userId!==currentUser.userId
);

loadProfiles(members);

};

/* ===========================
MODAL CLOSE
=========================== */

closeModal.onclick=()=>{

modal.style.display="none";

};

window.onclick=e=>{

if(e.target===modal){

modal.style.display="none";

}

};

/* ===========================
CURSOR GLOW
=========================== */

const glow =
document.querySelector(".cursorGlow");

if(glow){

document.addEventListener("mousemove",e=>{

glow.style.left=e.clientX+"px";
glow.style.top=e.clientY+"px";

});

}

/* ===========================
SCROLL REVEAL
=========================== */

function reveal(){

document.querySelectorAll(
".statCard,.profileCard,.trendCard,.whyCard"
).forEach(card=>{

const top=
card.getBoundingClientRect().top;

if(top<window.innerHeight-80){

card.style.opacity=1;
card.style.transform="translateY(0px)";

}

});

}

document.querySelectorAll(
".statCard,.profileCard,.trendCard,.whyCard"
).forEach(card=>{

card.style.opacity=0;
card.style.transform="translateY(80px)";
card.style.transition=".8s";

});

window.addEventListener(
"scroll",
reveal
);

/* ===========================
AUTO REFRESH
=========================== */

window.addEventListener("focus",()=>{

users=
JSON.parse(localStorage.getItem("users"))||[];

currentUser=
JSON.parse(localStorage.getItem("currentUser"));

members=
users.filter(
u=>u.userId!==currentUser.userId
);

loadProfiles(members);

});

/* ===========================
MESSAGE BUTTON
=========================== */

const messageBtn=
document.getElementById("modalMessageBtn");

if(messageBtn){

messageBtn.onclick=()=>{

const id=
messageBtn.dataset.user;

localStorage.setItem(
"chatWith",
id
);

window.location.href="chat.html";

};

}

/* ===========================
INITIALIZE
=========================== */

loadProfiles(members);

reveal();

console.log("✅ Connect.js Loaded Successfully");
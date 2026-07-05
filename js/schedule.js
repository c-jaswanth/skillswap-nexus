/* ===========================
LOAD DATA
=========================== */

let current =
JSON.parse(localStorage.getItem("currentUser"));

if(!current){

window.location.href="account.html";

throw new Error("No current user");

}

let users =
JSON.parse(localStorage.getItem("users")) || [];

let user =
users.find(u=>u.userId===current.userId);

if(!user){

localStorage.removeItem("currentUser");

window.location.href="account.html";

throw new Error("User not found");

}

user.connections =
user.connections || [];

let sessions =
JSON.parse(localStorage.getItem("sessions")) || [];

/* ===========================
LOAD CONNECTIONS
=========================== */

const partner =
document.getElementById("partner");

function loadConnections(){

if(user.connections.length===0){

partner.innerHTML=

"<option>No Connections</option>";

partner.disabled=true;

return;

}

partner.disabled=false;

partner.innerHTML=
user.connections.map(id=>{

let other=
users.find(u=>u.userId===id);

if(!other){

return "";

}

return `

<option value="${other.userId}">

${other.name} (@${other.userId})

</option>

`;

}).join("");

}

/* ===========================
BOOK SESSION
=========================== */

function bookSession(){

let date=
document.getElementById("date").value;

let time=
document.getElementById("time").value;

let topic=
document.getElementById("topic").value.trim();

if(!date || !time || topic===""){

alert("Fill all fields.");

return;

}

if(partner.disabled){

alert("No available connections.");

return;

}

let newSession={

id:Date.now(),

from:user.userId,

to:partner.value,

date,

time,

topic,

status:"Scheduled"

};

/* Prevent Duplicate */

let duplicate=
sessions.find(s=>

s.from===newSession.from &&

s.to===newSession.to &&

s.date===newSession.date &&

s.time===newSession.time

);

if(duplicate){

alert("Session already booked.");

return;

}

sessions.push(newSession);

localStorage.setItem(

"sessions",

JSON.stringify(sessions)

);

/* Notification */

sendNotification(

newSession.to,

"Session Booked",

`${user.name} booked "${topic}"`

);

/* XP */

user.xp += 20;

users=
users.map(u=>

u.userId===user.userId

?user

:u

);

localStorage.setItem(

"users",

JSON.stringify(users)

);

localStorage.setItem(

"currentUser",

JSON.stringify(user)

);

/* Clear Form */

document.getElementById("topic").value="";

alert("Session Booked Successfully!");

render();

}

/* ===========================
RENDER
=========================== */

function render(){

const box=
document.getElementById("sessionsBox");

let mine=
sessions.filter(s=>

s.from===user.userId ||

s.to===user.userId

);

if(mine.length===0){

box.innerHTML="<h2>No Sessions</h2>";

return;

}

mine.sort((a,b)=>

new Date(a.date)-new Date(b.date)

);

box.innerHTML=

mine.map(s=>`

<div class="glass"

style="margin:20px;padding:20px;">

<h3>

${s.topic}

</h3>

<p>

👤 ${s.from} ↔ ${s.to}

</p>

<p>

📅 ${s.date}

</p>

<p>

🕒 ${s.time}

</p>

<p>

📌 ${s.status}

</p>

</div>

`).join("");

}

/* ===========================
AUTO REFRESH
=========================== */

window.addEventListener("focus",()=>{

users=
JSON.parse(localStorage.getItem("users"))||[];

sessions=
JSON.parse(localStorage.getItem("sessions"))||[];

user=
users.find(

u=>u.userId===current.userId

);

if(!user){

localStorage.removeItem("currentUser");

window.location.href="account.html";

return;

}

loadConnections();

render();

});

/* ===========================
GLOBAL
=========================== */

window.bookSession=bookSession;

/* ===========================
START
=========================== */

loadConnections();

render();
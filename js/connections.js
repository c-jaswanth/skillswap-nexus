/* ===========================
LOAD DATA
=========================== */

let current =
JSON.parse(localStorage.getItem("currentUser"));

if(!current){

window.location.href="account.html";

}

let users =
JSON.parse(localStorage.getItem("users")) || [];

let user =
users.find(u=>u.userId===current.userId);

if(!user){

localStorage.removeItem("currentUser");

window.location.href="account.html";

}

user.connections =
user.connections || [];

/* ===========================
SAVE
=========================== */

function saveAll(){

users =
users.map(u=>{

if(u.userId===user.userId){

return user;

}

return u;

});

localStorage.setItem(
"users",
JSON.stringify(users)
);

localStorage.setItem(
"currentUser",
JSON.stringify(user)
);

}

/* ===========================
NOTIFICATION
=========================== */

function sendNotification(to,title,msg){

let notifications =
JSON.parse(
localStorage.getItem("notifications")
) || [];

notifications.push({

to:to,

from:user.userId,

title:title,

msg:msg,

time:new Date().toLocaleString()

});

localStorage.setItem(
"notifications",
JSON.stringify(notifications)
);

}

/* ===========================
RENDER
=========================== */

function render(){

users =
JSON.parse(localStorage.getItem("users")) || [];

user =
users.find(
u=>u.userId===current.userId
);

user.connections =
user.connections || [];

let box =
document.getElementById("connectionsBox");

if(user.connections.length===0){

box.innerHTML=`

<h2>No Connections</h2>

`;

return;

}

box.innerHTML =
user.connections.map(id=>{

let other =
users.find(
u=>u.userId===id
);

if(!other){

return "";

}

return `

<div class="glass">

<div class="profileLeft">

<img
src="${other.photo || "../assets/default.png"}">

</div>

<div class="profileCenter">

<h2>

${other.name || other.userId}

</h2>

<p class="userid">

@${other.userId}

</p>

<p>

🏫 ${other.college || "Not Added"}

</p>

<p>

📍 ${other.city || "India"}

</p>

<p>

⭐ XP : ${other.xp || 0}

</p>

<p>

🔥 Streak : ${other.streak || 1} Days

</p>

<p>

🎓 Level : ${other.level || "Beginner"}

</p>

<p
class="status"
style="color:${other.online?"#00ff99":"#ff5555"}">

${other.online?"🟢 Online":"🔴 Offline"}

</p>

<div class="skills">

<span>

📚 Teach :
${other.teach || "None"}

</span>

<span>

🎯 Learn :
${other.learn || "None"}

</span>

</div>

</div>

<div class="profileRight">

<button
onclick="viewProfile('${other.userId}')">

👤 Profile

</button>

<button
onclick="startSession('${other.userId}')">

🎓 Session

</button>

<button
onclick="openChat('${other.userId}')">

💬 Chat

</button>

<button
class="removeBtn"
onclick="unconnect('${other.userId}')">

❌ Remove

</button>

</div>

</div>

`;

}).join("");

}

/* ===========================
VIEW PROFILE
=========================== */

function viewProfile(id){

let other =
users.find(u=>u.userId===id);

if(!other){

alert("User no longer exists.");

render();

return;

}

alert(

"👤 Name : "+other.name+

"\n\n🆔 User ID : "+other.userId+

"\n🏫 College : "+(other.college||"Not Added")+

"\n🎓 Level : "+(other.level||"Beginner")+

"\n\n📚 Teach : "+(other.teach||"None")+

"\n🎯 Learn : "+(other.learn||"None")+

"\n\n⭐ XP : "+(other.xp||0)+

"\n📈 Progress : "+(other.progress||0)+"%"+

"\n🔥 Streak : "+(other.streak||1)+" Days"+

"\n🏅 Badges : "+((other.badges||[]).join(", ")||"None")

);

}

/* ===========================
START SESSION
=========================== */

function startSession(id){

let other =
users.find(u=>u.userId===id);

if(!other){

alert("User no longer exists.");

render();

return;

}

user.xp += 50;

user.progress =
Math.min(100,user.progress+10);

saveAll();

sendNotification(

id,

"Session Completed",

user.name+" completed a session with you."

);

alert("Session Completed!");

render();

}

/* ===========================
CHAT
=========================== */

function openChat(id){

let other =
users.find(u=>u.userId===id);

if(!other){

alert("User no longer exists.");

render();

return;

}

localStorage.setItem(

"chatWith",

id

);

sendNotification(

id,

"New Message",

user.name+" started a chat."

);

window.location.href="chat.html";

}

/* ===========================
REMOVE CONNECTION
=========================== */

function unconnect(id){

if(!confirm("Remove this connection?")){

return;

}

let other =
users.find(u=>u.userId===id);

user.connections =
user.connections.filter(c=>c!==id);

if(other){

other.connections =
(other.connections||[]).filter(

c=>c!==user.userId

);

}

users =
users.map(u=>{

if(u.userId===user.userId)
return user;

if(other && u.userId===other.userId)
return other;

return u;

});

localStorage.setItem(

"users",

JSON.stringify(users)

);

localStorage.setItem(

"currentUser",

JSON.stringify(user)

);

alert("Connection Removed.");

render();

}

/* ===========================
AUTO REFRESH
=========================== */

window.addEventListener(

"focus",

()=>{

users =
JSON.parse(localStorage.getItem("users"))||[];

user =
users.find(

u=>u.userId===current.userId

);

if(!user){

localStorage.removeItem("currentUser");

window.location.href="account.html";

return;

}

render();

}

);

/* ===========================
GLOBAL
=========================== */

window.viewProfile=viewProfile;
window.startSession=startSession;
window.openChat=openChat;
window.unconnect=unconnect;

/* ===========================
START
=========================== */

render();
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

user.requests =
user.requests || [];

/* ===========================
SAVE
=========================== */

function saveUsers(){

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
RENDER
=========================== */

function render(){

let box =
document.getElementById("requestsBox");

if(user.requests.length===0){

box.innerHTML="<h2>No Requests</h2>";

return;

}

box.innerHTML =
user.requests.map(id=>{

let sender =
users.find(u=>u.userId===id);

if(!sender){

return "";

}

return `

<div class="glass">

<div style="display:flex;align-items:center;gap:20px;">

<img
src="${sender.photo || "../assets/default.png"}"
style="
width:90px;
height:90px;
border-radius:50%;
border:3px solid cyan;
object-fit:cover;
">

<div style="flex:1;">

<h2>${sender.name}</h2>

<p>@${sender.userId}</p>

<p>🏫 ${sender.college || "Not Added"}</p>

<p>📚 Teach : ${sender.teach || "None"}</p>

<p>📖 Learn : ${sender.learn || "None"}</p>

<p style="
color:${sender.online?"lime":"red"};
font-weight:bold;
">

${sender.online?"🟢 Online":"🔴 Offline"}

</p>

</div>

</div>

<div style="
margin-top:20px;
display:flex;
gap:15px;
">

<button onclick="acceptRequest('${sender.userId}')">

✅ Accept

</button>

<button onclick="rejectRequest('${sender.userId}')">

❌ Reject

</button>

</div>

</div>

`;

}).join("");

}

/* ===========================
ACCEPT
=========================== */

function acceptRequest(id){

let sender =
users.find(u=>u.userId===id);

if(!sender){

alert("User not found");

return;

}

user.connections =
user.connections || [];

sender.connections =
sender.connections || [];

if(!user.connections.includes(sender.userId)){

user.connections.push(sender.userId);

}

if(!sender.connections.includes(user.userId)){

sender.connections.push(user.userId);

}

user.requests =
user.requests.filter(
x=>x!==sender.userId
);

user.xp =
(user.xp||0)+20;

sender.xp =
(sender.xp||0)+20;

/* Notification */

let notifications =
JSON.parse(localStorage.getItem("notifications")) || [];

notifications.push({

to:sender.userId,

from:user.userId,

title:"Connection Accepted",

msg:user.name+" accepted your request.",

time:new Date().toLocaleString()

});

localStorage.setItem(

"notifications",

JSON.stringify(notifications)

);

/* Save */

users =
users.map(u=>{

if(u.userId===user.userId)
return user;

if(u.userId===sender.userId)
return sender;

return u;

});

saveUsers();

alert("Connected Successfully");

render();

}

/* ===========================
REJECT
=========================== */

function rejectRequest(id){

user.requests =
user.requests.filter(
x=>x!==id
);

users =
users.map(u=>

u.userId===user.userId
?user
:u

);

saveUsers();

render();

}

/* ===========================
GLOBAL
=========================== */

window.acceptRequest =
acceptRequest;

window.rejectRequest =
rejectRequest;

/* ===========================
START
=========================== */

render();
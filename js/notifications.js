/* ===========================
   LOAD DATA
=========================== */

let current =
JSON.parse(localStorage.getItem("currentUser"));

if(!current){

window.location.href="account.html";

}

let notifications =
JSON.parse(localStorage.getItem("notifications")) || [];

let box =
document.getElementById("notifyBox");

/* ===========================
   RENDER
=========================== */

function render(){

let mine = notifications.filter(
n => n.to === current.userId
);

if(mine.length===0){

box.innerHTML=`
<div class="glass">

<h2>No Notifications</h2>

<p>You don't have any notifications.</p>

</div>
`;

return;

}

box.innerHTML = mine.map((n,index)=>`

<div class="glass"
onclick="openNotification(${index})"
style="
margin:20px;
padding:20px;
cursor:pointer;
position:relative;
transition:.3s;
">

<button
onclick="
event.stopPropagation();
deleteNotification(${index});
"
style="
position:absolute;
top:10px;
right:10px;
width:35px;
height:35px;
border:none;
border-radius:50%;
background:red;
color:white;
cursor:pointer;
">

✖

</button>

<h3>${n.title}</h3>

<p>${n.msg}</p>

<small>${n.time}</small>

</div>

`).join("");

}

/* ===========================
   DELETE
=========================== */

function deleteNotification(index){

let mine =
notifications.filter(
n=>n.to===current.userId
);

let item = mine[index];

notifications =
notifications.filter(n=>n!==item);

localStorage.setItem(
"notifications",
JSON.stringify(notifications)
);

render();

}

/* ===========================
   OPEN
=========================== */

function openNotification(index){

let mine =
notifications.filter(
n=>n.to===current.userId
);

let item = mine[index];

notifications =
notifications.filter(
n=>n!==item
);

localStorage.setItem(
"notifications",
JSON.stringify(notifications)
);

switch(item.title){

case "New Message":

window.location.href="chat.html";
break;

case "Connection Request":

window.location.href="requests.html";
break;

case "Chat Opened":

window.location.href="connections.html";
break;

case "Session Booked":

window.location.href="schedule.html";
break;

case "Session Completed":

window.location.href="connections.html";
break;

default:

window.location.href="dashboard.html";

}

}

/* ===========================
   GLOBAL
=========================== */

window.deleteNotification =
deleteNotification;

window.openNotification =
openNotification;

/* ===========================
   START
=========================== */

render();
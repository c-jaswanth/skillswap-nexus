/* ===========================
   LOAD USERS
=========================== */

let users =
JSON.parse(localStorage.getItem("users")) || [];

let current =
JSON.parse(localStorage.getItem("currentUser"));

if(!current){

window.location.href="account.html";

}

let chatWith =
localStorage.getItem("chatWith");

if(!chatWith){

window.location.href="connections.html";

}

let other =
users.find(
u=>u.userId===chatWith
);

if(!other){

alert("This user no longer exists.");

window.location.href="connections.html";

}

document.getElementById("chatUser").innerText =
"Chat with " + (other.name || other.userId);

/* ===========================
   CHAT STORAGE
=========================== */

let chats =
JSON.parse(localStorage.getItem("chats")) || {};

let room =
[current.userId, chatWith]
.sort()
.join("_");

chats[room] = chats[room] || [];

/* ===========================
   RENDER CHAT
=========================== */

function render(){

let box =
document.getElementById("chatBox");

box.innerHTML =
chats[room].map(m=>`

<div style="
text-align:${m.sender===current.userId?"right":"left"};
margin:15px 0;
">

<div style="
display:inline-block;
padding:15px;
border-radius:20px;
background:${m.sender===current.userId?"cyan":"magenta"};
color:black;
max-width:60%;
word-break:break-word;
">

${m.text}

<br>

<small>${m.time}</small>

</div>

</div>

`).join("");

box.scrollTop =
box.scrollHeight;

}

/* ===========================
   SEND MESSAGE
=========================== */

function sendMsg(){

let input =
document.getElementById("msg");

let msg =
input.value.trim();

if(msg==="") return;

chats[room].push({

sender:current.userId,

text:msg,

time:new Date().toLocaleTimeString()

});

localStorage.setItem(

"chats",

JSON.stringify(chats)

);

input.value="";

render();

}

/* ===========================
   VIDEO CALL
=========================== */

const peer =
new Peer(current.userId);

let localStream = null;
let currentCall = null;

async function initVideo(){

try{

localStream =
await navigator.mediaDevices.getUserMedia({

video:true,
audio:true

});

document.getElementById(
"myVideo"
).srcObject = localStream;

}catch(err){

alert("Camera/Microphone permission denied.");

}

}

/* START CALL */

async function startVideoCall(){

await initVideo();

if(!localStream) return;

currentCall =
peer.call(chatWith, localStream);

currentCall.on("stream",(remoteStream)=>{

document.getElementById(
"userVideo"
).srcObject = remoteStream;

});

document.getElementById(
"endBtn"
).style.display="block";

}

/* RECEIVE CALL */

peer.on("call", async(call)=>{

await initVideo();

if(!localStream) return;

currentCall = call;

call.answer(localStream);

call.on("stream",(remoteStream)=>{

document.getElementById(
"userVideo"
).srcObject = remoteStream;

});

document.getElementById(
"endBtn"
).style.display="block";

});

/* END CALL */

function endCall(){

if(currentCall){

currentCall.close();

currentCall = null;

}

if(localStream){

localStream.getTracks().forEach(track=>{

track.stop();

});

localStream = null;

}

document.getElementById(
"myVideo"
).srcObject = null;

document.getElementById(
"userVideo"
).srcObject = null;

document.getElementById(
"endBtn"
).style.display="none";

}

/* ===========================
   GLOBAL
=========================== */

window.sendMsg = sendMsg;
window.startVideoCall = startVideoCall;
window.endCall = endCall;

/* ===========================
   START
=========================== */

render();
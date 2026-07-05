let users = JSON.parse(localStorage.getItem("users")) || [];
let current = JSON.parse(localStorage.getItem("currentUser"));

if(!current){
window.location.href="account.html";
}

let me = users.find(
u=>u.userId===current.userId
);

if(!me){
window.location.href="account.html";
}

me.connections=me.connections||[];

function calculateMatch(user){

let score=60;

if(
me.learn.toLowerCase()
.includes(user.teach.toLowerCase())
){
score+=20;
}

if(
me.teach.toLowerCase()
.includes(user.learn.toLowerCase())
){
score+=20;
}

return Math.min(score,100);

}

function loadMatches(filtered=null){

let box=document.getElementById("matchCards");

let others=(filtered||users).filter(
u=>u.userId!==current.userId
);

if(others.length===0){
box.innerHTML="<h2>No Matching Users Found</h2>";
return;
}

let html="";

others.forEach(user=>{

let match=calculateMatch(user);

let connected=
me.connections.includes(user.userId);

let requested=
(user.requests||[])
.includes(current.userId);

html+=`

<div class="card">
<div class="inner">

<div class="front">

<img src="${
user.photo||'../assets/default.png'
}"
width="120"
height="120"
style="
border-radius:50%;
object-fit:cover;
box-shadow:0 0 20px cyan;
">

<h2>${user.name}</h2>

<p><b>Teaches:</b> ${user.teach}</p>

<p>${match}% Match</p>

</div>

<div class="backside">

<p><b>Learn:</b> ${user.learn}</p>

<p><b>Level:</b> ${user.level}</p>

${
connected
?
`<button onclick="startSession('${user.userId}')">
Start Session
</button>`

:
requested
?
`<button disabled>
Request Sent
</button>`

:
`<button onclick="connectUser('${user.userId}')">
Connect
</button>`
}

</div>

</div>
</div>
`;

});

box.innerHTML=html;

}

/* SEARCH */

function searchSkill(){

let skill=document.getElementById(
"skillSearch"
).value.toLowerCase();

let type=document.getElementById(
"searchType"
).value;

if(skill===""){
loadMatches();
return;
}

let filtered=users.filter(u=>
u[type]
&&
u[type].toLowerCase().includes(skill)
);

loadMatches(filtered);

}

/* CONNECT */

function connectUser(id){

let target=users.find(
u=>u.userId===id
);

target.requests=target.requests||[];

if(
!target.requests.includes(current.userId)
){
target.requests.push(current.userId);
}

localStorage.setItem(
"users",
JSON.stringify(users)
);

alert("Request Sent");

loadMatches();

}

/* SESSION */

function startSession(id){

if(!me.connections.includes(id)){
alert("Connect First");
return;
}

window.location.href="dashboard.html";

}

window.connectUser=connectUser;
window.startSession=startSession;
window.searchSkill=searchSkill;

loadMatches();
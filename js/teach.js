let users =
JSON.parse(localStorage.getItem("users"))
|| [];

let current =
JSON.parse(localStorage.getItem("currentUser"));

if(!current){

window.location.href =
"account.html";

}

let user =
users.find(
u=>u.userId===current.userId
);

/* POSTS */

let posts =
JSON.parse(localStorage.getItem("teachPosts"))
|| [];

/* POST SKILL */

function postSkill(){

let skill =
document.getElementById("skill")
.value.trim();

let level =
document.getElementById("level")
.value.trim();

let duration =
document.getElementById("duration")
.value.trim();

let timing =
document.getElementById("timing")
.value.trim();

let description =
document.getElementById("description")
.value.trim();

if(

skill==="" ||
level==="" ||
duration==="" ||
timing==="" ||
description===""

){

document.getElementById("msg")
.innerText="Fill all details";

return;

}

/* UPDATE USER */

user.teach = skill;

users = users.map(u=>

u.userId===user.userId
?user:u

);

localStorage.setItem(
"users",
JSON.stringify(users)
);

localStorage.setItem(
"currentUser",
JSON.stringify(user)
);

/* CREATE POST */

let newPost={

teacher:user.userId,

teacherName:user.name,

photo:user.photo
|| "../assets/default.png",

skill,

level,

duration,

timing,

description,

students:[],

date:new Date()
.toLocaleString()

};

posts.push(newPost);

localStorage.setItem(
"teachPosts",
JSON.stringify(posts)
);

document.getElementById("msg")
.innerText=
"Teaching Session Posted";

clearForm();

renderPosts();

}

/* CLEAR */

function clearForm(){

document.getElementById("skill").value="";
document.getElementById("level").value="";
document.getElementById("duration").value="";
document.getElementById("timing").value="";
document.getElementById("description").value="";

}

/* RENDER */

function renderPosts(){

let box =
document.getElementById("posts");

let mine =
posts.filter(p=>

p.teacher===user.userId

);

if(mine.length===0){

box.innerHTML =
"<h2>No Teaching Sessions</h2>";

return;

}

box.innerHTML =
mine.map(p=>`

<div class="card">

<img src="${p.photo}">

<h2>${p.skill}</h2>

<p>
👨‍🏫 ${p.teacherName}
</p>

<p>
📘 ${p.level}
</p>

<p>
⏰ ${p.duration}
</p>

<p>
🕒 ${p.timing}
</p>

<p>
${p.description}
</p>

<p>
👥 Students Joined:
${p.students.length}
</p>

<button onclick="
deletePost(
'${p.date}'
)
">

❌ Delete

</button>

</div>

`).join("");

}

/* DELETE */

function deletePost(date){

posts =
posts.filter(
p=>p.date!==date
);

localStorage.setItem(
"teachPosts",
JSON.stringify(posts)
);

renderPosts();

}

/* GLOBAL */

window.postSkill =
postSkill;

window.deletePost =
deletePost;

/* START */

renderPosts();
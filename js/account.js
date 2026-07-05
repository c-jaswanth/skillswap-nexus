
let users = JSON.parse(localStorage.getItem("users")) || [];
let current = JSON.parse(localStorage.getItem("currentUser"));

/* AUTO LOGIN */

if(current){

let exists = users.find(
u=>u.userId===current.userId
);

if(exists){

window.location.href="dashboard.html";

}else{

localStorage.removeItem("currentUser");

}

}

/* DEFAULT NEW USER */

let user={

xp:0,
progress:0,
hours:0,
logs:0,
streak:1,
badges:[],
connections:[],
requests:[],
online:true,
lastSeen:"Active Now",
photo:"../assets/default.png"

};

/* LOGIN */

function loginUser(){

let id = document.getElementById("loginId")
.value
.trim()
.toLowerCase();

let pass = document.getElementById("loginPass")
.value;

let found = users.find(u =>

String(u.userId).trim().toLowerCase() === id &&
String(u.password).trim() === pass

);

if(found){

found.online = true;
found.lastSeen = "Active Now";

users = users.map(u =>
u.userId === found.userId ? found : u
);

localStorage.setItem(
"users",
JSON.stringify(users)
);

localStorage.setItem(
"currentUser",
JSON.stringify(found)
);

window.location.href = "dashboard.html";

}else{

document.getElementById("loginMsg").innerText =
"Invalid Login";

}

}
/* SHOW CREATE ACCOUNT */

function showAccountForm(){

document.getElementById("loginBox").style.display="none";

document.getElementById("accountBox").style.display="block";

}

/* PASSWORD */

function toggleLoginPass(){

let p=
document.getElementById("loginPass");

p.type=
p.type==="password"?
"text":
"password";

}

function toggleCreatePass(){

let p=
document.getElementById("password");

p.type=
p.type==="password"?
"text":
"password";

}

/* PHOTO */

document.addEventListener(
"change",
function(e){

if(e.target.id!=="photo") return;

let file=e.target.files[0];

if(!file) return;

let reader=
new FileReader();

reader.onload=function(){

user.photo=
reader.result;

document.getElementById(
"photoPreview"
).src=
reader.result;

};

reader.readAsDataURL(file);

}
);

/* CREATE ACCOUNT */

function saveProfile(){

let fields=[

"name",
"age",
"address",
"email",
"phone",
"college",
"teach",
"learn",
"level",
"goals",
"userid",
"password"

];

for(let id of fields){

if(document.getElementById(id).value.trim()===""){

alert("Fill all details");
return;

}

}

let newId=
document.getElementById("userid")
.value
.trim()
.toLowerCase();

if(users.some(u=>u.userId===newId)){

alert("User ID already exists");
return;

}

let newUser={

xp:0,
progress:0,
hours:0,
logs:0,
streak:1,
badges:[],
connections:[],
requests:[],
online:true,
lastSeen:"Active Now",
photo:"../assets/default.png"

};

fields.forEach(id=>{

newUser[id]=
document.getElementById(id)
.value
.trim();

});

newUser.userId=newId;

/* Save uploaded photo if available */

let preview=
document.getElementById("photoPreview");

if(preview.src){

newUser.photo=preview.src;

}

users.push(newUser);

localStorage.setItem(
"users",
JSON.stringify(users)
);

localStorage.setItem(
"currentUser",
JSON.stringify(newUser)
);

window.location.href="dashboard.html";

}

/* LOGOUT */

function logout(){

let current=
JSON.parse(
localStorage.getItem("currentUser")
);

if(current){

let users=
JSON.parse(
localStorage.getItem("users")
)||[];

let me=
users.find(
u=>u.userId===current.userId
);

if(me){

me.online=false;

me.lastSeen=
new Date()
.toLocaleString();

localStorage.setItem(
"users",
JSON.stringify(users)
);

}

}

localStorage.removeItem(
"currentUser"
);

window.location.href=
"account.html";

}

/* GLOBAL */

window.loginUser=
loginUser;

window.showAccountForm=
showAccountForm;

window.toggleLoginPass=
toggleLoginPass;

window.toggleCreatePass=
toggleCreatePass;

window.saveProfile=
saveProfile;

window.logout=
logout;
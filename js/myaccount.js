/* ===========================
LOAD DATA
=========================== */

let users =
JSON.parse(localStorage.getItem("users")) || [];

let current =
JSON.parse(localStorage.getItem("currentUser"));

if(!current){

window.location.href="account.html";
throw new Error("No current user");

}

let user =
users.find(u=>u.userId===current.userId);

if(!user){

localStorage.removeItem("currentUser");

window.location.href="account.html";

throw new Error("User not found");

}

let requests =
JSON.parse(
localStorage.getItem("changeRequests")
) || [];

/* ===========================
FIELDS
=========================== */

const fields=[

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

/* ===========================
SAVE USERS
=========================== */

function saveUsers(){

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
WINDOW LOAD
=========================== */

window.onload=function(){

document.getElementById("photoPreview").src=

user.photo ||

"../assets/default.png";

fields.forEach(id=>{

let input=

document.getElementById(id);

if(input){

input.value=user[id] || "";

}

});

disableAll();

/* Pending Requests */

let uidPending=requests.find(r=>

r.userId===user.userId &&
r.type==="UserID Change" &&
!r.approved

);

let passPending=requests.find(r=>

r.userId===user.userId &&
r.type==="Password Change" &&
!r.approved

);

if(uidPending){

document.getElementById("userid").placeholder=

"Waiting for Admin Approval";

}

if(passPending){

document.getElementById("password").placeholder=

"Waiting for Admin Approval";

}

/* Approved Requests */

let uidApproved=requests.find(r=>

r.userId===user.userId &&
r.type==="UserID Change" &&
r.approved

);

let passApproved=requests.find(r=>

r.userId===user.userId &&
r.type==="Password Change" &&
r.approved

);

if(uidApproved){

document.getElementById("userid").disabled=false;

}

if(passApproved){

document.getElementById("password").disabled=false;

}

};

/* ===========================
DISABLE ALL
=========================== */

function disableAll(){

[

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
"password",
"photo"

].forEach(id=>{

let input=

document.getElementById(id);

if(input){

input.disabled=true;

}

});

}

/* ===========================
ENABLE EDIT
=========================== */

function enableEdit(){

[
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
"photo"
].forEach(id=>{

let input=document.getElementById(id);

if(input){

input.disabled=false;

}

});

}

/* ===========================
PHOTO CHANGE
=========================== */

document.getElementById("photo")
.addEventListener("change",function(){

let file=this.files[0];

if(!file){

return;

}

let reader=new FileReader();

reader.onload=function(){

user.photo=reader.result;

document.getElementById("photoPreview").src=

reader.result;

saveUsers();

};

reader.readAsDataURL(file);

});

/* ===========================
SAVE PROFILE
=========================== */

function saveProfile(){

let oldId=user.userId;

let newId=

document.getElementById("userid")

.value

.trim()

.toLowerCase();

/* Duplicate User ID */

if(

newId!==oldId &&

users.some(u=>u.userId===newId)

){

alert("User ID already exists.");

return;

}

/* Validate Fields */

for(let id of [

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
"password"

]){

let value=

document.getElementById(id)

.value

.trim();

if(value===""){

alert("Fill all fields.");

return;

}

user[id]=value;

}

/* Update User ID */

user.userId=newId;

/* Update References */

users.forEach(u=>{

u.connections=

(u.connections||[])

.map(c=>

c===oldId

?newId

:c

);

u.requests=

(u.requests||[])

.map(r=>

r===oldId

?newId

:r

);

});

/* Replace User */

users=

users.map(u=>{

if(u.userId===oldId){

return user;

}

return u;

});

/* Save */

localStorage.setItem(

"users",

JSON.stringify(users)

);

localStorage.setItem(

"currentUser",

JSON.stringify(user)

);

current={...user};

disableAll();

alert("Profile Updated Successfully.");

}

/* ===========================
REQUEST USER ID CHANGE
=========================== */

function requestUserIdChange(){

let pending = requests.find(r=>

r.userId===user.userId &&
r.type==="UserID Change" &&
!r.approved

);

if(pending){

alert("User ID change request is already pending.");

return;

}

requests.push({

userId:user.userId,

type:"UserID Change",

approved:false,

time:new Date().toLocaleString()

});

localStorage.setItem(

"changeRequests",

JSON.stringify(requests)

);

alert("Request Sent Successfully.");

}

/* ===========================
REQUEST PASSWORD CHANGE
=========================== */

function requestPasswordChange(){

let pending = requests.find(r=>

r.userId===user.userId &&
r.type==="Password Change" &&
!r.approved

);

if(pending){

alert("Password change request is already pending.");

return;

}

requests.push({

userId:user.userId,

type:"Password Change",

approved:false,

time:new Date().toLocaleString()

});

localStorage.setItem(

"changeRequests",

JSON.stringify(requests)

);

alert("Request Sent Successfully.");

}

/* ===========================
AUTO REFRESH
=========================== */

window.addEventListener("focus",()=>{

users =
JSON.parse(localStorage.getItem("users")) || [];

current =
JSON.parse(localStorage.getItem("currentUser"));

if(!current){

window.location.href="account.html";

return;

}

user =
users.find(u=>u.userId===current.userId);

if(!user){

localStorage.removeItem("currentUser");

window.location.href="account.html";

return;

}

});

/* ===========================
GLOBAL FUNCTIONS
=========================== */

window.enableEdit = enableEdit;

window.saveProfile = saveProfile;

window.requestUserIdChange =
requestUserIdChange;

window.requestPasswordChange =
requestPasswordChange;


const toggleBtn =
document.getElementById("togglePassword");

if(toggleBtn){

toggleBtn.onclick=()=>{

let pass=
document.getElementById("password");

pass.type=
pass.type==="password"
?"text"
:"password";

};

}
/* ===========================
END
=========================== */
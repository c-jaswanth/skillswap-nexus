const ADMIN_PASSWORD = "skillswapadmin";

/* =========================
LOGIN
========================= */

function loginAdmin(){

let pass = document.getElementById("adminPass").value;

if(pass===ADMIN_PASSWORD){

document.getElementById("loginBox").style.display="none";
document.getElementById("dashboard").style.display="block";

loadUsers();
loadRequests();

}else{

alert("Wrong Password");

}

}

/* =========================
LOAD USERS
========================= */

function loadUsers(){

let users =
JSON.parse(localStorage.getItem("users")) || [];

if(users.length===0){

document.getElementById("usersTable").innerHTML=`

<tr>
<td colspan="6">
No Users Registered
</td>
</tr>

`;

return;

}

let html="";

users.forEach((u,index)=>{

html+=`

<tr>

<td>${u.userId}</td>

<td contenteditable
onblur="editUser(${index},'name',this.innerText)">
${u.name}
</td>

<td contenteditable
onblur="editUser(${index},'email',this.innerText)">
${u.email}
</td>

<td contenteditable
onblur="editUser(${index},'phone',this.innerText)">
${u.phone}
</td>

<td contenteditable
onblur="editUser(${index},'college',this.innerText)">
${u.college}
</td>

<td>

<button onclick="deleteUser(${index})">

Delete

</button>

</td>

</tr>

`;

});

document.getElementById("usersTable").innerHTML=html;

}

/* =========================
EDIT USER
========================= */

function editUser(index,key,value){

let users =
JSON.parse(localStorage.getItem("users")) || [];

if(!users[index]) return;

users[index][key]=value.trim();

localStorage.setItem(
"users",
JSON.stringify(users)
);

/* Update current user */

let current =
JSON.parse(localStorage.getItem("currentUser"));

if(current &&
current.userId===users[index].userId){

localStorage.setItem(
"currentUser",
JSON.stringify(users[index])
);

}

alert("User Updated");

}

/* =========================
DELETE USER
========================= */

function deleteUser(index){

let users =
JSON.parse(localStorage.getItem("users")) || [];

let deletedUser =
users[index];

if(!deletedUser) return;

let deletedId =
deletedUser.userId;

/* Remove user */

users.splice(index,1);

/* Remove references */

users.forEach(u=>{

u.connections =
(u.connections||[]).filter(
id=>id!==deletedId
);

u.requests =
(u.requests||[]).filter(
id=>id!==deletedId
);

});

/* Save users */

localStorage.setItem(
"users",
JSON.stringify(users)
);

/* Remove current user */

let current =
JSON.parse(localStorage.getItem("currentUser"));

if(current &&
current.userId===deletedId){

localStorage.removeItem("currentUser");

}

/* Remove notifications */

let notifications =
JSON.parse(localStorage.getItem("notifications")) || [];

notifications =
notifications.filter(n=>

n.to!==deletedId &&
n.from!==deletedId &&
n.sender!==deletedId

);

localStorage.setItem(
"notifications",
JSON.stringify(notifications)
);

/* Remove chats */

let chats =
JSON.parse(localStorage.getItem("chats")) || {};

Object.keys(chats).forEach(room=>{

if(room.includes(deletedId)){

delete chats[room];

}

});

localStorage.setItem(
"chats",
JSON.stringify(chats)
);

/* Remove sessions */

let sessions =
JSON.parse(localStorage.getItem("sessions")) || [];

sessions =
sessions.filter(s=>

s.from!==deletedId &&
s.to!==deletedId

);

localStorage.setItem(
"sessions",
JSON.stringify(sessions)
);

/* Remove requests */

let changeRequests =
JSON.parse(localStorage.getItem("changeRequests")) || [];

changeRequests =
changeRequests.filter(r=>

r.userId!==deletedId

);

localStorage.setItem(
"changeRequests",
JSON.stringify(changeRequests)
);

let adminRequests =
JSON.parse(localStorage.getItem("adminRequests")) || [];

adminRequests =
adminRequests.filter(r=>

r.userId!==deletedId

);

localStorage.setItem(
"adminRequests",
JSON.stringify(adminRequests)
);

loadUsers();
loadRequests();

alert("User Deleted Successfully");

}

/* =========================
LOAD REQUESTS
========================= */

function loadRequests(){

let reqs =
JSON.parse(localStorage.getItem("adminRequests"));

if(!reqs){

reqs =
JSON.parse(localStorage.getItem("changeRequests")) || [];

localStorage.setItem(
"adminRequests",
JSON.stringify(reqs)
);

}

if(reqs.length===0){

document.getElementById("requestsTable").innerHTML=`

<tr>
<td colspan="4">
No Pending Requests
</td>
</tr>

`;

return;

}

let html="";

reqs.forEach((r,index)=>{

html+=`

<tr>

<td>${r.userId}</td>

<td>${r.type}</td>

<td>

<button onclick="approve(${index})">

Approve

</button>

</td>

<td>

<button onclick="reject(${index})">

Reject

</button>

</td>

</tr>

`;

});

document.getElementById("requestsTable").innerHTML=html;

}

/* =========================
APPROVE
========================= */

function approve(index){

let adminRequests =
JSON.parse(localStorage.getItem("adminRequests")) || [];

let changeRequests =
JSON.parse(localStorage.getItem("changeRequests")) || [];

let request =
adminRequests[index];

if(!request) return;

changeRequests =
changeRequests.map(r=>{

if(

r.userId===request.userId &&

r.type===request.type

){

r.approved=true;

}

return r;

});

localStorage.setItem(
"changeRequests",
JSON.stringify(changeRequests)
);

adminRequests.splice(index,1);

localStorage.setItem(
"adminRequests",
JSON.stringify(adminRequests)
);

alert("Request Approved");

loadRequests();

}

/* =========================
REJECT
========================= */

function reject(index){

let adminRequests =
JSON.parse(localStorage.getItem("adminRequests")) || [];

let changeRequests =
JSON.parse(localStorage.getItem("changeRequests")) || [];

let request =
adminRequests[index];

if(!request) return;

changeRequests =
changeRequests.filter(r=>

!(

r.userId===request.userId &&

r.type===request.type

)

);

localStorage.setItem(
"changeRequests",
JSON.stringify(changeRequests)
);

adminRequests.splice(index,1);

localStorage.setItem(
"adminRequests",
JSON.stringify(adminRequests)
);

alert("Request Rejected");

loadRequests();

}

/* =========================
GLOBAL
========================= */

window.loginAdmin = loginAdmin;
window.editUser = editUser;
window.deleteUser = deleteUser;
window.approve = approve;
window.reject = reject;
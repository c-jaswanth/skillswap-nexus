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

/* ===========================
DEFAULT VALUES
=========================== */

user.progress = user.progress || 0;
user.hours = user.hours || 0;
user.logs = user.logs || 0;
user.feedback = user.feedback || "Keep Learning";
user.badges = user.badges || [];
user.xp = user.xp || 0;

/* ===========================
SAVE
=========================== */

function save(){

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
RENDER
=========================== */

function render(){

document.getElementById("progressPercent").innerText =
user.progress + "%";

document.querySelector(".circle").style.background =
`conic-gradient(cyan ${user.progress*3.6}deg,#222 0deg)`;

document.getElementById("hours").innerText =
user.hours + " hrs";

document.getElementById("logs").innerText =
user.logs + " Sessions";

document.getElementById("feedback").innerText =
user.feedback;

/* Milestones */

if(user.progress>=100){

document.getElementById("milestone").innerText =
"🎉 Skill Completed! Certificate Unlocked!";

}
else if(user.progress>=75){

document.getElementById("milestone").innerText =
"🔥 Almost There!";

}
else if(user.progress>=50){

document.getElementById("milestone").innerText =
"⭐ Halfway Completed";

}
else{

document.getElementById("milestone").innerText =
"🚀 Keep Going";

}

save();

}

/* ===========================
UPDATE PROGRESS
=========================== */

function updateProgress(){

let add =
parseInt(
document.getElementById("addProgress").value
) || 0;

let hrs =
parseInt(
document.getElementById("addHours").value
) || 0;

if(add<0 || hrs<0){

alert("Negative values are not allowed.");

return;

}

user.progress =
Math.min(100,user.progress+add);

user.hours += hrs;

user.logs += 1;

/* XP */

user.xp += add * 5;

/* Badge */

if(

user.progress===100 &&

!user.badges.includes("Skill Master")

){

user.badges.push("Skill Master");

}

/* Clear Inputs */

document.getElementById("addProgress").value="";

document.getElementById("addHours").value="";

render();

}

/* ===========================
AUTO REFRESH
=========================== */

window.addEventListener("focus",()=>{

users =
JSON.parse(localStorage.getItem("users")) || [];

current =
JSON.parse(localStorage.getItem("currentUser"));

user =
users.find(u=>u.userId===current.userId);

if(!user){

localStorage.removeItem("currentUser");

window.location.href="account.html";

return;

}

render();

});

/* ===========================
GLOBAL
=========================== */

window.updateProgress = updateProgress;

/* ===========================
START
=========================== */

render();
let current = JSON.parse(localStorage.getItem("currentUser"));

if(!current){
window.location.href="account.html";
}

let users = JSON.parse(localStorage.getItem("users")) || [];

let user = users.find(
u => String(u.userId).toLowerCase() ===
String(current.userId).toLowerCase()
);

if(!user){

localStorage.removeItem("currentUser");

window.location.href="account.html";

throw new Error("User not found");

}
/* DEFAULTS */

user.teach=user.teach||"None";
user.learn=user.learn||"None";
user.connections=user.connections||[];
user.requests=user.requests||[];
user.xp=user.xp||0;
user.progress=user.progress||0;
user.badges=user.badges||[];
user.streak=user.streak||1;

user.online=true;
user.lastSeen=user.lastSeen||"Recently";

/* SAVE */

function saveAll(){

users=users.map(u=>
u.userId===user.userId?user:u
);

localStorage.setItem(
"users",
JSON.stringify(users)
);

localStorage.setItem(
"currentUser",
JSON.stringify(user)
);

}

/* DISPLAY */

document.getElementById("name").innerText =
user.name || "Unknown User";

document.getElementById("userid").innerText =
"ID: " + (user.userId || "Not Available");

document.getElementById("college").innerText =
user.college || "Not Added";

document.getElementById("teach").innerText =
user.teach || "Not Added";

document.getElementById("learn").innerText =
user.learn || "Not Added";

document.getElementById("xp").innerText =
user.xp || 0;
document.getElementById("badges").innerText =
(user.badges && user.badges.length)
? user.badges.join(", ")
: "None";

document.getElementById("streak").innerText=
user.streak+" Days";

document.getElementById("connCount").innerText =
"Connections: " + (user.connections?.length || 0);

if(user.photo){
document.getElementById("photo").src=user.photo;
}

document.getElementById("progressNum").innerText=
user.progress+"%";

document.querySelector(".circle").style.background=
`conic-gradient(cyan ${user.progress*3.6}deg,
magenta ${user.progress*3.6}deg,#222 0deg)`;

/* EDIT */

document.getElementById("editBtn").onclick=()=>{
window.location.href="myaccount.html";
};

/* ACHIEVEMENT POPUP */

function showAchievement(text){

let popup=
document.getElementById(
"achievementPopup"
);

let txt=
document.getElementById(
"achievementText"
);

txt.innerText=text;

popup.style.display="block";

setTimeout(()=>{

popup.style.display="none";

},3000);

}
/* BADGES */

/* BADGES */

if(user.xp>=200 &&
!user.badges.includes("Fast Learner")){

user.badges.push("Fast Learner");

showAchievement(
"🏆 Fast Learner Unlocked"
);

}

if(user.xp>=500 &&
!user.badges.includes("Pro Learner")){

user.badges.push("Pro Learner");

showAchievement(
"🔥 Pro Learner Unlocked"
);

}

if(user.xp>=1000 &&
!user.badges.includes("Skill Master")){

user.badges.push("Skill Master");

showAchievement(
"👑 Skill Master Unlocked"
);

}

if(user.connections.length>=5 &&
!user.badges.includes("Mentor Hero")){

user.badges.push("Mentor Hero");

showAchievement(
"⭐ Mentor Hero Unlocked"
);

}
/* NAV */

function goProgress(){
window.location.href="progress.html";
}

function goCertificate(){
window.location.href="certificate.html";
}

function goRequests(){
window.location.href="requests.html";
}

function goConnections(){
window.location.href="connections.html";
}

function goLeaderboard(){
window.location.href="leaderboard.html";
}

function goSchedule(){
window.location.href="schedule.html";
}

function goNotifications(){
window.location.href="notifications.html";
}

/* LOGOUT */

function logout(){

user.online=false;

user.lastSeen=
new Date().toLocaleString();

saveAll();

localStorage.removeItem("currentUser");

window.location.href="account.html";

}

/* GLOBAL */

window.goProgress=goProgress;
window.goCertificate=goCertificate;
window.goRequests=goRequests;
window.goConnections=goConnections;
window.goLeaderboard=goLeaderboard;
window.goSchedule=goSchedule;
window.goNotifications=goNotifications;
window.logout=logout;

/* START */

/* UPDATE BADGES TEXT */

document.getElementById("badges").innerText=
user.badges.join(", ") || "None";

/* SAVE ALL */

window.editProfile=function(){
window.location.href="myaccount.html";
};

window.logout=logout;
window.goRequests=goRequests;
window.goConnections=goConnections;
window.goProgress=goProgress;
window.goCertificate=goCertificate;
window.goLeaderboard=goLeaderboard;
window.goSchedule=goSchedule;
window.goNotifications=goNotifications;
saveAll();
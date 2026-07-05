/* ===========================
LOAD USER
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
CHECK ELIGIBILITY
=========================== */

if((user.progress || 0) < 100){

document.body.innerHTML=`

<div style="
display:flex;
justify-content:center;
align-items:center;
height:100vh;
font-size:32px;
font-family:Arial;
color:red;
text-align:center;
">

🚫 Complete your skill progress to 100% before downloading your certificate.

</div>

`;

throw new Error("Certificate Locked");

}

/* ===========================
CERTIFICATE DETAILS
=========================== */

document.getElementById("studentName").innerText =
user.name || "Student";

document.getElementById("skillName").innerText =

user.learn ||

user.learnSkills?.[0] ||

"Skill";

document.getElementById("date").innerText =
new Date().toLocaleDateString();

/* ===========================
VERIFY ID
=========================== */

let verifyID =

"SSN-" +

user.userId.toUpperCase() +

"-" +

user.progress +

"-" +

user.xp;

document.getElementById("verify").innerText =
verifyID;

document.getElementById("qr").innerText =
verifyID;

/* ===========================
DOWNLOAD PDF
=========================== */

async function downloadPDF(){

const certificate =
document.getElementById("certificate");

if(!certificate){

alert("Certificate not found.");

return;

}

const canvas =
await html2canvas(certificate);

const imgData =
canvas.toDataURL("image/png");

const { jsPDF } =
window.jspdf;

const pdf =
new jsPDF({

orientation:"landscape",

unit:"mm",

format:"a4"

});

pdf.addImage(

imgData,

"PNG",

10,

10,

277,

190

);

pdf.save(

`${user.name}-SkillSwap-Certificate.pdf`

);

}

/* ===========================
GLOBAL
=========================== */

window.downloadPDF = downloadPDF;
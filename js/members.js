const firstNames = [

"Rahul","Rohan","Arjun","Aditya","Karthik",
"Vikram","Harsha","Sai","Nikhil","Abhishek",
"Anjali","Pooja","Sneha","Keerthi","Divya",
"Priya","Akhila","Meghana","Neha","Swathi"

];

const lastNames=[

"Sharma","Verma","Reddy","Naidu","Patel",
"Rao","Kumar","Singh","Joshi","Mehta"

];

const cities=[

"Hyderabad",
"Vijayawada",
"Bangalore",
"Chennai",
"Mumbai",
"Delhi",
"Pune",
"Kolkata",
"Visakhapatnam",
"Warangal"

];

const allSkills=[

"HTML",
"CSS",
"JavaScript",
"React",
"Angular",
"Vue",
"Node.js",
"Express",
"MongoDB",
"MySQL",
"Python",
"Java",
"C",
"C++",
"C#",
"PHP",
"Go",
"Rust",
"Kotlin",
"Swift",
"Flutter",
"Android",
"IOS",
"AI",
"Machine Learning",
"Deep Learning",
"Prompt Engineering",
"Cyber Security",
"Ethical Hacking",
"Cloud",
"AWS",
"Azure",
"Docker",
"Kubernetes",
"Linux",
"Networking",
"UI/UX",
"Figma",
"Adobe XD",
"Photoshop",
"Illustrator",
"Video Editing",
"Canva",
"Data Science",
"Excel",
"Power BI",
"SQL",
"Blockchain",
"IoT",
"DevOps"

];
const members=[];

for(let i=1;i<=150;i++){

const name=

firstNames[
Math.floor(Math.random()*firstNames.length)
]

+" "+

lastNames[
Math.floor(Math.random()*lastNames.length)
];

const teaching=[];

const learning=[];

while(teaching.length<3){

let s=

allSkills[
Math.floor(Math.random()*allSkills.length)
];

if(!teaching.includes(s))

teaching.push(s);

}

while(learning.length<2){

let s=

allSkills[
Math.floor(Math.random()*allSkills.length)
];

if(

!learning.includes(s)

&&

!teaching.includes(s)

)

learning.push(s);

}

members.push({

id:i,

name:name,

role:

Math.random()>.5?

"Mentor":

"Learner",

location:

cities[
Math.floor(Math.random()*cities.length)
],

status:

Math.random()>.3?

"Online":

"Offline",

xp:

Math.floor(

Math.random()*1000

)+100,

image:

"../assets/default.png",

teaching,

learning,

about:

"Passionate about learning and sharing knowledge with the SkillSwap community."

});

}
function sendNotification(to,title,msg){

let notifications = JSON.parse(
localStorage.getItem("notifications")
) || [];

notifications.push({

to:to,

title:title,

msg:msg,

time:new Date()
.toLocaleString()

});

localStorage.setItem(
"notifications",
JSON.stringify(notifications)
);

}
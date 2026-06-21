
const d=new Date("2026-07-03T20:00:00");
setInterval(()=>{
let days=Math.floor((d-new Date())/(1000*60*60*24));
document.getElementById("countdown").innerHTML=days+" Days To Go";
},1000);

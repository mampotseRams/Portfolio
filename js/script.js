// typing
let i=0;
const text="Software Developer | Frontend Developer | Cloud Developer";

function typing(){
if(i<text.length){
document.getElementById("typing").innerHTML += text.charAt(i);
i++;
setTimeout(typing,50);
}
}
window.onload=typing;

// theme
const toggle=document.getElementById("theme-toggle");

if(localStorage.getItem("theme")==="light"){
document.body.classList.add("light-mode");
toggle.textContent="☀️";
}

toggle.addEventListener("click",()=>{
document.body.classList.toggle("light-mode");
localStorage.setItem("theme",
document.body.classList.contains("light-mode")?"light":"dark");

toggle.textContent=
document.body.classList.contains("light-mode")?"☀️":"🌙";
});

// scroll progress bar
window.onscroll=function(){
let winScroll=document.body.scrollTop || document.documentElement.scrollTop;
let height=document.documentElement.scrollHeight - document.documentElement.clientHeight;
let scrolled=(winScroll/height)*100;
document.getElementById("progress").style.width=scrolled+"%";
}



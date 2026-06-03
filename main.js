/* =====================================
DREX PRO X
MAIN.JS
===================================== */

gsap.registerPlugin(ScrollTrigger);

/* HERO */

gsap.from(".hero h1",{
y:100,
opacity:0,
duration:1.2,
ease:"power4.out"
});

gsap.from(".hero p",{
y:60,
opacity:0,
duration:1,
delay:0.3
});

gsap.from(".hero-buttons",{
y:40,
opacity:0,
duration:1,
delay:0.5
});

gsap.from(".hero-stats div",{
y:50,
opacity:0,
stagger:0.2,
duration:1,
delay:0.8
});

/* PARALLAX HERO IMAGE */

gsap.to(".hero-image",{

y:-150,

scrollTrigger:{
trigger:".hero",
start:"top top",
end:"bottom top",
scrub:true
}

});

/* SECTION TITLES */

gsap.utils.toArray(".section-title").forEach(title=>{

gsap.from(title,{

y:80,
opacity:0,
duration:1,

scrollTrigger:{
trigger:title,
start:"top 80%"
}

});

});

/* CARDS */

gsap.utils.toArray(".card").forEach(card=>{

gsap.from(card,{

y:100,
opacity:0,
duration:1,

scrollTrigger:{
trigger:card,
start:"top 90%"
}

});

});

/* FEATURES */

gsap.utils.toArray(".feature").forEach(feature=>{

gsap.from(feature,{

y:120,
opacity:0,
duration:1.2,

scrollTrigger:{
trigger:feature,
start:"top 80%"
}

});

});

/* INNOVATIONS */

gsap.utils.toArray(".innovation-card").forEach((card,index)=>{

gsap.from(card,{

y:100,
opacity:0,
delay:index*0.1,

scrollTrigger:{
trigger:card,
start:"top 85%"
}

});

});

/* FULL IMAGE */

gsap.from(".full-image",{

scale:0.8,
opacity:0,

scrollTrigger:{
trigger:".full-image",
start:"top 80%"
}

});

/* PHONE */

gsap.from(".phone",{

y:150,
opacity:0,

scrollTrigger:{
trigger:".phone",
start:"top 80%"
}

});

/* CTA */

gsap.from(".cta h2",{

y:100,
opacity:0,

scrollTrigger:{
trigger:".cta",
start:"top 80%"
}

});

/* COUNTERS */

const counters=document.querySelectorAll(".hero-stats h2");

counters.forEach(counter=>{

const updateCounter=()=>{

const target=parseInt(counter.innerText);

const current=+counter.getAttribute("data-count") || 0;

const increment=target/50;

if(current<target){

const value=Math.ceil(current+increment);

counter.setAttribute("data-count",value);

counter.innerText=value;

setTimeout(updateCounter,30);

}else{

counter.innerText=target;

}

};

updateCounter();

});

/* HEADER EFFECT */

window.addEventListener("scroll",()=>{

const header=document.querySelector(".header");

if(window.scrollY>50){

header.style.background="rgba(0,0,0,.85)";
header.style.backdropFilter="blur(30px)";

}else{

header.style.background="rgba(0,0,0,.35)";
header.style.backdropFilter="blur(20px)";

}

});

/* SMOOTH MOUSE PARALLAX */

const hero=document.querySelector(".hero");

hero.addEventListener("mousemove",(e)=>{

const image=document.querySelector(".hero-image");

const x=(window.innerWidth/2-e.clientX)/50;
const y=(window.innerHeight/2-e.clientY)/50;

image.style.transform=
`translate(${x}px,${y}px)`;

});

/* GLOW EFFECT */

const glowCards=document.querySelectorAll(
".card,.innovation-card"
);

glowCards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;
const y=e.clientY-rect.top;

card.style.background=
`radial-gradient(circle at ${x}px ${y}px,
rgba(255,122,0,.20), #111 45%)`;

});

card.addEventListener("mouseleave",()=>{

card.style.background="#111";

});

});

/* PRELOADER */

window.addEventListener("load",()=>{

const loader=document.querySelector(".loader");

if(loader){

gsap.to(loader,{
opacity:0,
duration:1,

onComplete:()=>{

loader.remove();

}

});

}

});

/* APP SCREEN ANIMATION */

const phone=document.querySelector(".phone");

if(phone){

gsap.to(phone,{

y:-20,
repeat:-1,
yoyo:true,
duration:3,
ease:"sine.inOut"

});

}

/* TABLE ANIMATION */

gsap.from("table tr",{

opacity:0,
y:40,
stagger:0.08,

scrollTrigger:{
trigger:"table",
start:"top 80%"
}

});

/* BUTTON EFFECT */

document.querySelectorAll("a").forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

gsap.to(btn,{
scale:1.05,
duration:0.3
});

});

btn.addEventListener("mouseleave",()=>{

gsap.to(btn,{
scale:1,
duration:0.3
});

});

});

/* APPLE STYLE REVEAL */

gsap.utils.toArray("section").forEach(section=>{

gsap.from(section,{

opacity:0.3,

scrollTrigger:{
trigger:section,
start:"top 90%",
end:"top 20%",
scrub:true
}

});

});

/* END */

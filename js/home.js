// ===============================================
// FITTRACK HOME JAVASCRIPT
// ===============================================

document.addEventListener("DOMContentLoaded", () => {

initMobileMenu();
initNavbarScroll();
initRevealAnimations();
initCounters();
initCardHover();

});

// ===============================================
// MOBILE MENU
// ===============================================

function initMobileMenu(){

const menuButton = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if(!menuButton || !navLinks) return;

menuButton.addEventListener("click", () =>{

navLinks.classList.toggle("mobile-open");

const icon = menuButton.querySelector("i");

if(navLinks.classList.contains("mobile-open")){
icon.classList.remove("fa-bars");
icon.classList.add("fa-xmark");
}else{
icon.classList.remove("fa-xmark");
icon.classList.add("fa-bars");
}

});

}

// ===============================================
// NAVBAR SCROLL EFFECT
// ===============================================

function initNavbarScroll(){

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", ()=>{

if(window.scrollY > 40){

navbar.style.background = "rgba(13,13,16,.88)";
navbar.style.backdropFilter = "blur(18px)";
navbar.style.borderRadius = "18px";
navbar.style.padding = "0 25px";
navbar.style.boxShadow = "0 15px 35px rgba(0,0,0,.35)";

}else{

navbar.style.background = "transparent";
navbar.style.backdropFilter = "none";
navbar.style.borderRadius = "0";
navbar.style.padding = "0";
navbar.style.boxShadow = "none";

}

});

}

// ===============================================
// REVEAL ON SCROLL
// ===============================================

function initRevealAnimations(){

const elements = document.querySelectorAll(
".workout-card, .stat, .dashboard-preview, .cta"
);

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity = "1";
entry.target.style.transform = "translateY(0)";
observer.unobserve(entry.target);

}

});

},{
threshold:0.15
});

elements.forEach(element=>{

element.style.opacity = "0";
element.style.transform = "translateY(40px)";
element.style.transition = "all .7s ease";

observer.observe(element);

});

}

// ===============================================
// HERO COUNTERS
// ===============================================

function initCounters(){

const stats = document.querySelectorAll(".stat h2");

stats.forEach(counter=>{

const text = counter.textContent;

if(text === "∞" || text === "24/7")
return;

const target = parseInt(text);

let current = 0;

const speed = 25;

const timer = setInterval(()=>{

current++;

counter.textContent = current + "%";

if(current >= target){

clearInterval(timer);

counter.textContent = text;

}

},speed);

});

}

// ===============================================
// CARD HOVER EFFECT
// ===============================================

function initCardHover(){

const cards = document.querySelectorAll(".workout-card");

cards.forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect = card.getBoundingClientRect();

const x = e.clientX - rect.left;
const y = e.clientY - rect.top;

card.style.setProperty("--mouse-x",`${x}px`);
card.style.setProperty("--mouse-y",`${y}px`);

});

});

}

// ===============================================
// SMOOTH SCROLL (future buttons)
// ===============================================

document.querySelectorAll("a[href^='#']").forEach(anchor=>{

anchor.addEventListener("click",(e)=>{

const target = document.querySelector(anchor.getAttribute("href"));

if(!target) return;

e.preventDefault();

target.scrollIntoView({

behavior:"smooth",
block:"start"

});

});

});


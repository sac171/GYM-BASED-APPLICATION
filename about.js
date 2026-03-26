
let hamburger = document.getElementById("hamburger");
let navLinks = document.getElementById("navLinks");


// ===== Toggle Menu =====

hamburger.addEventListener("click", function(){

    navLinks.classList.toggle("active");

});

window.addEventListener("DOMContentLoaded", () => {
    const heroDesc = document.querySelector(".hero-desc");
    const text = heroDesc.textContent;
    heroDesc.textContent = ""; // Clear initially

    let index = 0;

    function typeWriter() {
        if (index < text.length) {
            heroDesc.textContent += text.charAt(index);
            index++;
            setTimeout(typeWriter, 20); // typing speed in ms
        }
    }

    typeWriter();
});

// ===== Button Click Interaction =====

let joinBtn = document.querySelector(".btn-primary");

joinBtn.addEventListener("click", function(){

    alert("Welcome! Membership page coming soon.");

});











// Typing text on image
const text = "STRONG BODY • STRONG MIND • PUSH YOUR LIMITS";
const typingText = document.querySelector(".typing-text");
let index = 0;

function type() {
  if(index < text.length){
    typingText.textContent += text.charAt(index);
    index++;
    setTimeout(type, 100);
  }
}

window.addEventListener("load", type);











// ================= FADE ON LOAD =================

const fadeElements = document.querySelectorAll(".fade-up");

window.addEventListener("load", () => {
    fadeElements.forEach(el => {
        el.classList.add("show");
    });

    startTyping();
});






// PARALLAX EFFECT ON IMAGE

const image = document.querySelector(".about-image img");

document.addEventListener("mousemove", (e) => {
    let x = (window.innerWidth / 2 - e.pageX) / 30;
    let y = (window.innerHeight / 2 - e.pageY) / 30;

    image.style.transform = `translate(${x}px, ${y}px)`;
});

// SCROLL FADE-IN (OPTIONAL EXTRA)

const content = document.querySelector(".about-content");

window.addEventListener("scroll", () => {
    let pos = content.getBoundingClientRect().top;
    let screen = window.innerHeight;

    if (pos < screen - 100) {
        content.style.opacity = "1";
        content.style.transform = "translateX(0)";
    }
}); 
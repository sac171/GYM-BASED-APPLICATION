// ===== Select Elements =====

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



// card click animation

let cards = document.querySelectorAll(".intro-card");

cards.forEach(card => {

    card.addEventListener("click", function(){

        this.classList.add("active");

    });

});


// Select all card titles and card descriptions
const texts = document.querySelectorAll(".intro-card h3, .intro-card p");

// Store the original text and clear it
texts.forEach(text => {
    text.dataset.fullText = text.textContent; // save original text
    text.textContent = ""; // clear text for typing effect
});

let animationStarted = false; // to make sure animation runs only once

// Function to type text letter by letter
function typeText(element, speed = 40) {

    const fullText = element.dataset.fullText; // get saved text
    let index = 0;

    function typing() {
        if (index < fullText.length) {
            element.textContent += fullText.charAt(index);
            index++;
            setTimeout(typing, speed);
        }
    }

    typing();
}

// Select all program images
const programImages = document.querySelectorAll(".program-img");

programImages.forEach(imgBox => {

    const blindsContainer = imgBox.querySelector(".blinds");

    const totalBlinds = 10; // number of strips

    // create blind strips dynamically
    for(let i = 0; i < totalBlinds; i++){

        const blind = document.createElement("div");
        blind.classList.add("blind");

        // delay each strip slightly
        blind.style.animationDelay = `${i * 0.1}s`;

        blindsContainer.appendChild(blind);
    }

});






/* ================= CARD ENTRY ANIMATION ================= */

let cardss = document.querySelectorAll(".price-card");

function revealCards(){

    let trigger = window.innerHeight * 0.75;

    cardss.forEach(card => {

        let top = card.getBoundingClientRect().top;

        if(top < trigger){

            card.classList.add("show");

        }

    });

}

window.addEventListener("scroll", revealCards);



/* ================= TYPING ANIMATION ================= */

let typingElements = document.querySelectorAll(".typing");

typingElements.forEach(el => {

    let text = el.getAttribute("data-text");
    let index = 0;

    function type(){

        if(index < text.length){

            el.textContent += text.charAt(index);
            index++;
            setTimeout(type, 40);

        }

    }

    type();

});






// Scroll reveal animation

const cardsss = document.querySelectorAll(".transform-card");

window.addEventListener("scroll", () => {

    const trigger = window.innerHeight * 0.85;

    cardsss.forEach(card => {

        const cardTop = card.getBoundingClientRect().top;

        if(cardTop < trigger){

            card.classList.add("show");

        }

    });

});







// ================= TYPING ANIMATION =================

const text = "Train Hard. Stay Strong. Never Quit.";
const typingElement = document.getElementById("typing-text");

let index = 0;

function typeText(){

    if(index < text.length){

        typingElement.textContent += text.charAt(index);
        index++;

        setTimeout(typeText, 60);

    }

}

typeText();








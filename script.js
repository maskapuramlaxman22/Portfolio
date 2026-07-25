// =========================
// Mobile Menu Toggle
// =========================

const menu = document.querySelector(".menu");
const nav = document.querySelector("nav");

menu.addEventListener("click", () => {
    nav.classList.toggle("show");
});

// =========================
// Sticky Header
// =========================

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if(window.scrollY > 50){
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,.3)";
    }else{
        header.style.boxShadow = "none";
    }

});

// =========================
// Active Navigation
// =========================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop = section.offsetTop-150;

        if(pageYOffset >= sectionTop){
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href")=="#"+current){
            link.classList.add("active");
        }

    });

});

// =========================
// Scroll Reveal
// =========================

const revealElements = document.querySelectorAll(
".hero-content,.hero-image,.about-container,.skill-card,.project-card,form"
);

function reveal(){

    revealElements.forEach(el=>{

        const windowHeight = window.innerHeight;

        const revealTop = el.getBoundingClientRect().top;

        if(revealTop < windowHeight-100){

            el.classList.add("show");

        }

    });

}

window.addEventListener("scroll",reveal);

reveal();

// =========================
// Typing Animation
// =========================

const text = "Frontend Developer";

let index = 0;

const heading = document.querySelector(".hero-content h2");

heading.innerHTML = "";

function typing(){

    if(index < text.length){

        heading.innerHTML += text.charAt(index);

        index++;

        setTimeout(typing,120);

    }

}

typing();

// =========================
// Scroll To Top Button
// =========================

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.className = "top-btn";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

    if(window.scrollY>400){

        topBtn.style.display="block";

    }

    else{

        topBtn.style.display="none";

    }

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});
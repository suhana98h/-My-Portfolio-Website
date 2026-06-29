// ==========================
// Typing Animation
// ==========================

const words = [
    "Software Engineer",
    "Web Developer",
    "Frontend Developer",
    "Java Programmer",
    "BCA Student"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

function typeEffect(){

    if(!typing) return;

    let currentWord = words[wordIndex];

    if(!deleting){

        typing.textContent = currentWord.substring(0,charIndex++);
    }

    else{

        typing.textContent = currentWord.substring(0,charIndex--);
    }

    let speed = deleting ? 60 : 120;

    if(!deleting && charIndex === currentWord.length + 1){

        deleting = true;

        speed = 1800;

    }

    if(deleting && charIndex === 0){

        deleting = false;

        wordIndex++;

        if(wordIndex === words.length){

            wordIndex = 0;

        }

    }

    setTimeout(typeEffect,speed);

}

typeEffect();

//=========================
// Back To Top
//=========================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", function () {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});
/*==========================
Typing Animation
==========================*/

const text = [
    "Software Engineer",
    "Web Developer",
    "Digital Marketer",
    "BCA Student"
];

let index = 0;
let charIndex = 0;
let currentText = "";
let isDeleting = false;

function typeEffect() {

    const typing = document.getElementById("typing");

    if (!typing) return;

    if (!isDeleting) {

        currentText = text[index].substring(0, charIndex++);
        typing.textContent = currentText;

        if (charIndex > text[index].length) {
            isDeleting = true;
            setTimeout(typeEffect, 1200);
            return;
        }

    } else {

        currentText = text[index].substring(0, charIndex--);
        typing.textContent = currentText;

        if (charIndex < 0) {
            isDeleting = false;
            index = (index + 1) % text.length;
        }

    }

    setTimeout(typeEffect, isDeleting ? 50 : 100);

}

typeEffect();

function openModal(service){

    let title="";
    let text="";

    if(service=="web"){

        title="Web Development";

        text="I build modern, responsive, fast and user-friendly websites using HTML, CSS, JavaScript and the latest technologies.";

    }

    document.getElementById("modalTitle").innerHTML=title;
    document.getElementById("modalText").innerHTML=text;

    document.getElementById("serviceModal").style.display="block";

}

function closeModal(){

    document.getElementById("serviceModal").style.display="none";

}
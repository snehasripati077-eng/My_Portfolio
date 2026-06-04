// Welcome Button

document
.getElementById("welcomeBtn")
.addEventListener("click", function(){

    alert("Welcome to My Portfolio!");

});

// Typing Effect

const text =
"MCA Student | Web Developer | Learner";

let index = 0;

function typeText(){

    if(index < text.length){

        document
        .getElementById("typing")
        .innerHTML += text.charAt(index);

        index++;

        setTimeout(typeText,100);
    }

}

typeText();

// Contact Form

document
.getElementById("contactForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    alert(
    "Thank you! Your message has been submitted."
    );

    this.reset();

});

// Dark Mode

document
.getElementById("darkMode")
.addEventListener("click", ()=>{

    document.body.classList.toggle("dark");

});

// Scroll Animation

window.addEventListener("scroll", ()=>{

    const sections =
    document.querySelectorAll(".section");

    sections.forEach(section=>{

        const position =
        section.getBoundingClientRect().top;

        if(position < window.innerHeight-100){

            section.classList.add("show");

        }

    });

});
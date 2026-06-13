// ============================
// LOADER
// ============================

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.style.display = "none";
    }, 500);
});


// ============================
// DARK MODE
// ============================

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        themeToggle.textContent = "☀️";
    }
    else{
        themeToggle.textContent = "🌙";
    }
});

// ============================
// HAMBURGER MENU
// ============================

const hamburger =
document.querySelector(".hamburger");

const navLinks =
document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {

    navLinks.classList.toggle("active");  

});


// ============================
// CLOSE MENU AFTER CLICK
// ============================

document
.querySelectorAll(".nav-links a")
.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});


// ============================
// SCROLL TO TOP BUTTON
// ============================

const topBtn =
document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){

        topBtn.style.display = "block";
    }
    else{
        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
});


// ============================
// MENU SEARCH FILTER
// ============================

const searchInput =

document.getElementById("search");

const cards =
document.querySelectorAll(".card");

searchInput.addEventListener("keyup", () => {

    const searchValue =
    searchInput.value.toLowerCase();

    cards.forEach(card => {

        const text =
        card.innerText.toLowerCase();

        if(text.includes(searchValue)){

            card.style.display = "";

        }
        else{

            card.style.display = "none";

        }

    });

});


// ============================
// CONTACT FORM VALIDATION
// ============================

const form =
document.getElementById("contactForm");

form.addEventListener("submit", (e) => {

    e.preventDefault();

    const name =
    form.querySelector('input[type="text"]');

    const email =
    form.querySelector('input[type="email"]');

    const message =
    form.querySelector("textarea");

    if(
        name.value.trim() === "" ||
        email.value.trim() === "" ||
        message.value.trim() === ""
    ){

        alert("Please fill all fields.");

        return;

    }

    alert("Message Sent Successfully!");

    form.reset();

});


// ============================
// ACTIVE NAVIGATION LINKS
// ============================

const sections =
document.querySelectorAll("section");

const navItems =
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
        section.offsetTop - 120;

        const sectionHeight =
        section.clientHeight;

        if(
            pageYOffset >= sectionTop
        ){
            current =
            section.getAttribute("id");
        }

    });

    navItems.forEach(link => {

        link.classList.remove("active-link");

        if(
            link.getAttribute("href")
            === "#" + current
        ){

            link.classList.add("active-link");

        }

    });

});


// ============================
// FADE-IN ANIMATION
// ============================

const observer =
new IntersectionObserver(

(entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},
{
    threshold:0.2
}

);

document
.querySelectorAll(
".card, .review, .about-card"
)
.forEach(el => {

    el.classList.add("hidden");

    observer.observe(el);

});


// ============================
// HERO BUTTONS
// ============================

document
.querySelector(".primary-btn")
.addEventListener("click", () => {

document
.getElementById("contact")
.scrollIntoView({
behavior:"smooth"
});

});

document
.querySelector(".secondary-btn")
.addEventListener("click", () => {

document
.getElementById("menu")
.scrollIntoView({
behavior:"smooth"
});

});

// ============================
// SAVE THEME IN LOCAL STORAGE
// ============================

if(localStorage.getItem("theme")=== "dark"){

    document.body.classList.add("dark");

    themeToggle.textContent = "☀️";

}

themeToggle.addEventListener("click", () => {

    if(
        document.body.classList.contains("dark")
    ){
       localStorage.setItem("theme","dark");
    }
    else{
        localStorage.setItem("theme","light");
    }
});


// ============================
// CONSOLE MESSAGE
// ============================

console.log(
"🚀 Tasty Bites Restaurant Loaded Successfully"
);
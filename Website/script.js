document.addEventListener("DOMContentLoaded", () => {

    console.log("JavaScript Loaded Successfully!");
});
// Mobile Menu

console.log("JavaScript Loaded Successfully!");
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    menuBtn.innerHTML = navLinks.classList.contains("active") ?
        '<i class="fa-solid fa-xmark"></i>' :
        '<i class="fa-solid fa-bars"></i>';
});


// Sticky Navbar


const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {
        navbar.classList.add("sticky");
    } else {
        navbar.classList.remove("sticky");
    }

});


// Smooth Scroll


document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

        navLinks.classList.remove("active");

    });

});


// Active Navigation


const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 150;
        const height = section.offsetHeight;

        if (pageYOffset >= top) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


// Counter Animation


const counters = document.querySelectorAll(".stat-box h2");

const runCounter = () => {

    counters.forEach(counter => {

        const target = parseInt(counter.innerText);

        let count = 0;

        const update = () => {

            count += Math.ceil(target / 80);

            if (count < target) {

                counter.innerText = count + "+";

                requestAnimationFrame(update);

            } else {

                counter.innerText = target + "+";

            }

        }

        update();

    });

}

let started = false;

window.addEventListener("scroll", () => {

    const stats = document.querySelector(".stats");

    if (!started && window.scrollY > stats.offsetTop - 500) {

        runCounter();
        started = true;

    }

});


// Portfolio Image Popup


document.querySelectorAll(".portfolio img").forEach(img => {

    img.addEventListener("click", () => {

        const popup = document.createElement("div");

        popup.style.position = "fixed";
        popup.style.left = "0";
        popup.style.top = "0";
        popup.style.width = "100%";
        popup.style.height = "100%";
        popup.style.background = "rgba(0,0,0,.9)";
        popup.style.display = "flex";
        popup.style.justifyContent = "center";
        popup.style.alignItems = "center";
        popup.style.cursor = "zoom-out";
        popup.style.zIndex = "99999";

        const image = document.createElement("img");

        image.src = img.src;
        image.style.maxWidth = "90%";
        image.style.maxHeight = "90%";
        image.style.borderRadius = "15px";

        popup.appendChild(image);

        document.body.appendChild(popup);

        popup.onclick = () => popup.remove();

    });

});


// Contact Form Validation


const form = document.querySelector("form");

if (form) {
    form.addEventListener("submit", (e) => {

        e.preventDefault();

        const inputs = form.querySelectorAll("input, textarea");

        let valid = true;

        inputs.forEach(input => {

            if (input.value.trim() === "") {

                valid = false;
                input.style.border = "2px solid red";

            } else {

                input.style.border = "2px solid #0d6efd";

            }

        });

        if (valid) {

            alert("Message Sent Successfully!");

            form.reset();

        }

    });
}


// Back To Top


const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

    topBtn.style.display = window.scrollY > 500 ? "flex" : "none";

});

topBtn.onclick = () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

};


// Scroll Progress Bar


const progress = document.createElement("div");

progress.id = "progress";

document.body.appendChild(progress);

window.addEventListener("scroll", () => {

    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;

    const percent = (window.scrollY / height) * 100;

    progress.style.width = percent + "%";

});
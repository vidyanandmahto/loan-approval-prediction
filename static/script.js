/*=====================================
 Loan Approval Prediction
 JavaScript
======================================*/

/*=============================
 Navbar Shadow on Scroll
=============================*/

window.addEventListener("scroll", function () {

    const nav = document.querySelector("nav");

    if (window.scrollY > 30) {

        nav.style.boxShadow = "0 5px 20px rgba(0,0,0,.25)";

    }

    else {

        nav.style.boxShadow = "0 2px 12px rgba(0,0,0,.12)";

    }

});

/*=============================
 Smooth Scroll
=============================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

/*=============================
 Button Click Animation
=============================*/

document.querySelectorAll(".btn,.btn-secondary").forEach(button => {

    button.addEventListener("click", function () {

        this.style.transform = "scale(.95)";

        setTimeout(() => {

            this.style.transform = "";

        }, 150);

    });

});

/*=============================
 Fade Animation
=============================*/

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("fade");

        }

    });

});

document.querySelectorAll(

".card,.feature-card,.workflow-card,.about-card,.benefit-card,.tech-card,.faq-card,.social-card,.info-card"

).forEach(el => observer.observe(el));

/*=============================
 Counter Animation
=============================*/

const counters = document.querySelectorAll(".card h2");

counters.forEach(counter => {

    let value = counter.innerText;

    let number = parseInt(value);

    if (isNaN(number)) return;

    let start = 0;

    let speed = Math.ceil(number / 50);

    function update() {

        start += speed;

        if (start >= number) {

            counter.innerText = value;

        }

        else {

            counter.innerText = start;

            requestAnimationFrame(update);

        }

    }

    update();

});

/*=============================
 Form Validation
=============================*/

const form = document.querySelector(".predict-form");

if (form) {

    form.addEventListener("submit", function (e) {

        const inputs = form.querySelectorAll("input");

        let valid = true;

        inputs.forEach(input => {

            if (input.value.trim() === "") {

                valid = false;

                input.style.border = "2px solid red";

            }

            else {

                input.style.border = "1px solid #ccc";

            }

        });

        if (!valid) {

            e.preventDefault();

            alert("Please fill all fields.");

        }

    });

}

/*=============================
 Loading Effect
=============================*/

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});

/*=============================
 Current Year in Footer
=============================*/

const year = document.getElementById("year");

if (year) {

    year.innerHTML = new Date().getFullYear();

}

/*=============================
 Back to Top Button
=============================*/

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.className = "btn";

topBtn.style.position = "fixed";
topBtn.style.right = "20px";
topBtn.style.bottom = "20px";
topBtn.style.display = "none";
topBtn.style.zIndex = "999";

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    }

    else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

/*=============================
 Console Message
=============================*/

console.log("Loan Approval Prediction System Loaded Successfully");
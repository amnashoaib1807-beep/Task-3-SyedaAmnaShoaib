// =============================
// DARK MODE TOGGLE
// =============================

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    localStorage.setItem("darkMode", isDark);

});

if (localStorage.getItem("darkMode") === "true") {
setTimeout(() => {
    document.body.classList.add("dark");

},50);
}

// =============================
// HERO BUTTON
// =============================

const exploreBtn = document.getElementById("exploreBtn");

if (exploreBtn) {

    exploreBtn.addEventListener("click", () => {

        document
            .getElementById("packages")
            .scrollIntoView({
                behavior: "smooth"
            });

    });

}

// =============================
// DYNAMIC TOUR PACKAGES
// =============================

const packages = [

    {
        title: "Paris Luxury Tour",
        category: "honeymoon",
        image: "paris2.jpg",
        days: "7 Days",
        price: "$1800"
    },

    {
        title: "Turkey Adventure",
        category: "adventure",
        image: "turkey2.jpg",
        days: "8 Days",
        price: "$1500"
    },

    {
        title: "Dubai Family Trip",
        category: "family",
        image: "dubai2.jpg",
        days: "5 Days",
        price: "$1200"
    },

    {
        title: "Switzerland Escape",
        category: "honeymoon",
        image: "switzerland.jpg",
        days: "10 Days",
        price: "$2500"
    },

    {
        title: "Maldives Retreat",
        category: "honeymoon",
        image: "maldives.jpg",
        days: "6 Days",
        price: "$2200"
    },

    {
        title: "Thailand Explorer",
        category: "adventure",
        image: "thiland.jpg",
        days: "7 Days",
        price: "$1400"
    }

];

const packageContainer =
document.getElementById("packageContainer");

function displayPackages(data) {

    if (!packageContainer) return;

    packageContainer.innerHTML = "";

    data.forEach(pkg => {

        packageContainer.innerHTML += `

        <div class="package-card">

            <img src="${pkg.image}" alt="${pkg.title}">

            <div class="package-info">

                <h3>${pkg.title}</h3>

                <p>${pkg.days}</p>

                <p class="price">${pkg.price}</p>

                <button class="book-btn" onclick="goToBooking()">
                    Book Now
                </button>

            </div>

        </div>

        `;

    });

}

displayPackages(packages);

// =============================
// FILTER BUTTONS
// =============================

const filterBtns =
document.querySelectorAll(".filter-btn");

filterBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        document
            .querySelector(".filter-btn.active")
            .classList
            .remove("active");

        btn.classList.add("active");

        const category =
        btn.dataset.category;

        if (category === "all") {

            displayPackages(packages);

        } else {

            const filtered =
            packages.filter(pkg =>
                pkg.category === category
            );

            displayPackages(filtered);

        }

    });

});

// =============================
// TRAVEL COST CALCULATOR
// =============================

const calculateBtn =
document.getElementById("calculateBtn");

if (calculateBtn) {

    calculateBtn.addEventListener("click", () => {

        const travelers =
        Number(
            document.getElementById(
                "travelersInput"
            ).value
        );

        const days =
        Number(
            document.getElementById(
                "daysInput"
            ).value
        );

        if (!travelers || !days) {

            alert(
                "Please enter travelers and days."
            );

            return;
        }

        const total =
        travelers * days * 120;

        document.getElementById(
            "totalCost"
        ).innerText =
        `Estimated Cost: $${total}`;

    });

}

// =============================
// FAQ ACCORDION
// =============================

const faqQuestions =
document.querySelectorAll(
    ".faq-question"
);

faqQuestions.forEach(question => {

    question.addEventListener("click", () => {

        const answer =
        question.nextElementSibling;

        if (
            answer.style.display === "block"
        ) {

            answer.style.display = "none";

        } else {

            answer.style.display = "block";

        }

    });

});

// =============================
// TESTIMONIAL SLIDER
// =============================

const testimonials =
document.querySelectorAll(
    ".testimonial"
);

let currentSlide = 0;

function showTestimonial() {

    testimonials.forEach(item => {

        item.classList.remove("active");

    });

    testimonials[currentSlide]
    .classList.add("active");

    currentSlide++;

    if (
        currentSlide >=
        testimonials.length
    ) {

        currentSlide = 0;

    }

}

if (testimonials.length > 0) {

    setInterval(
        showTestimonial,
        3000
    );

}

// =============================
// BOOKING FORM
// =============================

const bookingForm =
document.getElementById(
    "bookingForm"
);

if (bookingForm) {

    bookingForm.addEventListener(
        "submit",
        function (e) {

            e.preventDefault();

            const name =
            document.getElementById(
                "name"
            ).value;

            const email =
            document.getElementById(
                "email"
            ).value;

            const destination =
            document.getElementById(
                "destination"
            ).value;

            if (
                name === "" ||
                email === "" ||
                destination === ""
            ) {

                alert(
                    "Please fill all fields."
                );

                return;

            }

            document.getElementById(
                "bookingMessage"
            ).innerText =
            `Thank you ${name}! Your booking request for ${destination} has been submitted.`;

            bookingForm.reset();

        }
    );

}

// =============================
// NEWSLETTER
// =============================

const subscribeBtn =
document.getElementById(
    "subscribeBtn"
);

if (subscribeBtn) {

    subscribeBtn.addEventListener(
        "click",
        () => {

            const email =
            document.getElementById(
                "newsletterEmail"
            ).value;

            if (
                email.trim() === ""
            ) {

                alert(
                    "Please enter email."
                );

                return;

            }

            localStorage.setItem(
                "subscriber",
                email
            );

            document.getElementById(
                "subscribeMessage"
            ).innerText =
            "Successfully Subscribed!";

            document.getElementById(
                "newsletterEmail"
            ).value = "";

        }
    );

}

// =============================
// COUNTER ANIMATION
// =============================

function animateCounter(
    id,
    target
) {

    let count = 0;

    const speed = target / 100;

    const update = () => {

        count += speed;

        if (count < target) {

            document.getElementById(
                id
            ).innerText =
            Math.floor(count);

            requestAnimationFrame(
                update
            );

        } else {

            document.getElementById(
                id
            ).innerText = target;

        }

    };

    update();

}

animateCounter(
    "travellers",
    5000
);

animateCounter(
    "countries",
    75
);

animateCounter(
    "tours",
    1200
);

animateCounter(
    "rating",
    5
);

// =============================
// WELCOME MESSAGE
// =============================

window.addEventListener(
    "load",
    () => {

        console.log(
            "Welcome to Wander Vista!"
        );

    }
); 
function goToBooking() {

    const bookingSection =
    document.getElementById("booking");
    bookingSection.scrollIntoView({
            behavior: "smooth"
        });
    }

    const hamburger =
document.getElementById("hamburger");

const navbar =
document.getElementById("navbar");

hamburger.addEventListener("click", () => {

    navbar.classList.toggle("active");

});
document
.querySelectorAll(".nav-links a")
.forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

    });

});
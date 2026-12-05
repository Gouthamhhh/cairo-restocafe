// Wait for HTML document to fully load before running DOM scripts (Module 7.4)
document.addEventListener("DOMContentLoaded", function () {

    // 1. Mobile Hamburger Menu Toggle (Module 7.2 & 7.3)
    const menuToggle = document.getElementById("menu-toggle");
    const mainNav = document.getElementById("main-nav");

    if (menuToggle && mainNav) {
        menuToggle.addEventListener("click", function () {
            mainNav.classList.toggle("open");
        });
    }

    // 2. Interactive Menu Category Filter on menu.html (Module 6.6 & 7.2 - 7.4)
    const filterButtons = document.querySelectorAll(".filter-btn");
    const menuCards = document.querySelectorAll(".menu-category-card");

    if (filterButtons.length > 0 && menuCards.length > 0) {
        for (let i = 0; i < filterButtons.length; i++) {
            filterButtons[i].addEventListener("click", function (e) {
                const selectedCategory = e.currentTarget.getAttribute("data-category");

                // Remove active highlight from all buttons, then highlight clicked button
                for (let j = 0; j < filterButtons.length; j++) {
                    filterButtons[j].classList.remove("active");
                }
                e.currentTarget.classList.add("active");

                // Show matching menu categories and hide others
                for (let k = 0; k < menuCards.length; k++) {
                    const cardCategory = menuCards[k].getAttribute("data-category");
                    if (selectedCategory === "all" || cardCategory === selectedCategory) {
                        menuCards[k].classList.remove("hidden-item");
                    } else {
                        menuCards[k].classList.add("hidden-item");
                    }
                }
            });
        }
    }

    // 3. Reservation & Inquiry Form Confirmation Message on contact.html (Module 7.3)
    const contactForm = document.getElementById("contact-form");
    const formFeedback = document.getElementById("form-feedback");

    if (contactForm && formFeedback) {
        contactForm.addEventListener("submit", function () {
            const guestName = document.getElementById("guest-name").value.trim();
            const guestCount = document.getElementById("guest-count").value;

            formFeedback.textContent = "Thank you, " + guestName + "! Opening your mail app to send your request for " + guestCount + " guest(s) to CAIRO Restocafe.";
            formFeedback.classList.add("success");
        });
    }
});
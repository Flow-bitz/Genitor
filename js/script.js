
// ============================
// MOBILE NAVIGATION
// ============================

const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

// Open and close menu
menuToggle.addEventListener("click", function () {

    nav.classList.toggle("active");

    // Update accessibility state
    const isOpen = nav.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    // Change menu icon
    menuToggle.innerHTML = isOpen ? "&times;" : "☰";

});


// Close menu after clicking a navigation link
const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        nav.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.innerHTML = "☰";

    });

});


// Close menu when clicking outside it
document.addEventListener("click", function (event) {

    const clickedInsideNav = nav.contains(event.target);
    const clickedMenuButton = menuToggle.contains(event.target);

    if (!clickedInsideNav && !clickedMenuButton) {

        nav.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.innerHTML = "☰";

    }

});

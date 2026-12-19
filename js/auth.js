
// ========================================
// GENITOR AUTHENTICATION
// ========================================

// GET AUTHENTICATION ELEMENTS

const authTabs = document.querySelectorAll(".auth-tab");
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const authHeading = document.querySelector(".auth-heading h2");
const authDescription = document.querySelector(".auth-heading p");
const authSwitchText = document.querySelector(".auth-switch-text");


// ========================================
// BOOKING REDIRECT INFORMATION
// ========================================

const urlParams = new URLSearchParams(window.location.search);

const nextPage = urlParams.get("next");
const requestedService = urlParams.get("service");

const bookingIntent = nextPage === "book-service.html";

const allowedServices = [
    "Plumbing",
    "Electrical Services",
    "Cleaning",
    "Carpentry",
    "Laundry",
    "Painting"
];

const selectedService = allowedServices.includes(requestedService)
    ? requestedService
    : "";


// ========================================
// SWITCH BETWEEN LOGIN AND REGISTER
// ========================================

function showAuthForm(formType) {

    if (formType === "register") {

        loginForm.hidden = true;
        registerForm.hidden = false;

        authTabs[0].classList.remove("active");
        authTabs[1].classList.add("active");

        authHeading.textContent = "Create Your Account";
        authDescription.textContent =
            "Join Genitor and get started today.";

        authSwitchText.innerHTML =
            'Already have an account? <a href="#" data-auth="login">Login</a>';

    } else {

        registerForm.hidden = true;
        loginForm.hidden = false;

        authTabs[1].classList.remove("active");
        authTabs[0].classList.add("active");

        authHeading.textContent = "Welcome Back!";
        authDescription.textContent =
            "Access your Genitor account below.";

        authSwitchText.innerHTML =
            'Don\'t have an account? <a href="#" data-auth="register">Create Account</a>';
    }
}


// TAB BUTTON EVENTS

authTabs.forEach(function(tab, index) {

    tab.addEventListener("click", function() {

        if (index === 0) {
            showAuthForm("login");
        } else {
            showAuthForm("register");
        }

    });

});


// SWITCH USING THE TEXT LINK BELOW THE FORM

authSwitchText.addEventListener("click", function(event) {

    const link = event.target.closest("a[data-auth]");

    if (!link) return;

    event.preventDefault();

    showAuthForm(link.dataset.auth);

});


// ========================================
// PROFESSIONAL REGISTRATION FIELDS
// ========================================

const registerRole = document.getElementById("register-role");
const professionalFields = document.getElementById("professional-fields");

const serviceCategory = document.getElementById("service-category");
const experience = document.getElementById("experience");
const serviceLocation = document.getElementById("service-location");

function updateRegistrationFields() {

    const isProfessional = registerRole.value === "professional";

    professionalFields.hidden = !isProfessional;

    serviceCategory.required = isProfessional;
    experience.required = isProfessional;
    serviceLocation.required = isProfessional;
}

registerRole.addEventListener("change", updateRegistrationFields);

updateRegistrationFields();


// ========================================
// REDIRECT AFTER DEMO AUTHENTICATION
// ========================================

function completeDemoAuthentication(role) {

    // Only customers can proceed with a service booking.

    if (bookingIntent && role !== "customer") {

        alert("Please log in or register as a customer to book a service.");

        return;
    }

    // Temporary frontend demonstration.
    // Real authentication will be implemented with the backend.

    sessionStorage.setItem("genitorDemoLoggedIn", "true");
    sessionStorage.setItem("genitorDemoRole", role);

    // Redirect customers to their selected booking.

    if (bookingIntent && role === "customer") {

        let destination = "book-service.html";

        if (selectedService) {
            destination += "?service=" + encodeURIComponent(selectedService);
        }

        window.location.href = destination;

        return;
    }

    // Normal dashboard redirection.

    if (role === "customer") {
        window.location.href = "customer-dashboard.html";
    } else if (role === "professional") {
        window.location.href = "professional-dashboard.html";
    }
}


// ========================================
// LOGIN FORM SUBMISSION
// ========================================

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!loginForm.checkValidity()) {
        loginForm.reportValidity();
        return;
    }

    const role = document.getElementById("login-role").value;

    completeDemoAuthentication(role);

});


// ========================================
// REGISTRATION FORM SUBMISSION
// ========================================

registerForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (!registerForm.checkValidity()) {
        registerForm.reportValidity();
        return;
    }

    const password = document.getElementById("register-password").value;
    const confirmPassword = document.getElementById("confirm-password").value;

    if (password !== confirmPassword) {

        alert("Your passwords do not match. Please try again.");

        return;
    }

    const role = registerRole.value;

    completeDemoAuthentication(role);

});


// ========================================
// INITIAL PAGE STATE
// ========================================

showAuthForm("login");

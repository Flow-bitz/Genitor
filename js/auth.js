
// GET AUTHENTICATION ELEMENTS

const authTabs = document.querySelectorAll(".auth-tab");
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const authHeading = document.querySelector(".auth-heading h2");
const authDescription = document.querySelector(".auth-heading p");
const authSwitchText = document.querySelector(".auth-switch-text");


// FUNCTION TO SWITCH BETWEEN FORMS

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


// INITIAL PAGE STATE

showAuthForm("login");



// PROFESSIONAL REGISTRATION FIELDS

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

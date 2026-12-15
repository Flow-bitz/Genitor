const recoveryForm = document.getElementById("forgot-password-form");
const recoveryMessage = document.getElementById("recovery-message");

recoveryForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = document.getElementById("recovery-email").value.trim();

    if (!email) {
        recoveryMessage.textContent = "Please enter your email address.";
        recoveryMessage.style.color = "#D93025";
        return;
    }

    recoveryMessage.textContent =
        "Your email has been accepted. Password reset functionality will be available once the backend is connected.";

    recoveryMessage.style.color = "#16803C";

    recoveryForm.reset();

});

const profileForm = document.getElementById("profile-form");
const profileMessage = document.getElementById("profile-message");

profileForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!profileForm.checkValidity()) {
        profileForm.reportValidity();
        return;
    }

    const firstName = document.getElementById("first-name").value.trim();

    profileMessage.textContent =
        `Your profile changes have been received, ${firstName}!`;

    profileMessage.style.color = "#16803C";
});
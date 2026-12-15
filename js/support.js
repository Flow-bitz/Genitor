const supportForm = document.getElementById("support-form");
const supportFormMessage = document.getElementById("support-form-message");

supportForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!supportForm.checkValidity()) {
        supportForm.reportValidity();
        return;
    }

    const customerName = document.getElementById("support-name").value.trim();

    supportFormMessage.textContent =
        `Thank you, ${customerName}! Your message has been received. Our support team will get back to you.`;

    supportFormMessage.style.color = "#16803C";

    supportForm.reset();
});
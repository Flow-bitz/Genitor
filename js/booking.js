
const bookingForm = document.getElementById("booking-form");
const bookingMessage = document.getElementById("booking-message");
const serviceDate = document.getElementById("service-date");

// Prevent customers from selecting a past date
const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

serviceDate.min = localToday;

// Handle booking form submission
bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!bookingForm.checkValidity()) {
        bookingForm.reportValidity();
        return;
    }

    const serviceTitle = document.getElementById("service-title").value.trim();

    bookingMessage.textContent =
        `Your request for "${serviceTitle}" has been received successfully. Backend booking functionality will be available later.`;

    bookingMessage.style.color = "#16803C";

    bookingForm.reset();
});

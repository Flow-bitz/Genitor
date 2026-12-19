
// ========================================
// GENITOR BOOKING PAGE
// ========================================

const bookingForm = document.getElementById("booking-form");
const bookingMessage = document.getElementById("booking-message");

const serviceDate = document.getElementById("service-date");
const serviceCategory = document.getElementById("service-category");


// ========================================
// TEMPORARY FRONTEND ACCESS CHECK
// ========================================

const isLoggedIn =
    sessionStorage.getItem("genitorDemoLoggedIn") === "true";

const accountRole =
    sessionStorage.getItem("genitorDemoRole");

if (!isLoggedIn || accountRole !== "customer") {

    const requestedService =
        new URLSearchParams(window.location.search).get("service");

    let loginDestination = "auth.html?next=book-service.html";

    if (requestedService) {
        loginDestination += "&service=" +
            encodeURIComponent(requestedService);
    }

    window.location.replace(loginDestination);

} else {

    initializeBookingPage();

}


// ========================================
// INITIALIZE BOOKING PAGE
// ========================================

function initializeBookingPage() {

    // GET SELECTED SERVICE FROM URL

    const urlParams = new URLSearchParams(window.location.search);

    const requestedService = urlParams.get("service");

    const allowedServices = [
        "Plumbing",
        "Electrical Services",
        "Cleaning",
        "Carpentry",
        "Laundry",
        "Painting"
    ];

    if (allowedServices.includes(requestedService)) {
        serviceCategory.value = requestedService;
    }


    // PREVENT PAST DATES

    const today = new Date();

    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    serviceDate.min = localToday;


    // HANDLE BOOKING FORM SUBMISSION

    bookingForm.addEventListener("submit", function(event) {

        event.preventDefault();

        if (!bookingForm.checkValidity()) {
            bookingForm.reportValidity();
            return;
        }

        const serviceTitle =
            document.getElementById("service-title").value.trim();

        const category = serviceCategory.value;

        bookingMessage.textContent =
            `Your ${category} request for "${serviceTitle}" has been received successfully. Backend booking functionality will be available later.`;

        bookingMessage.style.color = "#16803C";

        bookingForm.reset();

        // Keep the original selected category after submission.

        if (allowedServices.includes(requestedService)) {
            serviceCategory.value = requestedService;
        }

    });

}

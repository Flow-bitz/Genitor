
document.addEventListener("DOMContentLoaded", function () {

    function handleSettingsForm(formId, feedbackId, message) {

        const form = document.getElementById(formId);
        const feedback = document.getElementById(feedbackId);

        if (!form || !feedback) return;

        form.addEventListener("submit", function (event) {
            event.preventDefault();

            feedback.textContent = message;
            feedback.classList.add("success");

            setTimeout(function () {
                feedback.textContent = "";
                feedback.classList.remove("success");
            }, 4000);
        });
    }


    // GENERAL SETTINGS
    handleSettingsForm(
        "general-settings-form",
        "general-feedback",
        "General settings updated successfully."
    );


    // BOOKING SETTINGS
    handleSettingsForm(
        "booking-settings-form",
        "booking-feedback",
        "Booking settings updated successfully."
    );


    // COMMISSION SETTINGS
    const commissionForm = document.getElementById("commission-settings-form");
    const commissionRate = document.getElementById("commission-rate");
    const commissionFeedback = document.getElementById("commission-feedback");

    if (commissionForm) {

        commissionForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const rate = Number(commissionRate.value);

            if (commissionRate.value === "" || rate < 0 || rate > 100) {
                commissionFeedback.textContent = "Enter a commission rate between 0 and 100.";
                commissionFeedback.classList.remove("success");
                return;
            }

            commissionFeedback.textContent = "Commission settings updated successfully.";
            commissionFeedback.classList.add("success");
        });

    }


    // NOTIFICATION SETTINGS
    handleSettingsForm(
        "notification-settings-form",
        "notification-feedback",
        "Notification preferences updated successfully."
    );


    // MAINTENANCE MODE
    const maintenanceForm = document.getElementById("maintenance-settings-form");
    const maintenanceToggle = document.getElementById("maintenance-mode");
    const maintenanceFeedback = document.getElementById("maintenance-feedback");

    if (maintenanceForm) {

        maintenanceForm.addEventListener("submit", function (event) {
            event.preventDefault();

            if (maintenanceToggle.checked) {
                maintenanceFeedback.textContent = "Maintenance mode enabled (preview only).";
            } else {
                maintenanceFeedback.textContent = "Maintenance mode disabled (preview only).";
            }

            maintenanceFeedback.classList.add("success");
        });

    }

});

// PERSONAL INFORMATION FORM
const profileForm = document.getElementById("professional-profile-form");
const profileMessage = document.getElementById("profile-message");

profileForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!profileForm.checkValidity()) {
        profileForm.reportValidity();
        return;
    }

    profileMessage.textContent = "Your personal information has been updated successfully.";
    profileMessage.style.color = "#16803C";
});


// PROFESSIONAL INFORMATION FORM
const serviceForm = document.getElementById("professional-service-form");
const serviceMessage = document.getElementById("service-message");

serviceForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!serviceForm.checkValidity()) {
        serviceForm.reportValidity();
        return;
    }

    serviceMessage.textContent = "Your professional information has been updated successfully.";
    serviceMessage.style.color = "#16803C";
});


// VERIFICATION DOCUMENT SUBMISSION
const verificationButton = document.getElementById("submit-verification");
const verificationMessage = document.getElementById("verification-message");

verificationButton.addEventListener("click", function () {

    const identityDocument = document.getElementById("identity-document");
    const identityUpload = document.getElementById("identity-upload");

    if (!identityDocument.value) {
        verificationMessage.textContent = "Please select your identification document type.";
        verificationMessage.style.color = "#DC2626";
        return;
    }

    if (!identityUpload.files.length) {
        verificationMessage.textContent = "Please upload your identification document.";
        verificationMessage.style.color = "#DC2626";
        return;
    }

    verificationMessage.textContent =
        "Your verification documents are ready for submission. Backend submission will be available later.";

    verificationMessage.style.color = "#16803C";
});
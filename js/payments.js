const paymentFilterButtons = document.querySelectorAll(".payment-filter-btn");
const paymentRows = document.querySelectorAll("tbody tr");

paymentFilterButtons.forEach(function (button) {
    button.addEventListener("click", function () {

        // Remove active class from all buttons
        paymentFilterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        // Activate the clicked button
        button.classList.add("active");

        const selectedFilter = button.dataset.filter;

        // Filter payment rows
        paymentRows.forEach(function (row) {
            const paymentStatus = row.dataset.paymentStatus;

            if (selectedFilter === "all" || paymentStatus === selectedFilter) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }
        });
    });
});
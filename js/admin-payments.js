// ADMIN PAYMENT FILTER

const filterButtons = document.querySelectorAll(".request-filters .filter-btn");
const paymentRows = document.querySelectorAll("#payments-table tbody tr");

filterButtons.forEach(button => {
    button.addEventListener("click", function () {

        const selectedFilter = this.dataset.filter;

        filterButtons.forEach(btn => btn.classList.remove("active"));
        this.classList.add("active");

        paymentRows.forEach(row => {

            const paymentStatus = row.dataset.status;

            if (
                selectedFilter === "all" ||
                selectedFilter === paymentStatus
            ) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }

        });
    });
});
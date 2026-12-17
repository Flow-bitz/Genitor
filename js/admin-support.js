// ADMIN SUPPORT FILTER

const filterButtons = document.querySelectorAll(".request-filters .filter-btn");
const supportRows = document.querySelectorAll("#support-table tbody tr");

filterButtons.forEach(button => {
    button.addEventListener("click", function () {

        const selectedFilter = this.dataset.filter;

        filterButtons.forEach(btn => btn.classList.remove("active"));
        this.classList.add("active");

        supportRows.forEach(row => {

            const supportStatus = row.dataset.status;

            if (
                selectedFilter === "all" ||
                selectedFilter === supportStatus
            ) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }

        });
    });
});
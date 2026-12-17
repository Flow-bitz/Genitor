// ADMIN REQUESTS FILTER

const filterButtons = document.querySelectorAll(".request-filters .filter-btn");
const requestRows = document.querySelectorAll("#requests-table tbody tr");

filterButtons.forEach(button => {
    button.addEventListener("click", function () {

        const selectedFilter = this.dataset.filter;

        filterButtons.forEach(btn => btn.classList.remove("active"));
        this.classList.add("active");

        requestRows.forEach(row => {
            const requestStatus = row.dataset.status;

            if (selectedFilter === "all" || selectedFilter === requestStatus) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }
        });

    });
});

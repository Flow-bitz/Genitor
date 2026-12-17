// ADMIN JOB ASSIGNMENT FILTER

const filterButtons = document.querySelectorAll(".request-filters .filter-btn");
const assignmentRows = document.querySelectorAll("#assignments-table tbody tr");

filterButtons.forEach(button => {
    button.addEventListener("click", function () {

        const selectedFilter = this.dataset.filter;

        filterButtons.forEach(btn => btn.classList.remove("active"));
        this.classList.add("active");

        assignmentRows.forEach(row => {

            const assignmentStatus = row.dataset.status;

            if (
                selectedFilter === "all" ||
                selectedFilter === assignmentStatus
            ) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }

        });
    });
});
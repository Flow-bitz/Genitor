const filterButtons = document.querySelectorAll(".filter-btn");
const requestRows = document.querySelectorAll("tbody tr");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {

        // Remove active state from all buttons
        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        // Activate the selected button
        button.classList.add("active");

        const selectedFilter = button.dataset.filter;

        // Show matching requests
        requestRows.forEach(function (row) {
            const requestStatus = row.dataset.status;

            if (selectedFilter === "all" || requestStatus === selectedFilter) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }
        });
    });
});

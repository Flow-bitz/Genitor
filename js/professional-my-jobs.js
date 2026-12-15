const filterButtons = document.querySelectorAll(".filter-btn");
const jobRows = document.querySelectorAll("tbody tr");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Remove active class from all buttons
        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        // Add active class to selected button
        button.classList.add("active");

        const selectedFilter = button.dataset.filter;

        // Filter job rows
        jobRows.forEach(function (row) {

            const jobStatus = row.dataset.status;

            if (selectedFilter === "all" || jobStatus === selectedFilter) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }

        });

    });

});

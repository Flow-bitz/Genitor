const filterButtons = document.querySelectorAll(".filter-btn");
const appointmentRows = document.querySelectorAll("tbody tr");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const selectedFilter = button.dataset.filter;

        appointmentRows.forEach(function (row) {
            const appointmentStatus = row.dataset.status;

            if (
                selectedFilter === "all" ||
                appointmentStatus === selectedFilter
            ) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }
        });
    });
});

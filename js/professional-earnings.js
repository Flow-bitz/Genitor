const filterButtons = document.querySelectorAll(".filter-btn");
const paymentRows = document.querySelectorAll("tbody tr");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const selectedFilter = button.dataset.filter;

        paymentRows.forEach(function (row) {
            const paymentStatus = row.dataset.status;

            if (
                selectedFilter === "all" ||
                paymentStatus === selectedFilter
            ) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }
        });
    });
});

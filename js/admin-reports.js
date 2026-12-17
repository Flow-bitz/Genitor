
document.addEventListener("DOMContentLoaded", function () {

    // ELEMENTS
    const periodSelect = document.getElementById("report-period");
    const categorySelect = document.getElementById("report-category");
    const generateButton = document.getElementById("generate-report");

    const statusButtons = document.querySelectorAll(
        ".report-status-filters .filter-btn"
    );

    const reportTableBody = document.getElementById("report-table-body");
    const categoryItems = document.querySelectorAll(
        ".category-performance-item"
    );

    const reportFeedback = document.getElementById("report-filter-feedback");
    const tableEmptyState = document.getElementById("report-table-empty");
    const categoryEmptyState = document.getElementById("category-empty-state");
    const exportButton = document.getElementById("export-report");

    let activeStatus = "all";


    // CHECK REQUIRED ELEMENTS
    if (
        !periodSelect ||
        !categorySelect ||
        !generateButton ||
        !reportTableBody ||
        !reportFeedback ||
        !tableEmptyState ||
        !categoryEmptyState ||
        !exportButton
    ) {
        console.error("Admin Reports: One or more required HTML elements are missing.");
        return;
    }


    // CENTRAL FILTER FUNCTION
    function applyFilters() {

        const selectedCategory = categorySelect.value;
        const selectedPeriod = periodSelect.value;

        const rows = Array.from(
            reportTableBody.querySelectorAll("tr")
        );

        let visibleRows = 0;

        // FILTER BOOKING TABLE
        rows.forEach(row => {

            const rowStatus = row.dataset.status;
            const rowCategory = row.dataset.category;

            const matchesStatus =
                activeStatus === "all" ||
                rowStatus === activeStatus;

            const matchesCategory =
                selectedCategory === "all" ||
                rowCategory === selectedCategory;

            const shouldDisplay = matchesStatus && matchesCategory;

            row.style.display = shouldDisplay ? "" : "none";

            if (shouldDisplay) {
                visibleRows++;
            }

        });


        // FILTER CATEGORY PERFORMANCE
        let visibleCategories = 0;

        categoryItems.forEach(item => {

            const matchesCategory =
                selectedCategory === "all" ||
                item.dataset.category === selectedCategory;

            item.style.display = matchesCategory ? "" : "none";

            if (matchesCategory) {
                visibleCategories++;
            }

        });


        // EMPTY STATES
        tableEmptyState.hidden = visibleRows > 0;
        categoryEmptyState.hidden = visibleCategories > 0;


        // PERIOD DESCRIPTION
        let periodText = "all available time";

        if (selectedPeriod === "7") {
            periodText = "the last 7 days";
        } else if (selectedPeriod === "30") {
            periodText = "the last 30 days";
        } else if (selectedPeriod === "90") {
            periodText = "the last 90 days";
        }


        // CATEGORY DESCRIPTION
        const categoryText =
            selectedCategory === "all"
                ? "all service categories"
                : selectedCategory;


        // STATUS DESCRIPTION
        const statusText =
            activeStatus === "all"
                ? "all statuses"
                : activeStatus;


        reportFeedback.textContent =
            `Showing ${visibleRows} ${statusText.toLowerCase()} booking records for ${categoryText} over ${periodText}.`;

    }


    // STATUS FILTER BUTTONS
    statusButtons.forEach(button => {

        button.addEventListener("click", function (event) {

            event.preventDefault();

            // Remove active class from every filter
            statusButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            // Activate selected filter
            this.classList.add("active");

            // Update selected status
            activeStatus = this.dataset.status;

            // Apply all filters
            applyFilters();

        });

    });


    // GENERATE REPORT BUTTON
    generateButton.addEventListener("click", function (event) {

        event.preventDefault();

        applyFilters();

    });


    // CATEGORY DROPDOWN
    categorySelect.addEventListener("change", function () {

        applyFilters();

    });


    // EXPORT VISIBLE RECORDS AS CSV
    exportButton.addEventListener("click", function () {

        const visibleRows = Array.from(
            reportTableBody.querySelectorAll("tr")
        ).filter(row => row.style.display !== "none");

        if (visibleRows.length === 0) {

            alert("There are no records available to export.");

            return;

        }


        const headers = [
            "Booking ID",
            "Customer",
            "Service",
            "Professional",
            "Amount",
            "Date",
            "Status"
        ];

        const csvRows = [headers];


        visibleRows.forEach(row => {

            const cells = Array.from(
                row.querySelectorAll("td")
            );

            csvRows.push(
                cells.map(cell =>
                    cell.innerText.trim().replace(/\s+/g, " ")
                )
            );

        });


        const csvContent = csvRows.map(row => {

            return row.map(value => {

                return `"${value.replace(/"/g, '""')}"`;

            }).join(",");

        }).join("\n");


        const blob = new Blob(
            ["\uFEFF" + csvContent],
            { type: "text/csv;charset=utf-8;" }
        );


        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");

        link.href = url;
        link.download = "genitor-booking-report.csv";

        document.body.appendChild(link);

        link.click();

        document.body.removeChild(link);

        URL.revokeObjectURL(url);

    });


    // INITIALIZE
    applyFilters();

});

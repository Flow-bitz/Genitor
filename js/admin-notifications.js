document.addEventListener("DOMContentLoaded", function () {

    const notificationForm = document.getElementById("notification-form");
    const notificationTableBody = document.getElementById("notification-table-body");
    const notificationSearch = document.getElementById("notification-search");
    const filterButtons = document.querySelectorAll(".request-filters .filter-btn");

    const totalCount = document.getElementById("total-notifications");
    const unreadCount = document.getElementById("unread-notifications");
    const readCount = document.getElementById("read-notifications");
    const announcementCount = document.getElementById("announcement-count");

    const emptyState = document.getElementById("notification-empty-state");
    const feedback = document.getElementById("notification-message-feedback");

    let activeFilter = "all";
    let notificationNumber = 13;


    // UPDATE STATISTICS
    function updateStatistics() {

        const rows = Array.from(notificationTableBody.querySelectorAll("tr"));

        const total = rows.length;

        const unread = rows.filter(row =>
            row.dataset.status === "unread"
        ).length;

        const read = rows.filter(row =>
            row.dataset.status === "read"
        ).length;

        const announcements = rows.filter(row =>
            row.dataset.type === "Announcement"
        ).length;

        totalCount.textContent = total;
        unreadCount.textContent = unread;
        readCount.textContent = read;
        announcementCount.textContent = announcements;
    }


    // FILTER AND SEARCH NOTIFICATIONS
    function filterNotifications() {

        const searchTerm = notificationSearch.value.toLowerCase();

        const rows = Array.from(notificationTableBody.querySelectorAll("tr"));

        let visibleCount = 0;

        rows.forEach(row => {

            const status = row.dataset.status;
            const type = row.dataset.type;
            const rowText = row.textContent.toLowerCase();

            let matchesFilter = true;

            if (activeFilter === "unread") {
                matchesFilter = status === "unread";
            } else if (activeFilter === "read") {
                matchesFilter = status === "read";
            } else if (activeFilter !== "all") {
                matchesFilter = type === activeFilter;
            }

            const matchesSearch = rowText.includes(searchTerm);

            if (matchesFilter && matchesSearch) {
                row.style.display = "";
                visibleCount++;
            } else {
                row.style.display = "none";
            }

        });

        emptyState.hidden = visibleCount !== 0;
    }


    // FILTER BUTTONS
    filterButtons.forEach(button => {

        button.addEventListener("click", function () {

            filterButtons.forEach(btn =>
                btn.classList.remove("active")
            );

            this.classList.add("active");

            activeFilter = this.dataset.filter;

            filterNotifications();

        });

    });


    // SEARCH
    notificationSearch.addEventListener("input", filterNotifications);


    // MARK ONE NOTIFICATION AS READ
    notificationTableBody.addEventListener("click", function (event) {

        const markButton = event.target.closest(".mark-read-btn");
        const deleteButton = event.target.closest(".delete-notification-btn");

        if (markButton) {

            const row = markButton.closest("tr");

            row.dataset.status = "read";

            row.cells[5].innerHTML =
                '<span class="status completed">Read</span>';

            markButton.textContent = "Delete";
            markButton.classList.remove("mark-read-btn");
            markButton.classList.add("delete-notification-btn");

            updateStatistics();
            filterNotifications();

        }


        // DELETE NOTIFICATION
        if (deleteButton) {

            const row = deleteButton.closest("tr");

            const confirmDelete = confirm(
                "Are you sure you want to delete this notification?"
            );

            if (confirmDelete) {
                row.remove();

                updateStatistics();
                filterNotifications();
            }

        }

    });


    // MARK ALL AS READ
    document.getElementById("mark-all-read").addEventListener("click", function () {

        const unreadRows = notificationTableBody.querySelectorAll(
            'tr[data-status="unread"]'
        );

        unreadRows.forEach(row => {

            row.dataset.status = "read";

            row.cells[5].innerHTML =
                '<span class="status completed">Read</span>';

            const actionButton = row.querySelector(".mark-read-btn");

            if (actionButton) {
                actionButton.textContent = "Delete";
                actionButton.classList.remove("mark-read-btn");
                actionButton.classList.add("delete-notification-btn");
            }

        });

        updateStatistics();
        filterNotifications();

    });


    // SEND NEW NOTIFICATION
    notificationForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const title = document.getElementById("notification-title").value.trim();
        const message = document.getElementById("notification-message").value.trim();
        const recipient = document.getElementById("notification-recipient").value;
        const type = document.getElementById("notification-type").value;

        if (!title || !message) {
            feedback.textContent = "Please complete all required fields.";
            return;
        }

        const newRow = document.createElement("tr");

        newRow.dataset.status = "unread";
        newRow.dataset.type = type;

        const notificationId = String(notificationNumber).padStart(4, "0");

        newRow.innerHTML = `
            <td>#NOT-${notificationId}</td>

            <td>
                <strong></strong>
                <p class="notification-description"></p>
            </td>

            <td></td>
            <td></td>
            <td>${new Date().toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric"
            })}</td>

            <td>
                <span class="status pending">Unread</span>
            </td>

            <td>
                <button class="request-view-btn mark-read-btn">
                    Mark Read
                </button>
            </td>
        `;

        newRow.cells[1].querySelector("strong").textContent = title;
        newRow.cells[1].querySelector("p").textContent = message;
        newRow.cells[2].textContent = recipient;
        newRow.cells[3].textContent = type;

        notificationTableBody.prepend(newRow);

        notificationNumber++;

        notificationForm.reset();

        feedback.textContent =
            "Notification added successfully! (Frontend demo only)";

        updateStatistics();

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        document.querySelector('[data-filter="all"]').classList.add("active");

        activeFilter = "all";
        notificationSearch.value = "";

        filterNotifications();

    });


    // QUICK ACTION: SHOW UNREAD
    document.getElementById("view-unread-action").addEventListener("click", function () {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        document.querySelector('[data-filter="unread"]').classList.add("active");

        activeFilter = "unread";

        filterNotifications();

    });


    // INITIALIZE
    updateStatistics();
    filterNotifications();

});

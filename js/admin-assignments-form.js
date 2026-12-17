// ADMIN PROFESSIONAL ASSIGNMENT

const assignmentForm = document.getElementById("assignment-form");

if (assignmentForm) {
    assignmentForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const requestId = document.getElementById("assignment-request").value;
        const professional = document.getElementById("assignment-professional").value;
        const message = document.getElementById("assignment-message");

        const assignmentRows = document.querySelectorAll("#assignments-table tbody tr");

        let matchingRow = null;

        assignmentRows.forEach(row => {
            const rowRequestId = row.cells[1].textContent.trim();

            if (rowRequestId === "#" + requestId) {
                matchingRow = row;
            }
        });

        if (!matchingRow) {
            message.textContent = "This request is not currently listed in the assignments table.";
            message.style.color = "red";
            return;
        }

        // Update the assigned professional
        matchingRow.cells[4].textContent = professional;

        // Update assignment status
        matchingRow.dataset.status = "assigned";
        matchingRow.cells[7].innerHTML =
            '<span class="status completed">Assigned</span>';

        message.textContent = "Professional assigned successfully!";
        message.style.color = "green";

        assignmentForm.reset();
    });
}
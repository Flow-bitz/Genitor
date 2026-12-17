// ADMIN CATEGORY MANAGEMENT

const categoryForm = document.getElementById("add-category-form");

if (categoryForm) {
    categoryForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const categoryName = document.getElementById("category-name").value.trim();
        const categoryDescription = document.getElementById("category-description").value.trim();
        const categoryStatus = document.getElementById("category-status").value;

        const categoryMessage = document.getElementById("category-message");

        if (!categoryName || !categoryDescription) {
            categoryMessage.textContent = "Please complete all fields.";
            categoryMessage.style.color = "red";
            return;
        }

        categoryMessage.textContent = categoryName + " category added successfully!";
        categoryMessage.style.color = "green";

        categoryForm.reset();

        console.log({
            name: categoryName,
            description: categoryDescription,
            status: categoryStatus
        });
    });
}

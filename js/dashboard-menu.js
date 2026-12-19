// ========================================
// GENITOR MOBILE SIDEBAR NAVIGATION
// ========================================

const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("mobile-menu-toggle");
const sidebarOverlay = document.getElementById("sidebar-overlay");

if (sidebar && menuToggle && sidebarOverlay) {

    function openSidebar() {

        sidebar.classList.add("active");
        sidebarOverlay.classList.add("active");
        document.body.classList.add("sidebar-open");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Close navigation menu");
    }

    function closeSidebar() {

        sidebar.classList.remove("active");
        sidebarOverlay.classList.remove("active");
        document.body.classList.remove("sidebar-open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    }

    // Toggle menu

    menuToggle.addEventListener("click", function () {

        const isOpen = sidebar.classList.contains("active");

        if (isOpen) {
            closeSidebar();
        } else {
            openSidebar();
        }

    });

    // Close when overlay is clicked

    sidebarOverlay.addEventListener("click", closeSidebar);

    // Close after selecting a navigation link

    sidebar.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", closeSidebar);

    });

    // Close with Escape key

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            closeSidebar();
        }

    });

    // Reset menu when returning to desktop screen size

    window.addEventListener("resize", function () {

        if (window.innerWidth > 768) {
            closeSidebar();
        }

    });

}
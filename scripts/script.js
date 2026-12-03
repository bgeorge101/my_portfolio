
// Theme toggle
const toggle = document.getElementById("switchCheck");

// Load saved theme
if (toggle) {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        toggle.checked = true;
        document.body.classList.add("dark-mode");
    }

    // Switch theme
    toggle.addEventListener("change", () => {
        if (toggle.checked) {
            document.body.classList.add("dark-mode");
            localStorage.setItem("theme", "dark");
        } else {
            document.body.classList.remove("dark-mode");
            localStorage.setItem("theme", "light");
        }
    });
}



// Bootstrap mobile navigation

const navItems = document.getElementById("navbarSupportedContent");
const menuToggle = document.querySelector(".navbar-toggler");

if (navItems && menuToggle) {

    // Get Bootstrap Collapse instance
    const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navItems, {
        toggle: false
    });

    // Close menu when clicking a navigation link
    navItems.addEventListener("click", function (event) {

        const link = event.target.closest(".nav-link");

        if (link) {
            bsCollapse.hide();
        }

    });

    // Close menu when clicking outside
    document.addEventListener("click", function (event) {

        const isMenuOpen = navItems.classList.contains("show");

        if (
            isMenuOpen &&
            !navItems.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            bsCollapse.hide();
        }

    });

}

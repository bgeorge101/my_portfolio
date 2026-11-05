const toggle = document.getElementById("theme-toggle");

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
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



const menuToggle = document.getElementById("menu-toggle");
const navItems = document.getElementById("nav_items");
const navLinks = document.querySelectorAll("#nav_items a");


menuToggle.addEventListener("click", function () {
    navItems.classList.toggle("active");
});


navLinks.forEach(link => {
    link.addEventListener("click", function () {
        navItems.classList.remove("active");
    });
});

// out side click action 

document.addEventListener("click", function (event){
    if (
        navItems.classList.contains("active") &&
        !navItems.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        navItems.classList.remove("active");
    }
});


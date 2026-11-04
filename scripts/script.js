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

// Open and close menu when icon is clicked
menuToggle.addEventListener("click", function () {
    navItems.classList.toggle("active");
});

// Close menu when a link is selected
navLinks.forEach(link => {
    link.addEventListener("click", function () {
        navItems.classList.remove("active");
    });
});



async function loadText(id, file) {
    try {
        const response = await fetch(file);

        if (!response.ok) {
            throw new Error("Unable to load " + file);
        }

        const text = await response.text();

        document.getElementById(id).textContent = text;

    } catch (error) {
        console.error(error);
    }
}

loadText("opening", "docs/opening.txt");
loadText("project1", "docs/project1.txt");
loadText("about_me", "docs/about.txt");

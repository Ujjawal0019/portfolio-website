
// ===============================
// 1. Theme Toggle
// ===============================

const themeBtn = document.getElementById("theme-btn");
const themeIcon = themeBtn?.querySelector("i");

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark");
}

function updateThemeIcon() {
    if (!themeIcon) return;

    if (document.body.classList.contains("dark")) {
        themeIcon.classList.replace("fa-moon", "fa-sun");
    } else {
        themeIcon.classList.replace("fa-sun", "fa-moon");
    }
}

updateThemeIcon();

// Toggle Theme
themeBtn?.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    localStorage.setItem("theme", isDark ? "dark" : "light");

    updateThemeIcon();

    updateNavbarShadow();
});


// ===============================
// 2. Navbar Shadow on Scroll
// ===============================

const header = document.querySelector("header");

function updateNavbarShadow() {

    if (!header) return;

    if (window.scrollY > 50) {

        if (document.body.classList.contains("dark")) {
            header.style.boxShadow =
                "0 8px 25px rgba(59,130,246,0.25)";
        } else {
            header.style.boxShadow =
                "0 8px 25px rgba(37,99,235,0.15)";
        }

    } else {
        // Restore default CSS shadow
        header.style.boxShadow = "";
    }
}

window.addEventListener("scroll", updateNavbarShadow);


// ===============================
// 3. Active Navigation Link
// ===============================

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

function updateActiveLink() {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    // Highlight Home when at the top
    if (window.scrollY < 100) {
        current = "home";
    }

    navLinks.forEach(link => {

        link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${current}`
        );

    });

}

let ticking = false;

window.addEventListener("scroll", () => {

    if (!ticking) {

        window.requestAnimationFrame(() => {

            updateActiveLink();
            ticking = false;

        });

        ticking = true;
    }

});

// Initial update
updateActiveLink();
updateNavbarShadow();


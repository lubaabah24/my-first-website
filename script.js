/* ========================================
DUBAA'HA DAUD DAMILOLA
PORTFOLIO JAVASCRIPT
======================================== */

/* ========================================
MOBILE NAVIGATION
======================================== */

function toggleMenu() {

const menu = document.getElementById("navLinks");
const icon = document.getElementById("menuIcon");

menu.classList.toggle("show");

if (menu.classList.contains("show")) {

    icon.innerHTML = "✕";
    icon.setAttribute("aria-label", "Close navigation");

} else {

    icon.innerHTML = "☰";
    icon.setAttribute("aria-label", "Open navigation");

}

}

// Close mobile menu after selecting a section

document.querySelectorAll(".nav-links a").forEach(link => {

link.addEventListener("click", function () {

    const menu = document.getElementById("navLinks");
    const icon = document.getElementById("menuIcon");

    menu.classList.remove("show");

    icon.innerHTML = "☰";
    icon.setAttribute("aria-label", "Open navigation");

});

});

/* ========================================
DARK AND LIGHT THEME
======================================== */

function toggleTheme() {

document.body.classList.toggle("dark");

const button = document.getElementById("themeBtn");

const isDark = document.body.classList.contains("dark");

button.innerHTML = isDark ? "☀" : "☾";

button.setAttribute(
    "aria-label",
    isDark ? "Switch to light mode" : "Switch to dark mode"
);

localStorage.setItem("portfolioTheme", isDark ? "dark" : "light");

}

// Load saved theme when website opens

function loadTheme() {

const savedTheme = localStorage.getItem("portfolioTheme");

const button = document.getElementById("themeBtn");

if (savedTheme === "dark") {

    document.body.classList.add("dark");
    button.innerHTML = "☀";

} else {

    document.body.classList.remove("dark");
    button.innerHTML = "☾";

}

}

/* ========================================
AUTOMATIC COPYRIGHT YEAR
======================================== */

const yearElement = document.getElementById("year");

if (yearElement) {

yearElement.textContent = new Date().getFullYear();

}

/* ========================================
BACK TO TOP BUTTON
======================================== */

const topButton = document.querySelector(".top-btn");

window.addEventListener("scroll", function () {

if (window.scrollY > 400) {

    topButton.style.opacity = "1";
    topButton.style.pointerEvents = "auto";

} else {

    topButton.style.opacity = "0";
    topButton.style.pointerEvents = "none";

}

});

/* ========================================
PAGE INITIALIZATION
======================================== */

document.addEventListener("DOMContentLoaded", function () {

loadTheme();

console.log("Welcome to Dubaa'ha Daud Damilola's Portfolio!");

});
// Sticky Navigation Bar
window.addEventListener("scroll", function () {
    let nav = document.querySelector("nav");
    if (window.scrollY > 50) {
        nav.classList.add("sticky");
    } else {
        nav.classList.remove("sticky");
    }
});

// Smooth Scrolling for Internal Links
document.querySelectorAll("nav a").forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        target.scrollIntoView({ behavior: "smooth" });
    });
});

// Dark Mode Toggle
/*const toggleDarkMode = () => {
    document.body.classList.toggle("dark-mode");
};

document.addEventListener("DOMContentLoaded", function () {
    const button = document.createElement("button");
    button.innerText = "Toggle Dark Mode";
    button.id = "darkModeBtn";
    button.addEventListener("click", toggleDarkMode);
    document.body.appendChild(button);
});
*/

// Load this in <head> (NOT at the end of <body>, and without "defer"),
// so a saved choice is applied before the page paints — no flash.
//   <script src="theme.js"></script>

(function () {
    var root = document.documentElement;
    var darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

    // 1. Apply a saved choice, if the visitor ever used the toggle.
    var saved = null;
    try { saved = localStorage.getItem('theme'); } catch (e) {}
    if (saved === 'dark' || saved === 'light') {
        root.classList.add(saved + '-mode');
    }

    // What mode is actually showing right now?
    function currentMode() {
        if (root.classList.contains('dark-mode')) return 'dark';
        if (root.classList.contains('light-mode')) return 'light';
        return darkQuery.matches ? 'dark' : 'light';
    }

    function updateButton(btn) {
        btn.textContent = currentMode() === 'dark' ? '☀️ Light mode' : '🌙 Dark mode';
    }

    // 2. Wire up the toggle once the button exists.
    document.addEventListener('DOMContentLoaded', function () {
        var btn = document.getElementById('darkModeBtn');
        if (!btn) return;
        updateButton(btn);

        btn.addEventListener('click', function () {
            var next = currentMode() === 'dark' ? 'light' : 'dark';
            root.classList.remove('dark-mode', 'light-mode');
            root.classList.add(next + '-mode');
            try { localStorage.setItem('theme', next); } catch (e) {}
            updateButton(btn);
        });

        // If the visitor hasn't chosen, keep the label in sync when their OS theme changes.
        darkQuery.addEventListener('change', function () { updateButton(btn); });
    });
})();

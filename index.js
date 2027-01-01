

document.addEventListener("DOMContentLoaded", () => {
    const themeToggle = document.getElementById("theme-toggle");
    const body = document.body;
    const storageKey = "portfolio-theme";

    function applyTheme(isDark) {
        body.classList.toggle("dark-mode", isDark);
        if (themeToggle) {
            themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";
            themeToggle.setAttribute("aria-pressed", String(isDark));
        }
    }

    // Load saved theme preference
    const savedTheme = localStorage.getItem(storageKey);
    applyTheme(savedTheme === "dark");

    // Toggle theme on button click
    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            const nextIsDark = !body.classList.contains("dark-mode");
            applyTheme(nextIsDark);
            localStorage.setItem(storageKey, nextIsDark ? "dark" : "light");
        });
    }
});
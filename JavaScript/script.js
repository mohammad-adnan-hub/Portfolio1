const themeToggle = document.getElementById("theme-toggle");

if (themeToggle) {
    // Check the saved theme when the page loads
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-theme");
    }

    updateThemeButton();

    // Change theme when button is clicked
    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("dark-theme");

        const isDarkMode = document.body.classList.contains("dark-theme");

        // Save the selected theme
        localStorage.setItem("theme", isDarkMode ? "dark" : "light");

        updateThemeButton();
    });
}

function updateThemeButton() {
    const isDarkMode = document.body.classList.contains("dark-theme");

    if (isDarkMode) {
        themeToggle.textContent = "Light Mode";
        themeToggle.setAttribute(
            "aria-label",
            "Switch to light mode"
        );
    } else {
        themeToggle.textContent = "Dark Mode";
        themeToggle.setAttribute(
            "aria-label",
            "Switch to dark mode"
        );
    }
}
 // Get saved theme or use light mode
        let currentTheme = localStorage.getItem("theme") || "light";

        // Apply saved theme
        document.documentElement.setAttribute(
            "data-theme",
            currentTheme
        );

        // Update button text
        updateButton();

        function toggleTheme() {

            if (currentTheme === "light") {
                currentTheme = "dark";
            } 
            else {
                currentTheme = "light";
            }

            // Apply selected theme
            document.documentElement.setAttribute(
                "data-theme",
                currentTheme
            );

            // Remember user's preference
            localStorage.setItem("theme", currentTheme);

            // Update button
            updateButton();
        }

        function updateButton() {

            const button = document.getElementById("themeButton");

            if (currentTheme === "dark") {
                button.textContent = "☀️ Light Mode";
            } 
            else {
                button.textContent = "🌙 Dark Mode";
            }
        }
(function () {
    const STORAGE_KEY = "rootlearn_theme";

    function getSavedTheme() {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored === "dark" || stored === "light") return stored;
        } catch (_) {}
        if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
            return "dark";
        }
        return "light";
    }

    function updateMetaThemeColor(mode) {
        const meta = document.querySelector('meta[name="theme-color"]');
        if (meta) {
            meta.setAttribute("content", mode === "dark" ? "#120E18" : "#F8F4F8");
        }
    }

    function updateToggleUI(theme) {
        const isDark = theme === "dark";

        document.querySelectorAll("#themeToggleBtn, [data-theme-toggle]").forEach((btn) => {
            btn.setAttribute("aria-pressed", String(isDark));
            btn.setAttribute(
                "aria-label",
                isDark ? "Switch to light theme" : "Switch to dark theme"
            );
        });

        const icon = document.getElementById("themeToggleIcon");
        const text = document.getElementById("themeToggleText");
        if (icon) icon.textContent = isDark ? "☀" : "☾";
        if (text) text.textContent = isDark ? "Light" : "Dark";
    }

    function setTheme(theme) {
        const mode = theme === "dark" ? "dark" : "light";
        document.documentElement.setAttribute("data-theme", mode);
        if (document.body) {
            document.body.setAttribute("data-theme", mode);
        }
        try {
            localStorage.setItem(STORAGE_KEY, mode);
        } catch (_) {}
        updateMetaThemeColor(mode);
        updateToggleUI(mode);

        try {
            window.dispatchEvent(new CustomEvent("rootlearn:themechange", { detail: { theme: mode } }));
        } catch (_) {}
    }

    // Apply immediately to avoid flash of light theme
    setTheme(getSavedTheme());

    function bindToggle() {
        setTheme(getSavedTheme());

        document.addEventListener("click", function (event) {
            const modeOption = event.target.closest("[data-set-theme]");
            if (modeOption) {
                setTheme(modeOption.getAttribute("data-set-theme"));
                return;
            }

            const btn = event.target.closest("#themeToggleBtn, [data-theme-toggle]");
            if (!btn) return;
            const current = document.documentElement.getAttribute("data-theme") || "light";
            setTheme(current === "dark" ? "light" : "dark");
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", bindToggle);
    } else {
        bindToggle();
    }
})();

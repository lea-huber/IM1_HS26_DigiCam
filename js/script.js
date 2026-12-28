// ===== 1. Dark- und Light-Mode =====

const themeKnopf = document.querySelector(".theme-knopf");
const themeText = document.querySelector(".theme-text");

function themeSetzen(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);

    if (theme === "dark") {
        themeText.textContent = "hell";
    } else {
        themeText.textContent = "dunkel";
    }
}

function themeWechseln() {
    if (document.documentElement.dataset.theme === "dark") {
        themeSetzen("light");
    } else {
        themeSetzen("dark");
    }
}

themeKnopf.addEventListener("click", themeWechseln);

// Beim Laden: gespeicherte Wahl nehmen, sonst dunkel
themeSetzen(localStorage.getItem("theme") || "dark");
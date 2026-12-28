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




// ===== 2. Menü öffnen und schliessen =====

const menueKnopf = document.querySelector(".menue-knopf");
const menue = document.querySelector(".menue");
const schliessenKnopf = document.querySelector(".menue-schliessen");

function menueUmschalten() {
    const istOffen = menue.classList.toggle("offen");
    menueKnopf.setAttribute("aria-expanded", istOffen);
}

function menueSchliessen() {
    menue.classList.remove("offen");
    menueKnopf.setAttribute("aria-expanded", false);
    menueKnopf.focus();
}

menueKnopf.addEventListener("click", menueUmschalten);
schliessenKnopf.addEventListener("click", menueSchliessen);
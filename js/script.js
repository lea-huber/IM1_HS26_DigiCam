// ##### ALLGEMEIN: gilt für alle Seiten #####


// ===== 1. Dark- und Light-Mode =====

const themeKnopf = document.querySelector(".theme-knopf");
const themeText = document.querySelector(".theme-text");

function themeSetzen(theme) {
    document.documentElement.dataset.theme = theme;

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

    // Wahl merken, solange der Tab offen ist
    sessionStorage.setItem("theme", document.documentElement.dataset.theme);
}

themeKnopf.addEventListener("click", themeWechseln);

// Beim Laden: Wahl aus diesem Tab nehmen, sonst hell
themeSetzen(sessionStorage.getItem("theme") || "light");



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

// Menü auch schliessen, wenn darin etwas angeklickt wurde
themeKnopf.addEventListener("click", menueSchliessen);
menue.querySelectorAll("a").forEach((link) => link.addEventListener("click", menueSchliessen));





// ##### STARTSEITE #####


// ===== 3. Blitz der hängenden Kamera =====

const hero = document.querySelector(".hero");
const haengendeKamera = document.querySelector(".kamera-haengend");

function blitzen() {
    hero.classList.add("blitzt");
}

if (hero) {
    haengendeKamera.addEventListener("click", blitzen);
    hero.addEventListener("animationend", () => hero.classList.remove("blitzt"));

    // Einmal automatisch, kurz nach dem Laden
    setTimeout(blitzen, 300);
}



// ===== 4. Slideshow in den Kameras (02 My Digi Cam & I, 04 Immer dabei) =====

function slideshowStarten(kamera) {
    const fotos = kamera.querySelectorAll(".kamera-fotos img");
    const zurueck = kamera.querySelector(".kamera-zurueck");
    const weiter = kamera.querySelector(".kamera-weiter");
    let aktuell = 0;

    function fotoZeigen(nummer) {
        fotos[aktuell].classList.remove("aktiv");
        aktuell = (nummer + fotos.length) % fotos.length;
        fotos[aktuell].classList.add("aktiv");
    }

    zurueck.addEventListener("click", () => fotoZeigen(aktuell - 1));
    weiter.addEventListener("click", () => fotoZeigen(aktuell + 1));
}

document.querySelectorAll(".kamera").forEach(slideshowStarten);





// ##### KONTAKT #####


// ===== 5. Kontaktformular (Demo: es wird nichts verschickt) =====

const formular = document.querySelector(".formular");

function formularSenden(ereignis) {
    // Verhindert, dass der Browser die Seite neu lädt
    ereignis.preventDefault();

    // Alle Felder wieder leeren
    formular.reset();
}

if (formular) {
    formular.addEventListener("submit", formularSenden);
}
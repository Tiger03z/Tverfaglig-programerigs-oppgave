// Setter bakgrunnsfargen på body og på den hvite siden (.page)
function brukFarge(farge) {
    document.body.style.background = farge;

    const side = document.querySelector(".page");
    if (side) {
        side.style.background = farge;
    }

    // Den siste boksen ytterst til høyre (kanten) skal ha samme farge som bakgrunnen.
    // De hvite arkene inni beholder den stripete CSS-bakgrunnen.
    const ark = document.querySelector(".pages");
    if (ark) {
        ark.style.borderRight = "12px solid " + farge;
    }
}

// Kjører på hver side: bruk lagret bakgrunnsfarge
const lagret = localStorage.getItem("bakgrunn");
if (lagret) {
    brukFarge(lagret);
}

// Vis lagret bakgrunnsfarge i fargevelgeren, hvis siden har en
const velger = document.getElementById("fargeVelger");
if (velger && lagret) {
    velger.value = lagret;
}

// Kjøres når du trykker Lagre ved Bakgrunnsfarge
function setting() {
    const farge = document.getElementById("fargeVelger").value;
    brukFarge(farge);
    localStorage.setItem("bakgrunn", farge);
}

// Setter tekstfargen på alt inni arket (.page *),
// også span, input og div, som i kalenderen og dagens bok.
// Knapper hoppes over, så de beholder hvit tekst.
function brukFont(valg) {
    let farge;
    if (valg === "lys") {
        farge = "white";
    } else {
        farge = "#333";
    }

    document.body.style.color = farge;

    const tekster = document.querySelectorAll(".page, .page *");
    for (let i = 0; i < tekster.length; i++) {
        if (tekster[i].tagName !== "BUTTON" && tekster[i].tagName !== "INPUT" && tekster[i].tagName !== "TEXTAREA") {
            tekster[i].style.color = farge;
        }
    }
}

// Kjører på hver side: bruk lagret font
const lagretFont = localStorage.getItem("font");
if (lagretFont) {
    brukFont(lagretFont);
}

// Kjøres når du trykker Lys font eller Mørk font
function setting1(valg) {
    brukFont(valg);
    localStorage.setItem("font", valg);
}

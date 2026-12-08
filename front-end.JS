// funkjson som tar in farge kode som f.eks 22ee22
function brukFarge(farge) {
    // gjør .body bakgrunene til funktionen sin farge
    document.body.style.background = farge;

    //sjeker om html har flere elementer med same klasse(".page") og gri bare den første
    const side = document.querySelector(".page");
    if (side) {
        //gir resten av coden same farge, gjør og at siden ikke er helt hvit
        side.style.background = farge;
    }

    // gjør det same bare for den lille fargen bå høygre siden
    const ark = document.querySelector(".pages");
    if (ark) {
        ark.style.borderRight = "12px solid " + farge;
    }
}

// når en ny side blir åpnet setter den farge på den
// den tar å bruker farge fra coden etter denne
const lagret = localStorage.getItem("bakgrunn");
if (lagret) {
    brukFarge(lagret);
}

// lagrer bagrunsfargen ved bruk av localstorege
function setting() {
    const farge = document.getElementById("fargeVelger").value;
    brukFarge(farge);
    //                            her \!/
    localStorage.setItem("bakgrunn", farge);
}

// lager en funkjon for å bruke fonten
// skifte melom hvit eller svart fontfarge spørst hva du tryker på
function brukFont(valg) {
    let farge;
    if (valg === "lys") {
        farge = "white";
    } else {
        farge = "#222";
    }

    // setter tekstfarge på .body for å skifte nesten ale fargene
    document.body.style.color = farge;

    //lagrer alle elementer med clas .page og det som liger inni det
    const tekster = document.querySelectorAll(".page, .page *");
    //dereter sorterer den hva den ikke skal og skla farge, sån at vi kan ha noen tekster som ikke skifter farge om vi trenger
    for (let i = 0; i < tekster.length; i++) {
        if (tekster[i].tagName !== "BUTTON" && tekster[i].tagName !== "INPUT" && tekster[i].tagName !== "TEXTAREA") {
            tekster[i].style.color = farge;
        }
    }
}

// Kjører på hver side som bruker lagret font
const lagretFont = localStorage.getItem("font");
if (lagretFont) {
    brukFont(lagretFont);
}

// bruker font funkjsonen når du trykker Lys font eller Mørk font for å lagre
function setting1(valg) {
    brukFont(valg);
    localStorage.setItem("font", valg);
}

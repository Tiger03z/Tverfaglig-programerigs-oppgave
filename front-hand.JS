// Kjører på hver side: bruk lagret farge
const lagret = localStorage.getItem("bakgrunn");
if (lagret) {
    document.body.style.background = lagret;
}
// Kjøres når du trykker Lagre på innstillingssiden
function setting() {
    const farge = document.getElementById("fargeVelger").value;
    document.body.style.background = farge;
    localStorage.setItem("bakgrunn", farge);
}
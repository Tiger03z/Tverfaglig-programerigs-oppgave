if (localStorage.getItem("tema") === "setting") {
    document.body.classList.add("setting");
}

function byttTema() {
    document.body.classList.toggle("setting");

    if (document.body.classList.contains("setting")) {
        localStorage.setItem("tema", "setting");
    } else {
        localStorage.setItem("tema", "lys");
    }
}
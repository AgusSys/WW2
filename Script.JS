/* ===== PAISES IMPORTANTES ===== */

const countries = [

    "DE",
    "FR",
    "IT",
    "GB",
    "UA",
    "BY"
];

/* ===== INTERACCION ===== */

countries.forEach(id => {

    const country = document.getElementById(id);

    if(country){

        country.addEventListener("click", () => {

            console.log("Seleccionaste:", id);

        });

    }

});
const botonesFiltro = document.querySelectorAll(
    "[data-filtro]"
);

botonesFiltro.forEach(boton => {

    boton.addEventListener("click", () => {

        const filtro = boton.dataset.filtro;

        const cards = document.querySelectorAll(".card");

        cards.forEach(card => {

            if (
                filtro === "todos" ||
                card.dataset.tipo === filtro
            ) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

});
const contenedor = document.getElementById(
    "contenedor-vehiculos"
);

const paisActual = document.body.dataset.pais;

fetch("../data/vehiculos.json")

    .then(respuesta => respuesta.json())

    .then(vehiculos => {

        const vehiculosFiltrados = vehiculos.filter(
            vehiculo => vehiculo.pais === paisActual
        );

        vehiculosFiltrados.forEach(vehiculo => {

            const card = document.createElement("div");

            card.classList.add("card");

            /* IMPORTANTE PARA FILTROS */

            card.dataset.tipo = vehiculo.tipo;

            card.innerHTML = `
            
                <img 
                    src="${vehiculo.imagen}" 
                    alt="${vehiculo.nombre}"
                >

                <h2>${vehiculo.nombre}</h2>

                <p>
                    ${capitalizar(vehiculo.tipo)}
                </p>

                <p>
                    ${vehiculo.anio}
                </p>

            `;

            /* MODAL */

            card.addEventListener("click", () => {

                abrirModal(vehiculo);

            });

            contenedor.appendChild(card);

        });

    });
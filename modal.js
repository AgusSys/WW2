const modal = document.getElementById("modal");

const modalContenido = document.getElementById(
    "modal-contenido"
);

/* ABRIR */

function abrirModal(vehiculo) {

    modalContenido.innerHTML = `
    
        <img 
            src="${vehiculo.imagen}" 
            alt="${vehiculo.nombre}"
        >

        <h2>${vehiculo.nombre}</h2>

        <p>
            Tipo: ${vehiculo.tipo}
        </p>

        <p>
            Año: ${vehiculo.anio}
        </p>

        <p>
            Armamento: ${vehiculo.armamento}
        </p>

        <p>
            Tripulación: ${vehiculo.tripulacion}
        </p>

        <p>
            Descripción: ${vehiculo.descripcion}
        </p>

        <p>
            País: ${vehiculo.pais}
        </p>

    `;

    modal.style.display = "flex";

}

/* CERRAR */

modal.addEventListener("click", (evento) => {

    if (evento.target === modal) {

        modal.style.display = "none";

    }

});
const formulario = document.querySelector("form");

formulario.addEventListener("submit", function (e) {
    e.preventDefault(); // No cargue la página

    alert("¡Inscripción enviada con éxito!");   
})
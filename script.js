const areaTexto = document.getElementById("notas");

function guardar() {
    const texto = areaTexto.value;
    if (texto.trim() === "") {
        alert("⚠️ El espacio está vacío. ¡Escribe algo primero!");
        return;
    }
    localStorage.setItem("nota_final", texto);
    alert("✨ ¡Tu nota ha sido guardada con éxito!");
}

function cargar() {
    const guardado = localStorage.getItem("nota_final");
    if (guardado) {
        areaTexto.value = guardado;
    } else {
        alert("🔍 No encontramos notas guardadas anteriormente.");
    }
}

function limpiar() {
    if (confirm("¿Seguro que quieres limpiar todo el contenido?")) {
        areaTexto.value = "";
        localStorage.removeItem("nota_final");
    }
}
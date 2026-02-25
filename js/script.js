function manejarClic(seccion) {
    if (seccion === 'crear') {
        // 1. Primero abrimos la publicidad en una pestaña nueva
        // Cuando tengas tu enlace de Adsterra o AdSense, cámbialo aquí
        window.open("https://www.google.com", "_blank");

        // 2. Mostramos el aviso profesional
        alert("¡Excelente elección! Preparando tu entorno de edición...");

        // 3. Redirigimos esta pestaña al editor
        window.location.href = "editor.html"; 

    } else if (seccion === 'editar') {
        // Hacemos lo mismo para el botón de editar
        window.open("https://www.google.com", "_blank");
        alert("Función de importar CV: Próximamente disponible.");
        
    } else if (seccion === 'plantillas') {
        // Y para plantillas
        window.open("https://www.google.com", "_blank");
        alert("Explorando catálogo de plantillas profesionales...");
    }
}
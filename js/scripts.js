// Espera a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    
    // Carga la página de inicio por defecto al entrar al sitio
    loadPage('inicio');

    // Agrega el manejador de eventos a los enlaces de navegación para la clase 'active'
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            // Quita la clase 'active' de todos los enlaces
            navLinks.forEach(l => l.classList.remove('active'));
            // Agrega la clase 'active' solo al enlace que fue clickeado
            event.currentTarget.classList.add('active');
        });
    });

});

// La función mágica para cargar contenido
async function loadPage(page) {
    const mainContent = document.getElementById('main-content');
    
    try {
        // RUTA CORREGIDA para buscar dentro de la carpeta 'pages'
        const response = await fetch(`${page}.html`);
        
        if (!response.ok) {
            throw new Error(`No se pudo encontrar el archivo pages/${page}.html`);
        }
        
        const content = await response.text();
        
        mainContent.innerHTML = content;

    } catch (error) {
        console.error('Error al cargar la página:', error);
        mainContent.innerHTML = `<div class="container px-4 px-lg-5 my-5"><div class="alert alert-danger">Error: No se pudo cargar el contenido.</div></div>`;
    }
}
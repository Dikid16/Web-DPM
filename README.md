# Portal DPM - Data Portfolio Management

![BBVA Logo](httpshttps://brand.bbva.com/wp-content/uploads/2021/08/logo-bbva-1.svg)

## 1. Introducción

El **Portal DPM** es un sitio web interno desarrollado como proyecto de prácticas para el área de **Data Portfolio Management (DPM)** en BBVA. Su objetivo principal es centralizar y unificar toda la información relevante del área, solucionando la problemática de la dispersión de recursos, comunicados y documentación en múltiples canales.

Este portal actúa como una "fuente única de verdad", ofreciendo una interfaz moderna, intuitiva y fácil de navegar para todos los colaboradores del banco.


---

## 2. Características Principales

* **Centralización de la Información:** Ofrece un punto de acceso único a la misión, frentes de trabajo, proyectos y equipo de DPM.
* **Navegación Dinámica:** Construido como una aplicación de una sola página (SPA) para una experiencia de usuario fluida y sin recargas.
* **Contenido Administrable:** La mayor parte del contenido (reportes, organigramas, noticias) se gestiona a través de **Google Workspace (Sheets, Sites, Presentations)** y se embebe en el sitio, permitiendo actualizaciones en tiempo real sin necesidad de modificar el código.
* **Diseño Responsivo:** Totalmente adaptable a diferentes dispositivos (escritorio, tablet, móvil) gracias al uso del framework Bootstrap 5.

---

## 3. Tecnologías Utilizadas

Este proyecto fue construido utilizando tecnologías web estándar:

* **HTML5:** Para la estructura semántica del contenido.
* **CSS3:** Para el diseño visual y los estilos personalizados.
* **Bootstrap 5:** Para el framework de diseño responsivo y componentes UI.
* **JavaScript (Vanilla JS):** Para la lógica de navegación dinámica y la carga de contenido.

---

## 4. Estructura del Proyecto

El proyecto está organizado de la siguiente manera para facilitar su mantenimiento:

```
/
├── index.html                  # Plantilla principal (header/footer)
├── inicio.html                 # Contenido de la página de inicio
├── organizacion.html           # Contenido de la sección Organización
├── portafolio.html             # Contenido de la sección Portafolio
├── ia.html                     # Contenido de la sección IA
├── cop.html                    # Contenido de la sección COP
├── ...                         # Otros archivos HTML de contenido
│
├── assets/
│   ├── images/
│   ├── all_icons/
│   └── ...                     # Carpeta para todos los recursos gráficos
│
├── css/
│   ├── styles.css              # Estilos globales y del menú/footer
│   ├── IA/IA_styles.css        # Estilos específicos para la sección IA
│   └── ...                     # Hojas de estilo por sección
│
└── js/
    └── scripts.js              # Lógica principal de la aplicación (función loadPage)
```

---

## 5. Instalación y Uso

Al ser un proyecto web estático, no requiere un proceso de instalación complejo.

1.  **Clonar el repositorio:**
    ```bash
    git clone
    ```
2.  **Navegar a la carpeta del proyecto:**
    ```bash
    cd tu-repositorio
    ```
3.  **Abrir en el navegador:**
    Abre el archivo `index.html` en tu navegador web preferido.

---

## 6. Mantenimiento y Actualización de Contenido

La actualización del contenido del portal está diseñada para ser sencilla:

* **Para cambiar textos o imágenes fijas:** Modificar el archivo HTML correspondiente (ej. `inicio.html`).
* **Para actualizar reportes, presentaciones u organigramas:** **No es necesario tocar el código.** Simplemente actualiza el documento de Google (Sheet, Presentation o Site) que está enlazado en el `<iframe>` o `<embed>` de la sección correspondiente. Los cambios se reflejarán automáticamente en el portal.

---

## 7. Autor

Desarrollado por **[Julian Steban Ruiz]** como parte del programa de prácticas en DPM.

* **Fecha:** Septiembre, 2025
* **Contacto:** [stebanruiz98@outlook.com]

---
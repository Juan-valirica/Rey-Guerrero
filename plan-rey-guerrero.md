# Estrategia y Plan de Implementación: Rey Guerrero - Sabores de Resistencia

## 1. El Contexto del Mercado: Tráfico y Flujo (Colombia y LATAM)

### TOP 10 Sitios Web de Restaurantes
**En Colombia:** Marcas como Frisby, Crepes & Waffles, McDonald's, Domino's, KFC y El Corral dominan el flujo.
**En LATAM:** Grandes agregadores (iFood, PedidosYa, Rappi) y cadenas globales (McDonald's, Burger King) acaparan el tráfico.

### Puntos en Común que Garantizan el Flujo
*   **En Colombia:** Dominio del canal de delivery propio, fuerte SEO local (hiper-localización por sucursales), integración masiva con WhatsApp para transacciones y checkout sin fricción (PSE).
*   **En LATAM:** Estrategia "App-First", SEO de cupones ("Coupon SEO") muy agresivo, rendimiento optimizado para conexiones móviles lentas (PWA, tiempos de carga rápidos) y omnicanalidad (Click & Collect).

---

## 2. El Contraste Estratégico: El "Alma" vs. La "Máquina"

Tenemos dos visiones de auditoría que deben fusionarse para crear el landing page más viral y ganador de Colombia:

### A. Auditoría Narrativa y Cultural (El "Alma")
*   **Enfoque:** Branding, relaciones públicas y autoridad global.
*   **Objetivo:** Contar la historia de la diáspora africana y exaltar el Premio Gourmand World Cookbook Awards 2025 del libro *Sabores de Resistencia*. 
*   **El Insight:** El sitio web no es un restaurante; es un **manifiesto**, un archivo cultural, y una plataforma diplomática.

### B. Auditoría SEO y Data (La "Máquina")
*   **Enfoque:** Tráfico, conversión, velocidad y arquitectura técnica.
*   **Objetivo:** Eliminar obstáculos técnicos (como el menú en PDF de Issuu), estructurar los datos locales (Schema.org) y crear embudos de conversión trackeables.
*   **El Insight:** De nada sirve un manifiesto hermoso si Google no lo indexa o si la web tarda 6 segundos en cargar en un celular.

**🎯 La Fusión:** Vamos a construir un **"Documental Interactivo Transaccional"**. Un landing page inmersivo (con scroll narrativo) que te atrape con la historia y el manifiesto, pero que bajo el capó tenga un SEO técnico implacable y motores de conversión.

---

## 3. Plan de Implementación Técnica (Para Claude Code)

Este plan está diseñado para ejecutarse fase por fase utilizando **HTML5, CSS3 (Vanilla con Custom Properties) y JavaScript Puro**, garantizando tiempos de carga por debajo de los 1.5 segundos.

### FASE 1: Fundación y Design System (Setup)
**Objetivo:** Crear la base técnica, variables de diseño (colores tierra, fuego, océano oscuro, tipografía elegante) y la estructura de archivos.
*   **Front-End:**
    *   Crear `index.html` con toda la semántica moderna (`<header>`, `<main>`, `<article>`, `<section>`, `<footer>`).
    *   Crear `styles/variables.css`: Definir paleta de colores (ej. `#1A110D` para fondos oscuros de "fogón", tonos arcilla para acentos). Definir tipografías (una Serif con mucha personalidad para los títulos del manifiesto, y una Sans-Serif geométrica para lectura).
    *   Crear `styles/global.css` (Resets, tipografía base).
*   **Back-End / SEO:**
    *   Inyectar etiquetas `<meta>` Open Graph y Twitter Cards (Título: *Rey Guerrero | Sabores de Resistencia & Afrodiaspora Cuisine*).

### FASE 2: El Hero Inmersivo y Autoridad Inmediata
**Objetivo:** El "Efecto Wow" que enganche al usuario en el primer segundo.
*   **Front-End (HTML/CSS):**
    *   Implementar un hero full-screen (`100vh`) con un video de fondo comprimido (fogón, manos, mar). CSS: `object-fit: cover` con un *overlay* oscuro.
    *   Maquetar los sellos de autoridad: **"Gourmand World Cookbook Awards 2025 - Best in the World"**.
*   **Front-End (JS):**
    *   Implementar un *Intersection Observer* sencillo para que el texto *"Cocinar es recordar. Y recordar es resistir."* haga un *fade-in* suave.

### FASE 3: El Manifiesto Narrativo (Scroll Storytelling)
**Objetivo:** Desarrollar el texto literario del manifiesto utilizando el scroll como revelador de la historia.
*   **Front-End (HTML/CSS):**
    *   Usar `<article>` para el Manifiesto.
    *   Diseño asimétrico (Grid layout) combinando fragmentos de texto con retratos en blanco y negro de las cocineras tradicionales (Nidia, Esperanza, Isabel).
*   **Front-End (JS):**
    *   Programar animaciones al hacer scroll (Reveal on Scroll). Los párrafos deben aparecer sutilmente (`transform: translateY(20px); opacity: 0;`).

### FASE 4: El Ecosistema (El Libro, Investigación y Experiencias)
**Objetivo:** Estructurar las 4 capas del proyecto (Libro, Afrodiaspora Cuisine, Restaurante, Diplomacia).
*   **Front-End:**
    *   Crear una sección modular (CSS Grid) para separar visualmente los ejes.
    *   **El Libro:** Maquetar un mock-up 3D estático del libro flotando al lado de un fragmento potente.
    *   **El Menú (Sustituyendo a Issuu):** Crear un modal dinámico o una sub-página donde los platos estén estructurados en HTML puro (Ej: `<h3>Arroz Arrecho</h3><p>...</p>`) para indexación SEO.

### FASE 5: Motor de Conversión y Back-End Ligero
**Objetivo:** Reemplazar los enlaces ciegos de WhatsApp por un sistema que filtre prospectos y mida conversiones.
*   **Front-End (Formularios y UX):**
    *   Abrir un Modal nativo HTML5 al clicar "Reservar/Contacto" que pregunte: *¿Motivo? (Cena, Evento Corporativo, Prensa)*.
*   **Back-End / Integración JS:**
    *   Capturar los datos del formulario con JS puro y enviar un evento a Google Analytics (`dataLayer.push({'event': 'lead'})`).
    *   Generar el enlace de WhatsApp dinámicamente con un mensaje pre-llenado tras capturar el evento, o conectar con **Netlify Forms / Formspree** para envíos de prensa y alianzas directos al correo.

### FASE 6: Optimización Técnica (SEO Avanzado)
**Objetivo:** Garantizar la lectura de Google sobre la autoridad de la página.
*   **SEO:**
    *   Inyectar **JSON-LD Schema Markup** en el `<head>`: `Person` schema (Rey Guerrero), `Book` schema ("Sabores de Resistencia") y `Restaurant` schema (sede en Bogotá).
    *   Optimizar imágenes a formato `.webp` con lazy loading nativo (`loading="lazy"`).

---

## Prompt Inicial Sugerido para Claude Code

> *"Claude, actúa como un Frontend Engineer Senior. Vamos a crear la estructura base para el landing page inmersivo de Rey Guerrero (reyguerrero.co). El stack es HTML5, CSS3 Vanilla (usando variables) y JS puro. Crea un index.html semántico, un archivo global.css con un design system basado en 'Quiet Luxury' y estética Afro-Pacífica (colores oscuros, fuego, acentos tierra), y configura los metadatos SEO iniciales. El objetivo es que la página cargue en menos de 1 segundo y soporte una estructura narrativa de scroll largo."*

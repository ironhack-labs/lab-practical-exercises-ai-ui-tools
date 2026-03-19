# Lab AI UI Tools — Pruebas con Herramientas de IA

Documentación de pruebas realizadas con herramientas de IA para el desarrollo de landing pages,
como parte del Lab | Practical Exercises with AI UI Tools.

---

## Introducción

En este lab exploramos herramientas como **GitHub Copilot**, **Claude (Anthropic)**, **Stitch** y
**Qwen LM Studio** para generar código HTML, CSS y diseños. El objetivo es comparar su efectividad,
facilidad de uso y calidad de resultados.

---

## Herramientas Probadas

### 1. GitHub Copilot

> Integrado en VS Code · ~10-15 min

**Tarea:** Generar estructura básica HTML para una landing page.

**Resultado:** HTML completo con header, hero, tres cards, footer, CSS inline, media queries y efectos hover.

|                |                                                            |
| -------------- | ---------------------------------------------------------- |
| ✅ Ventajas    | Rápido, integrado en el editor, sugerencias en tiempo real |
| ⚠️ Desventajas | Requiere edición manual para ajustes finos                 |
| ⭐ Calidad     | Buena — necesita validación manual                         |

---

### 2. Claude (Anthropic) — CSS Components

> Interfaz web · Tiempo variable

**Tarea:** Generar CSS para componentes (card layout responsive, button hover animation).

**Resultado:** CSS para un grid flexible con animaciones suaves y componentes bien estructurados.

|                |                                                   |
| -------------- | ------------------------------------------------- |
| ✅ Ventajas    | Explicaciones detalladas, código bien documentado |
| ⚠️ Desventajas | Menos integrado en el workflow del IDE            |
| ⭐ Calidad     | Alta en legibilidad y mantenibilidad              |

---

### 3. Stitch — Diseño Visual

> ~5 minutos

**Tarea:** Mockup visual para una landing de evento de videojuegos (_Cyber Pulse Elite Tournament_).

**Resultado:** Diseño moderno con:

- Header con logo, navegación y botón de registro
- Hero con título, subtítulo, botones CTA e imagen de personaje
- Cards para juegos destacados (Valorant, League of Legends, CS2)
- Paleta de colores y tipografías sugeridas por IA
- UI/UX coherente y profesional — estilo eSports

|                |                                                                              |
| -------------- | ---------------------------------------------------------------------------- |
| ✅ Ventajas    | Diseño impactante en minutos, sugerencias automáticas de paleta y tipografía |
| ⚠️ Desventajas | Solo visual — requiere exportación manual a HTML/CSS                         |
| ⭐ Calidad     | Muy alta a nivel visual. Ideal para inspirar la implementación               |

![Mockup generado por Stitch](/image.png)

---

### 4. Qwen LM Studio — Modelo Local

> ~10 min (con varios intentos)

**Tarea:** Landing page con `index.html` y `main.css` separados.

**Resultado:** Landing page con:

- Header con toggle light/dark mode (JS parcial)
- Hero con animación de entrada, badge de versión y botón CTA con efecto neón
- Sección de features con tres cards (icono, título, descripción)
- Footer con información de contacto
- CSS avanzado: glassmorphism, grid responsivo, variables CSS, efectos hover

|                |                                                                                                     |
| -------------- | --------------------------------------------------------------------------------------------------- |
| ✅ Ventajas    | Funciona offline, código limpio, separación correcta de estilos, diseño más profesional que Copilot |
| ⚠️ Desventajas | Se ralentiza con contexto extenso (CPU al 200%), integración JS incompleta, requiere paciencia      |
| ⭐ Calidad     | Muy alta en diseño — limitada en integración JS completa                                            |

> 📁 Archivos: `LM Studio/index.html` · `LM Studio/main.css`

---

### 5. Claude (Anthropic) — Landing Spotify

> ~10 min + retoques manuales

**Prompt usado:**

> _"Crea una landing de Spotify con los recursos proporcionados: mínimo 3 tarjetas, CSS personalizado,
> al menos una animación, efectos hover en nav y tarjetas, y un tooltip en el footer indicando que
> fue generado por Claude."_

**Resultado:** Landing page completa con:

- Header fijo con logo, navegación, login/signup y efectos hover
- Hero con fondo animado (zoom), badge pulsante, título y botones CTA
- 3 cards con imágenes, hover animado y scroll reveal
- CSS avanzado: variables, animaciones (fade, zoom, pulse), grid responsivo, scrollbar custom
- Strip de estadísticas con contadores animados
- Footer con badge tooltip _"Hecho con IA · Claude Sonnet · Anthropic"_
- JavaScript para scroll reveal y animaciones de entrada

|                |                                                                                                  |
| -------------- | ------------------------------------------------------------------------------------------------ |
| ✅ Ventajas    | Resultado visualmente impactante, cumple todos los requisitos, añade detalles extra sin pedirlos |
| ⚠️ Desventajas | Código extenso, puede ser complejo de mantener si se busca simplicidad                           |
| ⭐ Calidad     | Muy alta — diseño profesional, animaciones modernas, estructura sólida                           |

> 📁 Archivo: `Claude/spotify-landing.html`

![Cards generadas por Claude — Landing Spotify](/Claude/image.png)

---

## Comparación General

| Herramienta    | Velocidad     | Calidad visual | Integración    | Offline |
| -------------- | ------------- | -------------- | -------------- | ------- |
| GitHub Copilot | ⚡ Muy rápido | ⭐⭐⭐         | ✅ IDE nativo  | ❌      |
| Claude (web)   | 🕐 Rápido     | ⭐⭐⭐⭐⭐     | ⚠️ Manual      | ❌      |
| Stitch         | ⚡ Muy rápido | ⭐⭐⭐⭐⭐     | ⚠️ Solo diseño | ❌      |
| Qwen LM Studio | 🕐 Lento      | ⭐⭐⭐⭐       | ✅ Local       | ✅      |

---

## Conclusiones

La IA es una herramienta genuinamente útil, pero su valor real depende del contexto en el que se aplique.

### ✅ Donde brilla

- **Autocompletado contextual** — Herramientas como Windsurf o Copilot aprenden tu estilo y se convierten en un copiloto natural dentro del IDE.
- **Prototipado rápido** — Perfecta para cuando no sabes por dónde empezar. Te da una base visual e ideas concretas en segundos.
- **Enfoque de diseño** — Lo más valioso: ver cómo la IA aborda un problema desde un ángulo que quizás tú no habías considerado.

### ⚠️ Donde flaquea

- **Proyectos existentes** — Sin contexto suficiente del código base, puede romper más de lo que arregla.
- **Generación masiva sin criterio** — Producir código en exceso sin entender el proyecto no siempre es productivo ni mantenible.

### 💡 Conclusión final

> La IA no reemplaza al programador — lo potencia.
> Úsala para explorar, prototipar e inspirarte. La arquitectura, la lógica y las decisiones importantes siguen siendo tuyas.

---

## Archivos del Proyecto

- `index.html` — Landing page final
- `Claude/spotify-landing.html` — Landing Spotify generada por Claude
- `LM Studio/index.html` + `main.css` — Landing generada con Qwen local
- `README.md` — Instrucciones del lab

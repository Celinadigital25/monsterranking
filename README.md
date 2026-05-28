# 🟢 MonsterRanking

**Tu ranking personal de Monster Energy Drinks**

App web interactiva donde podés puntuar y rankear las distintas variedades de Monster Energy, ver tu podio personal, comparar con los votos de otros usuarios y explorar las latas coleccionables más buscadas.

🔗 **[Ver demo en vivo](https://celinadigital25.github.io/monsterranking/)** *(actualizar con tu link de GitHub Pages)*

---

## ✨ Funcionalidades

- **🗳️ Sistema de votación** — Puntuá cada Monster del 1 al 10, indicá cuándo la probaste, si la repetirías y si te gustó el diseño
- **📊 Barra de progreso** — Muestra cuántas Monsters completaste antes de enviar
- **✅ Validación de formulario** — Mensajes de error claros si falta algún campo
- **🏆 Podio personal** — Tus 3 Monsters favoritas según tu puntaje, con medallas y emojis
- **📈 Ranking global** — Promedio de votos de todos los usuarios que usaron la app
- **🎨 Galería coleccionable** — Las 5 latas más buscadas con año, rareza y descripción
- **💾 Persistencia** — Los votos se guardan en `localStorage`, no se pierden al cerrar el navegador
- **🚫 Un voto por usuario** — Si ya votaste, podés ver tus respuestas pero no modificarlas

---

## 🛠️ Tecnologías

| Tecnología | Uso |
|---|---|
| **Vue 3** (CDN) | Reactividad, componentes, directivas |
| **JavaScript vanilla** | Lógica de negocio, computed properties |
| **CSS puro** | Estilos, variables de color, diseño responsivo |
| **localStorage** | Persistencia de votos sin backend |
| **HTML5** | Estructura semántica |

> Sin frameworks de build. Corre directamente en el navegador abriendo `index.html`.

---

## 📁 Estructura del proyecto

```
monsterranking/
├── index.html        → Estructura HTML y plantillas Vue
├── style.css         → Estilos y variables de color
├── app.js            → Lógica Vue (componentes, datos, métodos)
└── img/
    ├── mango-loco.png
    ├── pipeline-punch.png
    ├── ultra-watermelon.png
    └── ... (15 imágenes en total)
```

---

## 🧩 Componentes Vue

| Componente | Descripción |
|---|---|
| `tarjeta-monster-form` | Tarjeta individual con formulario de votación por Monster |
| `tarjeta-podio` | Muestra una posición del podio (propio o global) |
| `tarjeta-coleccionable` | Tarjeta de lata coleccionable con imagen, rareza y descripción |

---

## 🚀 Cómo correrlo

1. Cloná el repositorio:
   ```bash
   git clone https://github.com/Celinadigital25/monsterranking.git
   ```
2. Abrí `index.html` en tu navegador

No necesita servidor ni instalación de dependencias.

---

## 💡 Posibles mejoras

- Backend con Node.js para votos reales persistidos en base de datos
- Autenticación de usuario para que el ranking global sea más confiable
- Página de resultados con gráficos (Chart.js)
- Agregar más variedades de Monster
- Diseño responsive mejorado para mobile

---

*Proyecto académico — Desarrollo Web Full Stack*

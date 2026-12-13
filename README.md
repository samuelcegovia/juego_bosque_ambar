# 🌲 Bosque Ámbar — Mundo Abierto

> Juego 3D de **mundo abierto** en el navegador: terreno procedural con
> semilla, bosque instanciado, **12 espíritus dorados** que recoger,
> energía para correr, salto, lago vadeable, brújula + minimapa y
> **audio 100% sintetizado** con WebAudio.
> three.js (CDN) + JavaScript vanilla · el juego vive en un solo `index.html`.

[![License: GPL v3](https://img.shields.io/badge/License-GPLv3%20%2B%20atribuci%C3%B3n-blue.svg)](licence)
![three.js](https://img.shields.io/badge/three.js-r160-000000?logo=threedotjs&logoColor=white)
![JS](https://img.shields.io/badge/JS-vanilla%20ES%20Modules-F7DF1E?logo=javascript&logoColor=black)
![WebGL](https://img.shields.io/badge/WebGL-mundo%203D-990000?logo=webgl&logoColor=white)

**Proyecto Original creado por Samuel A. Cegovia C.** · 2026 ·
📧 [samuel.cegovia@gmail.com](mailto:samuel.cegovia@gmail.com)

---

## ✨ Características

- **Mundo procedural con semilla**: terreno, praderas, ~4.400 árboles
  (pinos, robles, abedules), rocas, hierba, flores, nubes, luciérnagas,
  mariposas y pájaros; generación pesada en un **Web Worker** (la UI nunca
  se congela).
- **Bucle de juego completo**: recoge los 12 espíritus dorados → victoria
  con estadísticas (tiempo, recorrido, saltos) → exploración libre o
  **Nuevo mundo** con otra semilla.
- **Movimiento con feeling**: caminar / correr con energía, salto con
  coyote-time y buffer, pendientes que frenan, lago vadeable con ondas,
  colisiones con árboles y rocas.
- **HUD vivo**: objetivo con marcas, brújula con rombos ámbar hacia los
  espíritus, minimapa prerrenderizado, energía, estado y avisos (toasts).
- **Cámara orbital** con arrastre + rueda, centrado tras el personaje (`C`),
  intro cinematográfica y tamaño del personaje ajustable en caliente.
- **Audio sintetizado** (sin archivos): viento, lago, pasos por superficie,
  saltos, pájaros posicionales, recogida y fanfarria de victoria.
- **Calidad gráfica** Alta / Media / Baja (pixel ratio, bloom, sombras,
  densidad de hierba/partículas) y **preferencias persistentes**
  (volumen, sensibilidad, invertir Y, FPS, tamaño).
- **Móvil**: joystick virtual + botones de correr y saltar.
- **Aviso legal integrado**: pie con licencia en la pantalla principal y
  modal con el texto íntegro (módulo `license.js`, independiente del juego).

## 🎮 Cómo se juega

1. Entra al bosque y sigue los **rombos ámbar** de la brújula (o los puntos
   dorados del minimapa) para encontrar los **12 espíritus**.
2. Correr (`Shift`) consume **energía**: camina o descansa para recuperarla.
3. Al reunirlos todos, el bosque despierta: estadísticas, fuegos artificiales
   y opción de seguir explorando o generar **✨ Nuevo mundo**.

## ⌨️ Controles

| Tecla / gesto | Acción |
|---|---|
| `W A S D` / flechas | Caminar |
| `Shift` | Correr (consume energía) |
| `Espacio` | Saltar |
| Arrastrar ratón | Mirar alrededor |
| Rueda | Acercar / alejar cámara |
| `C` | Centrar cámara tras el personaje |
| `M` | Silenciar / activar sonido |
| `Esc` | Pausa (ajustes, tamaño, nuevo mundo) |

**Móvil**: joystick izquierdo para moverse · 🏃 correr · ⤴ saltar ·
arrastrar en la zona derecha para mirar.

## 📋 Requisitos

| Componente | Notas |
|---|---|
| Navegador moderno | Chrome, Edge, Firefox o Safari con WebGL e *import maps* |
| Conexión a Internet | three.js, el modelo RobotExpressive y las fuentes se cargan desde CDN |
| Servidor local (recomendado) | Apache, Nginx o `php -S` (evita restricciones de `file://`) |

## 🚀 Ejecutar en local

```bash
git clone https://github.com/samuelcegovia/juego_bosque_ambar.git
cd juego_bosque_ambar
php -S localhost:8000        # o sírvelo con tu Apache/Nginx habitual
```

Abre `http://localhost:8000/` y pulsa **🌲 Entrar al bosque**.

## 🗂 Estructura

```
├── index.html      # Juego completo (three.js + WebAudio, un solo archivo)
├── license.js      # Aviso legal + modal de licencia (independiente del juego)
├── licence         # GNU GPLv3 + término adicional de atribución §7(b)
├── README.md
├── CONTRIBUTING.md
├── .gitignore
└── capturas/       # Capturas de pantalla
```

## 🖼 Capturas

| | |
|---|---|
| ![Captura 1](capturas/captura1.png) | ![Captura 2](capturas/captura2.png) |

![Captura 3](capturas/captura3.png)

## 🧩 Recursos de terceros

- **three.js** (r160) — licencia MIT, vía CDN jsdelivr.
- **RobotExpressive.glb** — modelo de los ejemplos oficiales de three.js.
- **Nunito** y **Cinzel** — tipografías libres (SIL OFL) vía Fontsource.
- **Audio** — 100% sintetizado en tiempo real con WebAudio (obra propia).

## 📜 Licencia

Este proyecto se distribuye bajo **GNU GPLv3** con un **término adicional
de atribución conforme a la sección 7(b)** (ver [licence](licence)):

- ✅ Puedes **descargar, usar, estudiar, modificar y redistribuir** el código
  (incluso comercialmente).
- 🔁 **Copyleft**: toda versión distribuida (original o modificada) debe
  seguir bajo GPLv3 y con el código fuente disponible. No puede cerrarse.
- ✍️ **Atribución obligatoria**: toda copia, versión modificada o proyecto
  derivado debe conservar, en el código y en los avisos legales visibles
  (el pie de la pantalla principal y el modal «Licencia y créditos»):

  > **«Proyecto Original creado por Samuel A. Cegovia C.»**

- 🤝 **Comparte tus mejoras**: envía los cambios al repositorio oficial
  (pull request) o al correo del autor. Consulta [CONTRIBUTING.md](CONTRIBUTING.md).

## 👤 Autor

**Samuel A. Cegovia C.** — desarrollo inicial 2026
📧 [samuel.cegovia@gmail.com](mailto:samuel.cegovia@gmail.com) ·
🐙 [@samuelcegovia](https://github.com/samuelcegovia)

Si este proyecto te resulta útil, ¡una ⭐ en el repositorio se agradece!
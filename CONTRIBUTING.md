# 🤝 Cómo contribuir

¡Gracias por querer mejorar **Bosque Ámbar**!

## Flujo recomendado

1. Abre un *issue* describiendo el bug o la mejora (si es grande, coméntala antes).
2. Haz *fork* del repositorio y crea una rama: `git checkout -b mejora/mi-cambio`.
3. Haz tus cambios siguiendo el estilo del proyecto (ver abajo).
4. Envía un **pull request** al repositorio oficial:
   `https://github.com/samuelcegovia/juego_bosque_ambar`

## Norma del proyecto: comparte tus mejoras

Este proyecto nació para ser útil a la comunidad. Si mejoras o corriges
algo, **compártelo con el autor original**: mediante pull request (preferido)
o escribiendo a **samuel.cegovia@gmail.com**.

Recuerda además que la licencia **GPLv3 ya te obliga legalmente** a publicar
el código fuente de cualquier versión que distribuyas, bajo la misma licencia.

## Atribución (obligatoria · GPLv3 §7(b))

Toda copia, versión modificada o proyecto derivado debe conservar, en el
código fuente y en los avisos legales visibles de la interfaz (el pie de la
pantalla principal y el modal «Licencia y créditos»), el texto:

> «Proyecto Original creado por Samuel A. Cegovia C.»

No elimines ni sustituyas esa atribución; puedes añadir la tuya propia
como contribuidor.

## Estilo de código

- **JS vanilla**: el juego vive en `index.html` (módulo ES con three.js vía
  import map); nada de frameworks.
- La generación pesada del mundo va en **Web Worker**: no la muevas al hilo
  principal.
- Comentarios en **español**, claros y orientados a mejoras futuras.
- La licencia vive en `license.js`, **independiente del juego**: no mezcles
  lógica legal con la lógica de juego ni toques sus estados.
- Respeta el rendimiento: calidades Alta/Media/Baja y `prefers-reduced-motion`.

Al enviar un pull request aceptas que tu contribución se distribuya bajo
la licencia GPLv3 del proyecto (con su término de atribución).
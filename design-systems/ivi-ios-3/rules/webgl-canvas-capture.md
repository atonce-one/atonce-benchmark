---
tags: [pages]
description: A WebGL canvas must keep its drawing buffer, or the exported screen shows a black rectangle where the shader was.
---

# A canvas that survives being exported

A screen on the canvas is not a live page — it is an export of one. Anything drawn with WebGL is
read back out of the canvas during that export, and by default the browser throws the drawing buffer
away as soon as the frame is composited. The read then returns black.

## The context

```tsx
const context = canvas.getContext("webgl2", { preserveDrawingBuffer: true });
```

- **`preserveDrawingBuffer: true` on every WebGL context**, `webgl` and `webgl2` alike. Without it the
  exported screen has a black rectangle exactly where the shader is, while the live page looks right —
  which is why it goes unnoticed until someone opens the exported frame.
- Keep drawing every frame as usual; the flag only stops the buffer from being discarded.
- 2D canvases (`getContext("2d")`) need nothing: their buffer is already readable.

## Why it is worth it

The export can then read the canvas directly instead of photographing the page around it. Measured on
a full-screen shader: 8.5s to export the screen with the buffer discarded, 4.7s when it is kept.

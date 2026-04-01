import { GameCanvas, GameInterface } from "simple-canvas-library";

let gi = new GameInterface({
  autoresize: true,
  fullscreen: true,
});

gi.addTopBar().addTitle("My Game");
gi.addDrawing(
  function ({ ctx, width, height, elapsed }) {
    // Draw "Hello World" at mid point
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffff00';
    ctx.font = '48px sans-serif';
    let offset = (elapsed / 100) % (height / 2);
    ctx.fillText("Hello World", width / 2, height / 2 + offset);
  }
)

gi.run();
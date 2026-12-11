"use strict";
const byId = id => document.getElementById(id);
const canvas = byId("scene");
const ctx = canvas.getContext("2d");
const nodes = [
  {x: 110, y: 142, label: "Клієнт"},
  {x: 450, y: 78, label: "Маршрутизатор"},
  {x: 790, y: 142, label: "Сервер"}
];
const speeds = [1, 2, 4];
let speedIndex = 0, position = 0, deliveries = 0;
let running = false, previous = null, frame = 0;
ctx.scale(2, 2);
ctx.textAlign = "center";
ctx.lineJoin = ctx.lineCap = "round";

function box(x, y, w, h, r, color, fill = true) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  if (fill) { ctx.fillStyle = color; ctx.fill(); }
  else { ctx.strokeStyle = color; ctx.stroke(); }
}
function drawNode(node, i) {
  ctx.save();
  ctx.translate(node.x, node.y);
  const mint = "#77ebc7";
  ctx.lineWidth = 2.5;
  box(-37, -37, 74, 74, 20, "#17435a");
  box(-37, -37, 74, 74, 20, "#428e96", false);
  if (i === 0) {
    box(-20, -16, 40, 27, 3, mint, false);
    box(-2, 12, 4, 6, 1, mint);
    box(-12, 17, 24, 3, 1, mint);
  } else if (i === 1) {
    box(-22, -4, 44, 17, 4, mint, false);
    for (const x of [-17, 14]) box(x, -19, 3, 14, 1, mint);
    for (const x of [-16, -9, -2]) box(x, 3, 4, 4, 2, mint);
  } else {
    for (const y of [-18, 3]) {
      box(-20, y, 40, 15, 3, mint, false);
      box(-15, y+5, 5, 5, 2, mint);
      box(0, y+6, 14, 3, 1, mint);
    }
  }
  ctx.font = "bold 20px Arial";
  ctx.fillStyle = "white";
  ctx.fillText(node.label, 0, 68);
  ctx.restore();
}

function draw() {
  ctx.clearRect(0, 0, 900, 260);
  ctx.fillStyle = "#285069";
  for (let x = 10; x < 900; x += 20)
    for (let y = 10; y < 260; y += 20) ctx.fillRect(x,y,1.6,1.6);
  const segment = Math.floor(position * 2);
  const a = nodes[segment], b = nodes[segment + 1];
  const t = position * 2 - segment;
  const x = a.x + (b.x - a.x) * t;
  const y = a.y + (b.y - a.y) * t;
  ctx.beginPath();
  ctx.moveTo(nodes[0].x, nodes[0].y);
  for (const n of nodes.slice(1)) ctx.lineTo(n.x,n.y);
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#7796b0";
  ctx.setLineDash([6, 8]);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(nodes[0].x, nodes[0].y);
  if (segment) ctx.lineTo(a.x, a.y);
  ctx.lineTo(x, y);
  ctx.strokeStyle = "#74ebc5";
  ctx.stroke();
  nodes.forEach(drawNode);
  box(x-19, y-19, 38, 38, 18, "#ffae4240");
  box(x-11, y-9, 22, 18, 4, "#ffb24b");
  box(x-6, y-4, 12, 3, 1, "#844718");
  box(x-6, y+2, 8, 3, 1, "#844718");
  box(310, 227, 280, 6, 3, "#35556f");
  box(310, 227, 280*position, 6, 3, "#ffc269");
}
function controls() {
  byId("start").disabled = running;
  byId("pause").disabled = !running;
  byId("speed").textContent = "Швидкість ×" + speeds[speedIndex];
  byId("status").textContent = (running ? "Передавання" : "Зупинено") +
    " · Доставлено: " + deliveries;
}
function tick(now) {
  if (previous !== null) position += (now - previous) * speeds[speedIndex] / 6000;
  previous = now;
  if (position >= 1) {
    deliveries += Math.floor(position);
    position %= 1;
    controls();
  }
  draw();
  frame = requestAnimationFrame(tick);
}
function pause() {
  cancelAnimationFrame(frame);
  running = false;
  previous = null;
  controls();
}
byId("start").addEventListener("click", () => {
  if (running) return;
  running = true;
  controls();
  frame = requestAnimationFrame(tick);
});
byId("pause").addEventListener("click", pause);
byId("reset").addEventListener("click", () => {
  pause();
  position = deliveries = speedIndex = 0;
  draw();
  controls();
});
byId("speed").addEventListener("click", () => {
  speedIndex = (speedIndex + 1) % speeds.length;
  controls();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden && running) pause();
});
draw();
controls();

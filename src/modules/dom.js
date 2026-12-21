//Dom.js

const container = document.getElementById("container");

const canvas = document.createElement("div");
canvas.id = 'canvas';
container.appendChild(canvas);


const btn = document.createElement("button");
btn.textContent = "Click Me";
btn.style.padding = "20px"
btn.style.fontSize = "15px";
btn.id = 'drag-button';
 container.appendChild(btn);





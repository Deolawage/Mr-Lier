//Dom.js

import { enableDrag } from './drag.js'; 
import { getRandomColor } from "./color.js";  


const container = document.getElementById("container");


const btn = document.createElement("button");
btn.textContent = "Click Me";
btn.style.padding = "20px"
btn.style.fontSize = "15px";
btn.id = 'drag-button';


const canvas = document.createElement("div");
canvas.id = 'canvas';

canvas.appendChild(btn);
container.appendChild(canvas);

// Enable drag functionality
const dragState = enableDrag(btn);


// Initialise color functionality

btn.addEventListener("click", (e) => {
e.preventDefault();

const wasDragged = dragState.getHasDragged();
  dragState.resetHasDragged();
  
if (wasDragged) {
    return;
}
const randomColor = getRandomColor();

btn.style.color = randomColor;
btn.style.backgroundColor = randomColor;

console.log(randomColor);

});






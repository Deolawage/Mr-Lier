
//const btn = document.getElementById("dragButton");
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


 //getRandomColor Logic.
btn.addEventListener("click", (e) => {
e.preventDefault();
if (hasDragged) return;
btn.style.color = getRandomColor();
btn.style.backgroundColor = getRandomColor();

console.log(getRandomColor());

});
 

function getRandomColorValue(){
    return Math.floor(Math.random() * 256);
}

function getRandomColor(){
    const r = getRandomColorValue();
    const g = getRandomColorValue();
    const b = getRandomColorValue();

    return `rgb(${r}, ${g}, ${b})`;
}


let colorIndex = 0;

// Track drag state
let isDragging = false;
let startX, startY;
let currentX = 0, currentY = 0;
let hasDragged = false;



// 2. DRAG LOGIC (Pointer Events handle both mouse and touch)
btn.addEventListener('pointerdown', (e) => {
  isDragging = true;
  hasDragged = false;
  
  // Save starting point relative to offset
  startX = e.clientX - currentX;
  startY = e.clientY - currentY;
  
  btn.setPointerCapture(e.pointerId);
});

btn.addEventListener('pointermove', (e) => {
  if (!isDragging) return;
  
  const dx = e.clientX - startX;
  const dy = e.clientY - startY;
  
  // Mark as dragged if moved more than 3px
  if (Math.abs(dx - currentX) > 3 || Math.abs(dy - currentY) > 3) {
    hasDragged = true;
  }
  
  currentX = dx;
  currentY = dy;
  
  // Move button on canvas
  btn.style.transform = `translate(calc(-50% + ${currentX}px), calc(-50% + ${currentY}px))`;
});

btn.addEventListener('pointerup', (e) => {
  isDragging = false;
  btn.releasePointerCapture(e.pointerId);
});

export { getRandomColor, getRandomColorValue };
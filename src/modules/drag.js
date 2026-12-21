//drag.js


// Track drag state
let initialX= 0;
let initialY = 0;
let isDragging = false;
let startX, startY;
let currentX = 0, currentY = 0;
let hasDragged = false;



// 2. DRAG LOGIC (Pointer Events handle both mouse and touch)
export function enableDrag(btn) {

// Handle pointer down
  function handleDragStart(e) {
    isDragging = true;
    hasDragged = false;

    // Store initial pointer coordinates
    initialX = e.clientX;
    initialY = e.clientY;

    // Save starting point relative to offset
    startX = e.clientX - currentX;
    startY = e.clientY - currentY;

    // Capture pointer
    e.currentTarget.setPointerCapture(e.pointerId);
  }


function handleDragMove(e) {
  if (!isDragging) return;
  
  const dx = e.clientX - startX;
    const dy = e.clientY - startY;

 //calculate the distance moved from the initial pointer down position

  const distance = Math.hypot(
    e.clientX - initialX,
    e.clientY - initialY
);
  
  
if (distance > 3) {
    hasDragged = true;
}
  
  currentX = dx;
  currentY = dy;
  
  // Move button on canvas
  e.currentTarget.style.transform = `translate(calc(-50% + ${currentX}px), calc(-50% + ${currentY}px))`;
};



// Handle drag end or cancellation
function handleDragEnd(e) {
   isDragging = false;
   if (e.currentTarget.hasPointerCapture(e.pointerId)) {
   e.currentTarget.releasePointerCapture(e.pointerId);
   
}

}


[
    ['pointerdown', handleDragStart],
    ['pointermove', handleDragMove]
  ].forEach(([eventType, handler]) => {
    btn.addEventListener(eventType, handler);
  });


 ['pointerup', 'pointercancel'].forEach(eventType => {
        btn.addEventListener(eventType, handleDragEnd);
    });

// Expose drag state
 function getHasDragged() {
    return hasDragged;
}
 function resetHasDragged() {
    hasDragged = false;
}

return{
    getHasDragged,
    resetHasDragged
}


}


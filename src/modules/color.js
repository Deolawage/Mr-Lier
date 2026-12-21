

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



export { getRandomColor, getRandomColorValue };
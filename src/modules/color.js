

 //getRandomColor Logic.

 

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
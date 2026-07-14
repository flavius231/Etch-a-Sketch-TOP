
const container = document.querySelector('.container');
const button = document.querySelector('button');

function createGrid(size) {
    container.innerHTML= '';
    const totalSquares = size * size; 

    for (let i = 0; i < totalSquares; i++) {
        
        const square = document.createElement('div');
        square.classList.add('grid-square');
        const squareSize = 100/size;
        square.style.width = `${squareSize}%`;
        square.style.height = `${squareSize}%`;
        container.appendChild(square);
    }
}

button.addEventListener('click',function(){
    let size = parseInt(prompt("Introdu cate patratele vrei sa aibe gridul pe lungime si latime:"));
    if (isNaN(size) || size < 1 || size > 100) {
        alert("Te rog introdu un număr valid între 1 și 100!");
    } else {
        createGrid(size);
    }
});

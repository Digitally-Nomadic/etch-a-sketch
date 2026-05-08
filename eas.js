'use strict'

let containerAlpha = document.querySelector('.container');

function gridTemplate(square) {
    for (let j = 0; j < square; ++j) {
        let bbyDiv = document.createElement('div');
        bbyDiv.classList.add('secondOrder');
        containerAlpha.appendChild(bbyDiv);
            for (let k = 0; k < square; ++k) {
                let subBbyDiv = document.createElement('div');
                subBbyDiv.classList.add('thirdOrder', 'hovProp');
                subBbyDiv.addEventListener('mouseover', () => {
                let nuSquare = rgbaMatrix();
                subBbyDiv.style.backgroundColor = nuSquare;
              })
                bbyDiv.appendChild(subBbyDiv);
            }
    }
}

gridTemplate(16);

let counter = 0

function rgbaMatrix() {

    if (counter < 10) counter++;

    const a = counter / 10;
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    

    return `rgba(${r},${g},${b},${a})`
}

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
                
                let squareCount = 0;
                subBbyDiv.addEventListener('mouseover', () => {
                    if (squareCount < 10) squareCount++
                subBbyDiv.style.backgroundColor = rgbaMatrix(squareCount);
              })
             bbyDiv.appendChild(subBbyDiv);
        }
    }
}

function rgbaMatrix(count) {

    const a = count / 10;
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    return `rgba(${r},${g},${b},${a})`;
}

gridTemplate(16);

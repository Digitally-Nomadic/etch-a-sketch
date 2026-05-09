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
                subBbyDiv.style.height = '35px'; 
                subBbyDiv.style.width = '35px';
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

let cleanSlateBttn = document.createElement('button');
cleanSlateBttn.textContent = 'New Grid';
cleanSlateBttn.classList.add('cleanSlateBttn');
document.body.appendChild(cleanSlateBttn);
cleanSlateBttn.addEventListener('click', ()=>{
    let oldGrid = document.getElementsByClassName('secondOrder thirdOrder');
    Element.remove(oldGrid)

    let divisor = Number(Math.round(prompt('How many squares per side for new grid?')))
})

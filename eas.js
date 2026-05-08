'use strict'

let containerAlpha = document.querySelector('.container');
containerAlpha.addEventListener

/*
let bbyDiv1 = document.createElement('div');
bbyDiv1.classList.add('secondOrder');
containerAlpha.appendChild(bbyDiv1);

let subBbyDiv1 = [
    document.createElement('div'),
    document.createElement('div'),
    document.createElement('div'),
    document.createElement('div') 
];
subBbyDiv1.forEach(item => {
    item.classList.add('thirdOrder', 'hovProp');
    bbyDiv1.appendChild(item);
});

let bbyDiv2 = document.createElement('div');
bbyDiv2.classList.add('secondOrder');
containerAlpha.appendChild(bbyDiv2);

let subBbyDiv2 = [
    document.createElement('div'),
    document.createElement('div'),
    document.createElement('div'),
    document.createElement('div')
];
subBbyDiv2.forEach(item => {
    item.classList.add('thirdOrder', 'hovProp');
    bbyDiv2.appendChild(item);
});


let bbyDiv3 = document.createElement('div');
bbyDiv3.classList.add('secondOrder');
containerAlpha.appendChild(bbyDiv3);

let subBbyDiv3 = [
    document.createElement('div'),
    document.createElement('div'),
    document.createElement('div'),
    document.createElement('div')
];
subBbyDiv3.forEach(item => {
    item.classList.add('thirdOrder', 'hovProp');
    bbyDiv3.appendChild(item);
});

let bbyDiv4 = document.createElement('div');
bbyDiv4.classList.add('secondOrder',);
containerAlpha.appendChild(bbyDiv4);

let subBbyDiv4 = [
    document.createElement('div'),
    document.createElement('div'),
    document.createElement('div'),
    document.createElement('div')
];
subBbyDiv4.forEach(item =>{
    item.classList.add('thirdOrder', 'hovProp');
    bbyDiv4.appendChild(item);
});
*/

/*    for (let j = 0; j < 16; ++j) {
        let bbyDiv = document.createElement('div');
        bbyDiv.classList.add('secondOrder');
        containerAlpha.appendChild(bbyDiv);
            for (let k = 0; k < 16; ++k) {
                let subBbyDiv = document.createElement('div');
                subBbyDiv.classList.add('thirdOrder', 'hovProp');
                //subBbyDiv.addEventListener('mouseover',)
                bbyDiv.appendChild(subBbyDiv);
            }
    }
*/

function gridTemplate(square) {
    for (let j = 0; j < square; ++j) {
        let bbyDiv = document.createElement('div');
        bbyDiv.classList.add('secondOrder');
        containerAlpha.appendChild(bbyDiv);
            for (let k = 0; k < square; ++k) {
                let subBbyDiv = document.createElement('div');
                subBbyDiv.classList.add('thirdOrder', 'hovProp');
                //subBbyDiv.AddEventListener('mouseover',)
                bbyDiv.appendChild(subBbyDiv);
            }
    }
}

gridTemplate(16);


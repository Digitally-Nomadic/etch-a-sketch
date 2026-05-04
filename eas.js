'use strict'

let containerAlpha = document.querySelector('.container');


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


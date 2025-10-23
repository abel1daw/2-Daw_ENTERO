function hslToRgb(h, s, l) {
    s /= 100;
    l /= 100;

    let num1 = (1 - Math.abs(2 * l - 1)) * s;
    let num2 = num1 * (1 - Math.abs((h / 60) % 2 - 1));
    let num3 = l - num1/2;

    let r1, g1, b1;
    if (0 < h && h < 60)       [r1, g1, b1] = [num1, num2, 0];
    else if (60 <= h && h < 120) [r1, g1, b1] = [num2, num1, 0];
    else if (120 <= h && h < 180) [r1, g1, b1] = [0, num1, num2];
    else if (180 <= h && h < 240) [r1, g1, b1] = [0, num2, num1];
    else if (240 <= h && h < 300) [r1, g1, b1] = [num2, 0, num1];
    else if (300 <= h && h <= 360) [r1, g1, b1] = [num1, 0, num2];

let r = Math.round((r1 + num3) * 255);
    let g = Math.round((g1 + num3) * 255);
    let b = Math.round((b1 + num3) * 255);

    return [ r, g, b ];
}


function changeColor(params) {
    let ErRGB=hslToRgb(TheH.value, TheS.value, TheL.value);

    cuadro_color.style.backgroundColor=`hsl(${TheH.value},${TheS.value}%,${TheL.value}%)`;

    newElement3.textContent=`hsl(${TheH.value}º,${TheS.value}%,${TheL.value}%)`;
    newElement.textContent=`rgb(${ErRGB[0]},${ErRGB[1]},${ErRGB[2]})`;
    newElement2.textContent=`#   ${ErRGB[0].toString(16)}   ${ErRGB[1].toString(16)}   ${ErRGB[2].toString(16)}`;
    

};


let TheH=document.getElementById("red");
let TheS=document.getElementById("green");
let TheL=document.getElementById("blue")


let cuadro_color=document.getElementById("cuadre_color");
let newElement=document.createElement("p");
let newElement2=document.createElement("p");
let newElement3=document.createElement("p");
cuadro_color.style.textAlign="center";

cuadro_color.appendChild(newElement3);
cuadro_color.appendChild(newElement);
cuadro_color.appendChild(newElement2);





TheH.addEventListener("change",changeColor);
TheS.addEventListener("change",changeColor);
TheL.addEventListener("change",changeColor);

function changeToSafeColor(colorrr) {
  return  Math.round(colorrr / 51) * 51;
};

function rgbToHsl(red, gren, blue) {
    red /= 255; gren /= 255; blue /= 255;
    let theMax = Math.max(red, gren, blue);
    let theMin = Math.min(red, gren, blue);
    let dato = theMax - theMin;

    let h = 0;
    if (dato !== 0) {
        if (theMax === red) h = 60 * (((gren - blue) / dato) % 6);
        else if (theMax === gren) h = 60 * (((blue - red) / dato) + 2);
        else h = 60 * (((red - gren) / dato) + 4);
    }
    if (h < 0) h += 360;

    let l = (theMax + theMin) / 2;
    let s = dato === 0 ? 0 : dato / (1 - Math.abs(2 * l - 1));

    return [Math.round(h), +(s * 100).toFixed(1), +(l * 100).toFixed(1)];
}

function changeColor(params) {
    let ErHsl=rgbToHsl(parseInt(TheRed.value), parseInt(TheGreen.value), parseInt(TheBlue.value));

    cuadro_color.style.backgroundColor=`rgb(${TheRed.value},${TheGreen.value},${TheBlue.value})`;

    newElement.textContent=`rgb(${parseInt(TheRed.value)},${parseInt(TheGreen.value)},${parseInt(TheBlue.value)})`;
    newElement2.textContent=`#   ${parseInt(TheRed.value).toString(16)}   ${parseInt(TheGreen.value).toString(16)}   ${parseInt(TheBlue.value).toString(16)}`;
    newElement3.textContent=`hsl(${ErHsl[0]}º,${ErHsl[1]}%,${ErHsl[2]}%)`;

};


function changeSafeColor(params) {
    let ErHsl=rgbToHsl(changeToSafeColor(parseInt(TheRed.value)), changeToSafeColor(parseInt(TheGreen.value)), changeToSafeColor(parseInt(TheBlue.value)));

    safe_cuadro_color.style.backgroundColor=`rgb(${changeToSafeColor(parseInt(TheRed.value))},${changeToSafeColor(parseInt(TheGreen.value))},${changeToSafeColor(parseInt(TheBlue.value))})`;

    safe_newElement.textContent=`rgb(${changeToSafeColor(parseInt(TheRed.value))},${changeToSafeColor(parseInt(TheGreen.value))},${changeToSafeColor(parseInt(TheBlue.value))})`;
    safe_newElement2.textContent=`#   ${changeToSafeColor(parseInt(TheRed.value)).toString(16)}   ${changeToSafeColor(parseInt(TheGreen.value)).toString(16)}   ${changeToSafeColor(parseInt(TheBlue.value)).toString(16)}`;
    safe_newElement3.textContent=`hsl(${ErHsl[0]}º,${ErHsl[1]}%,${ErHsl[2]}%)`;

};


let TheRed=document.getElementById("red");
let TheGreen=document.getElementById("green");
let TheBlue=document.getElementById("blue")

let cuadro_color=document.getElementById("cuadre_color");
let newElement=document.createElement("p");
let newElement2=document.createElement("p");
let newElement3=document.createElement("p");
cuadro_color.style.textAlign="center";

cuadro_color.appendChild(newElement);
cuadro_color.appendChild(newElement2);
cuadro_color.appendChild(newElement3);

let safe_cuadro_color=document.getElementById("cuadre_color_Safe_Color");
let safe_newElement=document.createElement("p");
let safe_newElement2=document.createElement("p");
let safe_newElement3=document.createElement("p");
safe_cuadro_color.style.textAlign="center";
safe_cuadro_color.style.marginTop="1em";


safe_cuadro_color.appendChild(safe_newElement);
safe_cuadro_color.appendChild(safe_newElement2);
safe_cuadro_color.appendChild(safe_newElement3);

//llamadas


TheRed.addEventListener("change",changeColor);
TheGreen.addEventListener("change",changeColor);
TheBlue.addEventListener("change",changeColor);


TheRed.addEventListener("change",changeSafeColor);
TheGreen.addEventListener("change",changeSafeColor);
TheBlue.addEventListener("change",changeSafeColor);
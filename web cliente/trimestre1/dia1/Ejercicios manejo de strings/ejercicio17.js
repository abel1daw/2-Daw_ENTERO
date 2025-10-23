function contadorDeLetras(params,letra) {
    let num=0;
    for (let index = 0; index < params.length; index++) {
        if (params[index]==letra) {
            num++;
        }
    }
    return num;
    
}

function contadorDeLetras2(params2,params,letra) {
    if (contadorDeLetras(params,letra)>contadorDeLetras(params2,letra)) {
        return params;
    } else if (contadorDeLetras(params,letra)<contadorDeLetras(params2,letra)) {
        return params2;
    } else {
        return 'se repiten las mismas veces';
    } 
}

let palabra3='Ana peta';
let palabra2='Ana mana';

console.log(contadorDeLetras(palabra3.toUpperCase(),'a'.toUpperCase()));

console.log(contadorDeLetras2(palabra3.toUpperCase(),palabra2.toUpperCase(),'a'.toUpperCase()));
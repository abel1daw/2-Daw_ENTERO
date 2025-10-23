function tieneLetra(params,letra) {
    if (params.indexOf(letra)==-1) {
        return false;
    } else {
        return true;
    }
}

let palabra='Ana';

console.log(tieneLetra(palabra.toLocaleUpperCase(),'n'.toLocaleUpperCase()));
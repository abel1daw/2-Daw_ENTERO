function generarNombre2(params,params2,params3) {
    let resultado='';
    if (params.length<5||params3.length<5||params2.length<5) {
        resultado= 'error';
    }else{
        resultado=params.charAt(params.length-1).concat(params2.charAt(params2.length-1)).concat(params3.charAt(params3.length-1));
    }
    return resultado;
}
let palabra='Ana';
let palabra2='Ana mena';
let palabra3='Ana peta';
let palabra4='Ana petaa';

console.log(generarNombre2(palabra3,palabra2,palabra4));
console.log(generarNombre2(palabra2,palabra3,palabra));
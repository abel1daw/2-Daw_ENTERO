function generarNombre(params,params2,params3) {
    let resultado='';
    if (params.length<5||params3.length<5||params2.length<5) {
        resultado= 'error';
    }else{
        resultado=params.charAt(0).concat(params2.charAt(0)).concat(params3.charAt(0));
    }
    return resultado;
}
let palabra='Ana';
let palabra2='Ana mena';
let palabra3='Ana peta';
let palabra4='Ana petaa';

console.log(generarNombre(palabra3,palabra2,palabra4));
console.log(generarNombre(palabra2,palabra3,palabra));
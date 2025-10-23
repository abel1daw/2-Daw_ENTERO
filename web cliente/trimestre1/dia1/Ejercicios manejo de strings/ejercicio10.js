function generarNombre2(params,params2,params3) {
    let resultado='';
    if (params.length<5||params3.length<5||params2.length<5) {
        resultado= 'error';
    }else{
        resultado=params.substr(params.length-4,3).concat(params2.substr(params2.length-4,3)).concat(params3.substr(params3.length-4,3));
    }
    return resultado;
}
let palabra='Ana';
let palabra2='Ana mena';
let palabra3='Ana peta';
let palabra4='Ana petaa';
console.log(generarNombre2(palabra3,palabra2,palabra4));
console.log(generarNombre2(palabra2,palabra3,palabra));
function devuelveMasLarga2(params,params2,palabra3) {
    let palabra='';
    let resultado='';
    let array=[params,params2,palabra3];
    if (params.length==params2.length||params.length==palabra3.length||params2.length==palabra3.length) {
        resultado= 'Hay al menos dos cadenas iguales';
    }else{
        let palabra='';
        for (let index = 0; index < 3; index++) {
            palabra=array[index];
            if (palabra.length>resultado.length) {
                resultado=palabra;
            }
        }
    }
    return resultado;
}
let palabra='Ana';
let palabra2='Ana mena';
let palabra3='Ana peta';
let palabra4='Ana petaa';

console.log(devuelveMasLarga2(palabra,palabra2,palabra4));
console.log(devuelveMasLarga2(palabra2,palabra3,palabra));
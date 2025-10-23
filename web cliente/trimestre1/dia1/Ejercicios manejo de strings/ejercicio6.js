function devuelveMasLarga(params,params2) {
    if (params2.length>params.length) {
        return params2;
    }else{
        return params;
    }
    
}
let palabra='Ana';
let palabra2='Ana mena';
let palabra3='Ana peta';

console.log(devuelveMasLarga(palabra,palabra2));
console.log(devuelveMasLarga(palabra2,palabra3));
function devuelveEnesimaLetra(params,nume) {
    return palabra.charAt(nume-1);
}

let palabra='Ana';

console.log(devuelveEnesimaLetra(palabra,2));
function contadorDeLetras(params,letra) {
    let num=0;
    for (let index = 0; index < params.length; index++) {
        if (params[index]==letra) {
            num++;
        }
    }
    return num;
    
}
let palabra3='Ana peta';

console.log(contadorDeLetras(palabra3,'a'));
function cuadrado(num){
    return num**2
}


function aplica_fn(params,numero) {

    return numero(params);
}

console.log(aplica_fn(2,cuadrado));

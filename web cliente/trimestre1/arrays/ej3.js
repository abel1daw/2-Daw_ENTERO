function ordenar_notas(notas) {
    return notas.sort((a,b)=>a-b);
}


const notas=[4, 8, 3, 10, 5];
console.log(ordenar_notas(notas));
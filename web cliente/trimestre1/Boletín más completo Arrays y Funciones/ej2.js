function aprobados(lasNotas) {
    return lasNotas.filter(a=>a>=5);
}

let notas = [5.2, 3.9, 6, 9.75, 7.5, 3, 6.5, 9.75]

console.log(aprobados(notas));

console.log(notas.reduce((a,b)=>a+=b,0)/notas.length);

console.log(Math.max(...notas));

console.log(new Set(notas));

console.log(notas.map(a=>`Nota: ${a}`));

console.log(notas.some(a=>a<5));

console.log(notas.every(a=>a>=3));


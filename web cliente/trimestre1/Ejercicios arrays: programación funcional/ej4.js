const erArray=[1, 2, 3, 4, 5, 6, 7, 8, 9];

let pares=erArray.filter(a=>a%2==0);
let cuadrados=erArray.map(a=>a*a);
let sumaArray=erArray.reduce((a,b)=>a+=b);
let verificarMayoresQue0=erArray.every((a=>a>0));
let numeroMayor10=erArray.some((a=>a>10));

console.log(erArray);
console.log(pares);
console.log(cuadrados);
console.log(sumaArray);
console.log(verificarMayoresQue0);
console.log(numeroMayor10);
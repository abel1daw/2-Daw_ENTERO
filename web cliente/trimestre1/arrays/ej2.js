const original=['Peras','Manzanas', 'Kiwis', 'Plátanos','Mandarinas'];

let copia= original.slice(0);

console.log(copia);

copia.splice(1,1);

console.log(original);
console.log(copia);
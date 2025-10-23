let palabras = ['hola','adios','bien','mal','javascript','JS','array','map']

console.log(palabras.map(a=>a.toUpperCase()));

console.log(palabras.filter(a=>a.length>3));

console.log(palabras.sort((a,b)=>a.length-b.length));

console.log(palabras.join("-"));

console.log(palabras.join("-").split("-"));

console.log(palabras.reduce((total,a)=>total+=a.length,0));




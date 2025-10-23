function alsd(params) {
    let apro = params.filter(a=>a.nota>=5);
    let susp=params.filter(a=>a.nota<5);
    return {apro,susp}
}

let alumnos = [
  {nombre:'Ana', nota:7.5, curso:'DAW'},
  {nombre:'Luis', nota:4.5, curso:'DAW'},
  {nombre:'María', nota:9.0, curso:'DAW'},
  {nombre:'Pedro', nota:6.0, curso:'DAM'},
  {nombre:'Lucía', nota:8.5, curso:'DAM'}
]

console.log(alumnos.filter(a=>a.curso=='DAW'));

console.log(alumnos.filter(a=>a.nota>=5).map(a=>a.nombre));

console.log(alumnos.reduce((total,a)=>total+=a.nota,0)/alumnos.length);

console.log(alumnos.find(a=>a.nombre=='María'));

console.log(alumnos.findIndex(a=>a.nota<5));

console.log(alumnos.sort((a,b)=>a.nota-b.nota));

let object= alsd(alumnos);

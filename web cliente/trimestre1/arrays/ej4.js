function ordenar_notas(notas) {
    return notas.sort((a,b)=>a.edad-b.edad);
}


const lista_alumnos=[
     alumno={
        nombre:"Abel",
        edad:21
    },
    
     alumno2={
        nombre:"Adel",
        edad:19
    },
     alumno3={
        nombre:"Jael",
        edad:28
    }
];

console.log(lista_alumnos);

console.log(ordenar_notas(lista_alumnos));
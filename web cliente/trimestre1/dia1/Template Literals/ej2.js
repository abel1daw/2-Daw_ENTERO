function saludoPersonalizado(nombre) {

    let resultado=`Lista de la compra: ${nombre[0]}\n${nombre[1]}\n${nombre[2]}\n${nombre[3]}\n${nombre[4]}`;
    return resultado;
}

let nombre='Abel,riñon,pancreas,sangre o-,un ojo';

console.log(saludoPersonalizado(nombre.split(',')) );
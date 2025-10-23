function validarDNI(numDNI) {
    let cadenaLetra='TRWAGMYFPDXBNJZSQVHLCKE';
    let resultado= 'numero invalido';
    let onlyNums=numDNI.substring(0,8);
    let reg = new RegExp("^[0-9]{8}$")

    if (reg.test(onlyNums)) {
        let letra=cadenaLetra[onlyNums%23]
        if (numDNI.length==9) {
            if (letra!=numDNI.charAt(8)) {
                resultado =`letra invalida, la letra correcta seria ${letra}`;
            }else if (letra==numDNI.charAt(8)) {
                resultado =`DNI VALIDO`;

            }
        }else{
            resultado =`numeros correctos, la letra es ${letra}`;
        }
    }
    return resultado;
}

let numDNI='21153147R'

console.log(validarDNI(numDNI));
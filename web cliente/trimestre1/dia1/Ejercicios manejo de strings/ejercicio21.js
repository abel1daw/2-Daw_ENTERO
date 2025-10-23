function indexOfIgnoreCase(params,params2) {
    for (let index = 0; index < params.length; index++) {
        if ( params.substr(index,params2.length)==params2) {
                return index;
        }
    }
    return 'Sin coincidencias';
}

let palabra='Rosa Sarks';
let palabra2='sark';
console.log(indexOfIgnoreCase(palabra.toLocaleUpperCase(),palabra2.toLocaleUpperCase()));
function addGuiones(params) {
    return params.split('').join('-');
}

let palabra='wonderful';
console.log(addGuiones(palabra));

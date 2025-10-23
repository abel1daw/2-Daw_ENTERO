function toCase(params) {
    return params.toLocaleLowerCase()+'-'+params.toLocaleUpperCase();
}
let palabra='Pablo';
console.log(toCase(palabra));

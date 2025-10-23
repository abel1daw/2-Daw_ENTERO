function buscarProducto(params,name) {
    if (params.find(a=>a.nombre==name,null)) {
        return params.find(a=>a.nombre==name,null);
    } else {
        return null;
    }
}


let productos = [
  { id: 1, nombre: 'Teclado', precio: 25.5, stock: 10 },
  { id: 2, nombre: 'Ratón', precio: 15.0, stock: 0 },
  { id: 3, nombre: 'Monitor', precio: 150.0, stock: 5 },
  { id: 4, nombre: 'USB', precio: 8.0, stock: 25 }
];

console.log(productos.filter(cosa=>cosa.stock>0));

let nombresProductos=productos.map(erNombre=>erNombre.nombre);

console.log(nombresProductos);

console.log(productos.reduce((resultado, valor)=>resultado+=valor.stock*valor.precio,0));

console.log(productos.sort((a,b)=>a.precio-b.precio));


console.log(buscarProducto(productos,'Monitor'));
console.log(buscarProducto(productos,'nombre'));


let {nombre,precio}=productos.find(a=>a.id==3);

console.log( `El producto es ${{nombre,precio}.nombre} con precio ${{nombre,precio}.precio}`);

let erSet=new Set(productos.map(a=>a.nombre));

erSet.forEach(a=>console.log(a));
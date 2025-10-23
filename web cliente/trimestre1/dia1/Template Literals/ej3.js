function informacionProducto(producto) {

    let resultado=`El producto ${producto.nombre} vale ${producto.precio}€ y es de la categoria ${producto.categoria}`;
    return resultado;
}

let producto={
    nombre:`Pantalla LG`,
    precio:213,
    categoria:`tv`
};

console.log(informacionProducto(producto));
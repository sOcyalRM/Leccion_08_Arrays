const carrito = [
    {nombre: 'Monitor 24 pulgadas', precio:'500'},
    {nombre: 'Tablet', precio:'400'},
    {nombre: 'Teclado', precio:'200'},
    {nombre: 'Celular', precio:'600'},
    {nombre: 'Audifonos', precio:'100'},
    {nombre: 'Television', precio:'300'},
]

//Recorro el arreglo con for
for (let i = 0; i<carrito.length; i++){
    console.log(carrito[i]);
}

//Otra forma de recorrer
for (let i = 0; i<carrito.length; i++){
    console.log(`${carrito[i].nombre} - Precio: ${carrito[i].precio}`);
}

//En el siguiente codigo  el arreglo carrito es recorrido con foreach, luego se ejecuta una funcion por cada uno 
// de sus elementos, que en este caso son objetos. De ahi que para obtener cada atributo uso la forma:producto.nombre, como fun 
carrito.forEach( function(producto){ //producto puede tener cualquier nombre
    console.log(`${producto.nombre} - Precio: ${producto.precio}`);
});

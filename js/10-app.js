const carrito = [
    {nombre: 'Monitor 24 pulgadas', precio:'500'},
    {nombre: 'Tablet', precio:'400'},
    {nombre: 'Teclado', precio:'200'},
    {nombre: 'Celular', precio:'600'},
    {nombre: 'Audifonos', precio:'100'},
    {nombre: 'Television', precio:'300'},
]

//Recorro el array con map
const nuevoArreglo = carrito.map( function(producto){ //La diferencia de map con respecto a foreach es que .map crea un nuevo
    return `${producto.nombre} - Precio: ${producto.precio}`; //arreglo
});

//rocorrer con foreach
const nuevoArreglo2 = carrito.forEach( function(producto){ 
    return `${producto.nombre} - Precio: ${producto.precio}`;
});

console.log(nuevoArreglo);
console.log(nuevoArreglo2);//Con el .forEach lanza un error (undefined) en consola
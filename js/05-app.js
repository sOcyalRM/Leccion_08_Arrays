/*const meses = ['Enero', 'Febrero', 'Marzo' ];
meses.push('Abril'); //Me permite agregar atributos al final del arreglo
console.table(meses);*/

const carrito = []; //Declaro un arreglo vacio al que puedeo empujar datos

//Definiendo producto
const producto = {
    nombre: 'Monitor de 24 pulgadas',
    precio: '400',
 }

const producto2 = {
    nombre: 'Celular',
    precio: '800'
}

const producto3 = {
    nombre : 'Teclado',
    precio : '50'
}

//Con push los atributos son agregados al final desde izquierda a derecha
 carrito.push(producto);
 carrito.push(producto2);

 //Con unshift los elementos son agregados al inicio del arreglo empujando el elemento del indice 0 al 1
carrito.unshift(producto3);
 console.table(carrito);
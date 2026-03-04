
const carrito = []; 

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

const producto4 = {
    nombre : 'Celular 2',
    precio : '1000'
}

//Con push los atributos son agregados al final desde izquierda a derecha
 carrito.push(producto);
 carrito.push(producto2);
 carrito.push(producto3);
 carrito.push(producto4);

 //Con unshift los elementos son agregados al inicio del arreglo empujando el elemento del indice 0 al 1
/*carrito.unshift(producto3);
 console.table(carrito);

 //Para Eliminar el ultimo elemento del arreglo
 carrito.pop();
 console.table(carrito);

 //Para eliminar el primer elemento del arreglo y reasignar el siguiente elemento
 carrito.shift();
 console.table(carrito);*/

 console.table(carrito);

carrito.splice(1,1); //Me dirijo al inidice 1 y elimino un elemento a partir de el 
console.table(carrito);

carrito.splice(0,2); //Me dirijo al indice 0 y elimino a partir de ahi 2 elementos
console.table(carrito);

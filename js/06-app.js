const carrito = []; 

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

let resultado;

//Los ... solo funciona con un arreglo carrito=[], mas no con un objeto producto={}
resultado =[...carrito, producto];//Tomo una copia vacia de carrito
resultado = [...resultado, producto2];//Valor anterior de resultado que era producto, se le suma producto2 al final
resultado = [producto3, ...resultado]; //Aqui se suma producto 3 al inicio y luego resultado al final


 console.table(resultado);
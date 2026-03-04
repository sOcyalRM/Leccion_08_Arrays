//Recorriendo arreglo
const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio'];

console.table(meses);
console.table(meses[0]);
console.table(meses[1]);

//Si quiero mostrar todos los elementos del arreglo sin tener que hacer conosole.log, hago lo siguiente:
//Primero: Cuanto mide el arreglo

console.log(meses.length);

//Recorro el arreglo con for
for (let i = 0; i<meses.length; i++){
    console.log(meses[i]);
}
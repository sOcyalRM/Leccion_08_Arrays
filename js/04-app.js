const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio'];

meses[0] = 'Nuevo mes'; //Aunque el arreglo es declarado const sus atributos pueden ser modificados

meses[10] = 'Ultimo mes'; //Tambien se puede agregar nuevos atributos, incluso saltandose indices inexistentes

console.table(meses); //Todo esto se puede hacer porque el arreglo no esta sellado


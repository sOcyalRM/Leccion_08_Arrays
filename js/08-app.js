const producto = {
    nombre : "Monitor de 20 Pulgadas", 
    precio : 300, 
    disponible : true,
}


// Empleando Destructuring en objeto
const {nombre} = producto; //Extrae el valor del objeto y crea la variable
console.log(nombre);

//Empleando Destructuring en arreglo
const numeros = [10,20,30,40,50];

const[elem1] = numeros; //El lugar del primer elemento es asignado a elem1
console.log(elem1);
const[, , , cuarto] = numeros; //Uso el numero de comas para mapear cada elemento que no necesito como variable vacia
console.log(cuarto); //Solo creo una variable para el cuarto elemento

const [primero, ...resto] = numeros; //obtengo el primer elemento y agrego el resto utilizando ...
console.log(resto);




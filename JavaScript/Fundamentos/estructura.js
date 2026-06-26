//& Arrays
let carrit =["pizza", "Gaseosa", "Postre", "Helado"];
console.log(carrit);

let carrit2 =[3, "Gaseosa", "Postre"];
console.log(carrit2);

//podemos ingresar entre llaves el numero exacto de el item que demos llamar
console.log(carrit[0]); //llammamos el item #0 que seria el primero
console.log(carrit[3]); //llamamos el item #3 que seria el ultimo de nuestro array

let usuario = ["Pedrito", "Ana"];

let carrito = ["Pizza", "Gaseosa"];

carrito.push("Postre");  //se utiliza push para agregar contenido nuevo al final del alista
console.log(carrito);    // ["Pizza", "Gaseosa", "Postre"]

carrito.pop();    //se utiliza el metodo pop para eliminar el ultimo eelemento de la lista
console.log(carrito);   //["Pizza", "Gaseosa"]

carrito[0] = "Hamburguesa";  //cambia el item que este en la posicion #0 por el que pongamos
console.log(carrito);        // [ 'Hamburguesa', 'Gaseosa' ]

console.log(carrito.length);


//! objetos

let cliente = {
    nombre: "Andrés",
    edad: 30
};
console.log(cliente);

console.log(cliente.nombre);
console.log(cliente.edad);


cliente.ciudad = "cali";    // agrega una nueva clave
console.log(cliente);       // { nombre: 'Andrés', edad: 30, ciudad: 'Cali' }


cliente.edad = 31;           // cambia un valor existente
console.log(cliente);        // { nombre: 'Andrés', edad: 31, ciudad: 'Cali' }


delete cliente.edad;        //Elimina una clave 
console.log(cliente);       // { nombre: 'Andrés', ciudad: 'Cali' }


//!Junticos

let pedido = {
    cliente: "Camila",
    items: ["Pizza", "Gaseosa"]
};
console.log(pedido.items[0]);


let user ={
    nombre: "Camila",
    Telefonos: [222255, 54545]
};
console.log(pedido.items[0]);

//Esto es una prueba
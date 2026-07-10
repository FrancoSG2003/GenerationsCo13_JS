// const cuentaBancaria = {
//   titular:  "Valentina Ríos",
//   numero:   "001-234-567",
//   saldo:    500000,
//   tipo:     "Ahorros",

//   depositar(monto) {
//     if (monto <= 0) return "❌ Monto inválido";
//     this.saldo += monto;
    
//     return `✅ Depósito OK. Saldo: $${this.saldo.toLocaleString ()}`;
//   },

//   retirar(monto) {
//     if (monto > this.saldo) return "❌ Saldo insuficiente";
//     this.saldo -= monto;
//     return `✅ Retiro OK. Saldo: $${this.saldo.toLocaleString()}`;
//   },

//   verResumen() {
//     return `Cuenta: ${this.tipo} | Titular: ${this.titular} | Saldo: $${this.saldo.toLocaleString()}`;
//   }
// };

// console.log(cuentaBancaria.depositar(150000));
// console.log(cuentaBancaria.retirar(900000));
// console.log(cuentaBancaria.retirar(200000));
// console.log(cuentaBancaria.verResumen());


// ✅ Convención: nombre en PascalCase (mayúscula inicial)
function Producto(nombre, precio, stock) {
  // "this" apunta al objeto que se está creando
  this.nombre = nombre;
  this.precio = precio;
  this.stock  = stock;

  // Métodos definidos dentro del constructor
  this.estaDisponible = function() {
    return this.stock > 0;
  };

  this.ficha = function() {
    return `${this.nombre} - $${this.precio.toLocaleString()} | Stock: ${this.stock}`;
  };
}

// Creamos instancias con "new"
const laptop    = new Producto("Laptop",    2500000, 5);
const audifonos = new Producto("Audífonos", 180000,  0);

console.log(laptop.ficha());
console.log("¿Audífonos disponibles?", audifonos.estaDisponible());
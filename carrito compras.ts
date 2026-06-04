// 1. Crear un array vacío llamado carrito
const carrito: string[] = [];

// 2. Agregar tres productos con push
carrito.push("Leche");
carrito.push("Pan");
carrito.push("Huevos");

// 3. Agregar un producto al inicio con unshift
carrito.unshift("Mantequilla");

// 4. Quitar el último producto con pop
const productoQuitado = carrito.pop();

// 5. Verificar si un producto está en el carrito con includes
const existePan = carrito.includes("Pan");

// 6. Mostrar el total de productos en el carrito
console.log("Carrito actual:", carrito);
console.log("Producto quitado:", productoQuitado);
console.log(`¿Contiene Pan? ${existePan ? "Sí" : "No"}`);
console.log(`Total de productos en el carrito: ${carrito.length}`);

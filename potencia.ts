// 1. Definimos la función recursiva potencia
function potencia(base: number, exponente: number): number {
  // Caso base: cualquier número elevado a 0 es 1
  if (exponente === 0) {
    return 1;
  }

  // Caso recursivo: multiplicar la base por la potencia del exponente anterior
  return base * potencia(base, exponente - 1);
}

// 2. Probamos la función con tres valores diferentes
const resultado1 = potencia(2, 3); // 2^3 = 8
const resultado2 = potencia(5, 0); // 5^0 = 1
const resultado3 = potencia(3, 4); // 3^4 = 81

console.log(`2 elevado a 3 = ${resultado1}`);
console.log(`5 elevado a 0 = ${resultado2}`);
console.log(`3 elevado a 4 = ${resultado3}`);

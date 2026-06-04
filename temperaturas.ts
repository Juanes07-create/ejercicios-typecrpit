// Paso 1: Array con temperaturas en grados Celsius
const celsius: number[] = [0, 20, 37, -10, 100];

// Paso 2: Usar map para convertir cada temperatura a Fahrenheit
// Fórmula: F = C × 9/5 + 32
const fahrenheit: number[] = celsius.map((c) => +(c * 9 / 5 + 32).toFixed(1));

// Paso 3: Mostrar ambos arrays
console.log("Temperaturas en Celsius:", celsius);
console.log("Temperaturas en Fahrenheit:", fahrenheit);


// Paso 1: Array con las notas de 10 estudiantes
const notas: number[] = [4.5, 3.7, 2.8, 5.0, 4.1, 3.3, 4.9, 2.0, 3.6, 4.2];

// Paso 2: Calcular la suma total usando reduce
const sumaTotal = notas.reduce((acumulador, nota) => acumulador + nota, 0);

// Paso 3: Calcular el promedio dividiendo entre la longitud
const promedio = sumaTotal / notas.length;

// Paso 4: Mostrar la suma y el promedio con dos decimales
console.log(`Suma total: ${sumaTotal.toFixed(2)}`);
console.log(`Promedio: ${promedio.toFixed(2)}`);

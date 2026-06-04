// Paso 1: Definir el array original con los puntajes de 8 jugadores
const puntajes: number[] = [12, 45, 37, 50, 29, 50, 41, 33];

// Paso 2: Crear una copia del array y ordenarla de mayor a menor
// Usamos el spread operator para no modificar el array original
const puntajesOrdenadosDesc = [...puntajes].sort((a, b) => b - a);

// Paso 3: Obtener los 3 mejores con slice (no modifica el array ordenado)
const top3 = puntajesOrdenadosDesc.slice(0, 3);

// Paso 4: Calcular la suma de los 3 mejores
const sumaTop3 = top3.reduce((acc, val) => acc + val, 0);

// Paso 5: Calcular el promedio del top 3
const promedioTop3 = sumaTop3 / top3.length;

// Mostrar resultados en consola con explicación paso a paso
console.log('Array original de puntajes:', puntajes);
console.log('Copia ordenada (mayor a menor):', puntajesOrdenadosDesc);
console.log('Top 3 jugadores:', top3);
console.log('Suma del Top 3:', sumaTop3);
console.log('Promedio del Top 3:', promedioTop3);

// Nota: el array `puntajes` queda sin cambios


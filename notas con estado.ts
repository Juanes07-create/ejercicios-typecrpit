// Paso 1: Definir el array con las notas finales de 6 estudiantes
const notasFinales: number[] = [4.5, 2.8, 3.0, 5.0, 1.7, 3.8];

// Paso 2: Recorrer cada nota con forEach
notasFinales.forEach((nota, indice) => {
  // Paso 3: Calcular el número de estudiante (índice + 1)
  const numeroEstudiante = indice + 1;

  // Paso 4: Determinar el estado según la nota
  const estado = nota >= 3.0 ? "APROBADO" : "REPROBADO";

  // Paso 5: Imprimir el resultado formateado
  console.log(`Estudiante ${numeroEstudiante}: Nota ${nota.toFixed(1)} - ${estado}`);
});

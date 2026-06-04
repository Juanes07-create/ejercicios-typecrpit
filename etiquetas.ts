// Paso 1: Crear un Set para las etiquetas del artículo
const etiquetas: Set<string> = new Set();

// Paso 2: Lista de etiquetas a agregar (incluye duplicados y distintas mayúsculas)
const etiquetasParaAgregar = ["tecnología", "IA", "tecnología", "desarrollo", "IA"];

// Paso 2.1: Normalizar (trim + toLowerCase) y agregar al Set
for (const raw of etiquetasParaAgregar) {
	const etiqueta = raw.trim().toLowerCase();
	etiquetas.add(etiqueta);
}

// Paso 3: Imprimir el tamaño y los elementos (después de normalizar)
console.log("Tamaño del Set (esperado 3):", etiquetas.size);
console.log("Elementos del Set:", Array.from(etiquetas));

// Paso 4: Verificar si tiene la etiqueta 'IA' (comprobamos en minúsculas)
console.log("¿Contiene 'IA'?", etiquetas.has("ia") ? "Sí" : "No");

// Paso 5: Eliminar 'desarrollo' y mostrar el Set final
const eliminado = etiquetas.delete("desarrollo");
console.log(`'desarrollo' eliminado: ${eliminado ? "Sí" : "No"}`);
console.log("Set final de etiquetas:", Array.from(etiquetas));
console.log("Tamaño final:", etiquetas.size);


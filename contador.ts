// Paso 1: Frase de ejemplo (puedes cambiarla)
const frase: string = "hola mundo hola bienvenido mundo mundo";

// Paso 2: Función que crea un Map<string, number> con las frecuencias
function contarPalabras(texto: string): Map<string, number> {
	const mapa = new Map<string, number>();

	// Separar por espacios
	const palabras = texto.split(" ");

	// Recorrer cada palabra y sumar en el Map
	for (const raw of palabras) {
		const palabra = raw.trim();
		if (palabra === "") continue; // evitar entradas vacías

		const contadorActual = mapa.get(palabra) ?? 0;
		mapa.set(palabra, contadorActual + 1);
	}

	return mapa;
}

// Paso 3: Ejecutar el conteo con la frase de ejemplo
const frecuencias = contarPalabras(frase);

// Paso 4: Mostrar el Map completo con cada palabra y su frecuencia
console.log("Frase:", frase);
console.log("Frecuencias:");
for (const [palabra, cantidad] of frecuencias) {
	console.log(`${palabra}: ${cantidad}`);
}


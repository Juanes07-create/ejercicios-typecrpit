// Paso 1: Crear un Map donde la clave es el nombre y el valor es el teléfono
const agenda: Map<string, string> = new Map();

// Paso 2: Agregar cinco contactos
agenda.set("Ana", "555-0101");
agenda.set("Carlos", "555-0202");
agenda.set("María", "555-0303");
agenda.set("Luis", "555-0404");
agenda.set("Sofía", "555-0505");

console.log("Contactos iniciales añadidos. Total:", agenda.size);

// Paso 3: Buscar y mostrar el teléfono de dos contactos específicos
const telefonoAna = agenda.get("Ana");
const telefonoSofia = agenda.get("Sofía");

console.log("Teléfono de Ana:", telefonoAna ?? "No encontrado");
console.log("Teléfono de Sofía:", telefonoSofia ?? "No encontrado");

// Paso 4: Eliminar un contacto (por ejemplo, Carlos)
const eliminado = agenda.delete("Carlos");
console.log(`Contacto 'Carlos' eliminado: ${eliminado ? "Sí" : "No"}`);

// Paso 5: Recorrer y mostrar todos los contactos restantes
console.log("Contactos restantes:");
for (const [nombre, telefono] of agenda) {
	console.log(`- ${nombre}: ${telefono}`);
}

// Información final
console.log("Total final de contactos:", agenda.size);


// Array de contraseñas registradas en el sistema
const contrasenas: string[] = [
  "password123",
  "usuarioAdmin",
  "contrasenaSegura",
  "admin2024",
  "claveSegura8",
  "miPassword"
];

// Validar que todas tengan al menos 8 caracteres
const todasLargas = contrasenas.every((clave) => clave.length >= 8);

// Verificar si alguna contiene la palabra 'admin' (sin distinguir mayúsculas/minúsculas)
const algunaAdmin = contrasenas.some((clave) => clave.toLowerCase().includes("admin"));

console.log("Todas tienen al menos 8 caracteres?", todasLargas);
console.log("Alguna contiene 'admin'?", algunaAdmin);

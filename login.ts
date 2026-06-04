// 1. Definimos los datos de acceso válidos que vamos a comparar
const usuarioValido = "admin";
const contrasenaValida = "secreto123";

// 2. Creamos la función de login con validaciones y errores específicos
function login(usuario: string, contrasena: string): string {
  // 2.1 Caso de error: el usuario está vacío
  if (!usuario) {
    throw new Error("Usuario vacío: ingresa un nombre de usuario");
  }

  // 2.2 Caso de error: la contraseña es demasiado corta
  if (contrasena.length < 6) {
    throw new Error("Contraseña inválida: debe tener al menos 6 caracteres");
  }

  // 2.3 Caso de error: usuario o contraseña no coinciden con los valores guardados
  if (usuario !== usuarioValido || contrasena !== contrasenaValida) {
    throw new Error("Combinación incorrecta: usuario y/o contraseña no son válidos");
  }

  // 2.4 Si todo está bien, devolvemos un mensaje de éxito
  return "Inicio de sesión exitoso";
}

// 3. Probamos la función con tres escenarios diferentes
// Escenario 1: login válido
try {
  const mensaje = login("admin", "secreto123");
  console.log(`Escenario 1: ${mensaje}`);
} catch (error) {
  console.log(`Escenario 1: ${(error as Error).message}`);
}

// Escenario 2: usuario vacío
try {
  const mensaje = login("", "secreto123");
  console.log(`Escenario 2: ${mensaje}`);
} catch (error) {
  console.log(`Escenario 2: ${(error as Error).message}`);
}

// Escenario 3: contraseña incorrecta / combinación inválida
try {
  const mensaje = login("admin", "123");
  console.log(`Escenario 3: ${mensaje}`);
} catch (error) {
  console.log(`Escenario 3: ${(error as Error).message}`);
}

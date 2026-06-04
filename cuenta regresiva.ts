function cuentaRegresiva(n: number): void {
  // Caso base: si n llega a 0, terminamos la recursión
  if (n === 0) {
    console.log("¡Despegue!");
    return;
  }

  // Primero imprimimos el número actual
  console.log(n);

  // Luego llamamos a la misma función con n - 1
  cuentaRegresiva(n - 1);
}

// Probar la función con n = 10
cuentaRegresiva(10);

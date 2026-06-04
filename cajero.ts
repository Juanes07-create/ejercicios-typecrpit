function retirar(saldo: number, monto: number): number {
  if (monto < 0) {
    throw new Error("El monto no puede ser negativo");
  }

  if (monto > saldo) {
    throw new Error("Saldo insuficiente para realizar el retiro");
  }

  return saldo - monto;
}

// Saldo inicial
const saldoInicial = 100;

// 1) Retiro válido
try {
  const nuevoSaldo = retirar(saldoInicial, 30);
  console.log(`Retiro válido: nuevo saldo = $${nuevoSaldo}`);
} catch (error) {
  console.log(`Error en retiro válido: ${(error as Error).message}`);
}

// 2) Retiro con monto negativo
try {
  const nuevoSaldo = retirar(saldoInicial, -20);
  console.log(`Retiro negativo: nuevo saldo = $${nuevoSaldo}`);
} catch (error) {
  console.log(`Error en retiro negativo: ${(error as Error).message}`);
}

// 3) Retiro mayor al saldo
try {
  const nuevoSaldo = retirar(saldoInicial, 150);
  console.log(`Retiro mayor al saldo: nuevo saldo = $${nuevoSaldo}`);
} catch (error) {
  console.log(`Error en retiro mayor al saldo: ${(error as Error).message}`);
}

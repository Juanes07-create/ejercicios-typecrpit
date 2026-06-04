class CuentaBancaria {
  titular: string;
  numero: string;
  saldo: number;

  constructor(titular: string, numero: string) {
    this.titular = titular;
    this.numero = numero;
    this.saldo = 0;
  }

  depositar(monto: number): void {
    if (monto > 0) {
      this.saldo += monto;
      console.log(`Depósito de $${monto} realizado.`);
    } else {
      console.log("El monto de depósito debe ser mayor que 0.");
    }
  }

  retirar(monto: number): void {
    if (monto <= 0) {
      console.log("El monto de retiro debe ser mayor que 0.");
    } else if (monto > this.saldo) {
      console.log("Saldo insuficiente para realizar el retiro.");
    } else {
      this.saldo -= monto;
      console.log(`Retiro de $${monto} realizado.`);
    }
  }

  consultarSaldo(): void {
    console.log(`Saldo actual de ${this.titular}: $${this.saldo}`);
  }
}

const cuenta = new CuentaBancaria("María Pérez", "ES1234567890");
cuenta.depositar(500);
cuenta.depositar(250);
cuenta.retirar(200);
cuenta.consultarSaldo();

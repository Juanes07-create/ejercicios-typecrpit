class Cuenta {
  private _saldo: number;
  private _titular: string;

  constructor(titular: string) {
    this._titular = titular;
    this._saldo = 0;
  }

  get saldo(): number {
    return this._saldo;
  }

  get titular(): string {
    return this._titular;
  }

  set titular(nombre: string) {
    if (nombre.trim() === "") {
      console.log("El titular no puede estar vacío.");
    } else {
      this._titular = nombre;
      console.log(`Titular actualizado a: ${this._titular}`);
    }
  }

  depositar(monto: number): void {
    if (monto > 0) {
      this._saldo += monto;
      console.log(`Depósito válido: $${monto}. Saldo actual: $${this._saldo}.`);
    } else {
      console.log("El monto debe ser positivo para depositar.");
    }
  }
}

const cuenta = new Cuenta("Carlos Ramírez");
console.log(`Titular inicial: ${cuenta.titular}`);
console.log(`Saldo inicial: $${cuenta.saldo}`);

cuenta.depositar(300);
cuenta.depositar(150);
cuenta.depositar(-50);
cuenta.depositar(0);

cuenta.titular = "Ana López";
cuenta.titular = "";

console.log(`Saldo final: $${cuenta.saldo}`);

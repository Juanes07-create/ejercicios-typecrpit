interface MedioPago {
  usuario: string;
  pagar(monto: number): void;
}

class PagoTarjeta implements MedioPago {
  usuario: string;
  tarjetaNumero: string;

  constructor(usuario: string, tarjetaNumero: string) {
    this.usuario = usuario;
    this.tarjetaNumero = tarjetaNumero;
  }

  pagar(monto: number): void {
    console.log(`Pago con tarjeta de ${this.usuario}: $${monto} cobrado a la tarjeta ${this.tarjetaNumero}.`);
  }
}

class PagoEfectivo implements MedioPago {
  usuario: string;

  constructor(usuario: string) {
    this.usuario = usuario;
  }

  pagar(monto: number): void {
    console.log(`Pago en efectivo de ${this.usuario}: $${monto} recibido en mano.`);
  }
}

class PagoTransferencia implements MedioPago {
  usuario: string;
  banco: string;

  constructor(usuario: string, banco: string) {
    this.usuario = usuario;
    this.banco = banco;
  }

  pagar(monto: number): void {
    console.log(`Pago por transferencia de ${this.usuario}: $${monto} enviado desde ${this.banco}.`);
  }
}

const mediosPago: MedioPago[] = [
  new PagoTarjeta("Laura", "**** **** **** 1234"),
  new PagoEfectivo("Jorge"),
  new PagoTransferencia("María", "Banco Central")
];

for (const medio of mediosPago) {
  medio.pagar(120);
}

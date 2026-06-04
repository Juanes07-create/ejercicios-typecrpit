class Producto {
  readonly id: number;
  public nombre: string;
  private precio: number;
  private stock: number;

  constructor(id: number, nombre: string, precio: number, stock: number) {
    this.id = id;
    this.nombre = nombre;
    this.precio = precio;
    this.stock = stock;
  }

  aumentarPrecio(porcentaje: number): void {
    if (porcentaje > 0) {
      this.precio += this.precio * (porcentaje / 100);
      console.log(`Precio aumentado un ${porcentaje}% a $${this.precio.toFixed(2)}.`);
    } else {
      console.log("El porcentaje debe ser mayor que 0.");
    }
  }

  reducirStock(cantidad: number): void {
    if (cantidad <= 0) {
      console.log("La cantidad debe ser mayor que 0.");
    } else if (cantidad > this.stock) {
      console.log("Stock insuficiente para realizar la venta.");
    } else {
      this.stock -= cantidad;
      console.log(`Venta realizada: ${cantidad} unidad(es) vendida(s).`);
    }
  }

  mostrarFicha(): void {
    console.log(`Producto ${this.id}: ${this.nombre} - Precio: $${this.precio.toFixed(2)} - Stock: ${this.stock}`);
  }
}

const producto = new Producto(101, "Auriculares inalámbricos", 79.99, 25);
producto.mostrarFicha();
producto.aumentarPrecio(10);
producto.reducirStock(3);
producto.mostrarFicha();

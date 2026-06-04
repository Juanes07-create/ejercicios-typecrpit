interface ConId {
  id: number;
}

class Repositorio<T extends ConId> {
  private elementos: T[] = [];

  agregar(item: T): void {
    this.elementos.push(item);
  }

  buscarPorId(id: number): T | undefined {
    return this.elementos.find(elemento => elemento.id === id);
  }

  eliminar(id: number): boolean {
    const indice = this.elementos.findIndex(elemento => elemento.id === id);
    if (indice >= 0) {
      this.elementos.splice(indice, 1);
      return true;
    }
    return false;
  }

  todos(): T[] {
    return [...this.elementos];
  }
}

const repoProductos = new Repositorio<{ id: number; nombre: string; precio: number }>();
repoProductos.agregar({ id: 1, nombre: "Camiseta", precio: 19.99 });
repoProductos.agregar({ id: 2, nombre: "Pantalón", precio: 39.99 });
repoProductos.agregar({ id: 3, nombre: "Zapatos", precio: 59.99 });
console.log("Productos:", repoProductos.todos());
console.log("Buscar producto id 2:", repoProductos.buscarPorId(2));
repoProductos.eliminar(1);
console.log("Productos después de eliminar id 1:", repoProductos.todos());

const repoUsuarios = new Repositorio<{ id: number; nombre: string; email: string }>();
repoUsuarios.agregar({ id: 1, nombre: "Ana", email: "ana@example.com" });
repoUsuarios.agregar({ id: 2, nombre: "Luis", email: "luis@example.com" });
console.log("Usuarios:", repoUsuarios.todos());
console.log("Buscar usuario id 2:", repoUsuarios.buscarPorId(2));
repoUsuarios.eliminar(3);
console.log("Usuarios después de intentar eliminar id 3:", repoUsuarios.todos());

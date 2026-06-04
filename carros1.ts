interface Vehiculo {
  readonly placa: string;
  marca: string;
  modelo: string;
  anio: number;
  kilometraje: number;
  disponible: boolean;
}

const auto1: Vehiculo = {
  placa: "ABC-123",
  marca: "Toyota",
  modelo: "Corolla",
  anio: 2022,
  kilometraje: 15000,
  disponible: true,
};

const auto2: Vehiculo = {
  placa: "XYZ-789",
  marca: "Chevrolet",
  modelo: "Onix",
  anio: 2020,
  kilometraje: 45000,
  disponible: false,
};

const auto3: Vehiculo = {
  placa: "MNO-456",
  marca: "Ford",
  modelo: "Ranger",
  anio: 2024,
  kilometraje: 2500,
  disponible: true,
};

const flota: Vehiculo[] = [auto1, auto2, auto3];

flota.forEach((vehiculo) => {
  const estadoDisponibilidad = vehiculo.disponible
    ? "Disponible para renta"
    : "No disponible (En mantenimiento/Rentado)";

  console.log("--------------------------------------------------");
  console.log(`Vehículo Placa: ${vehiculo.placa}`);
  console.log(`Detalles: ${vehiculo.marca} ${vehiculo.modelo} (${vehiculo.anio})`);
  console.log(`Kilometraje: ${vehiculo.kilometraje} km`);
  console.log(`Estado: ${estadoDisponibilidad}`);
});
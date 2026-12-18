import Vehiculo from "./Vehiculo.js"
import Cliente from "./Cliente.js"
import Alquiler from "./Alquiler.js"

let carro = new Vehiculo("ABC123", "Toyota", "2024", "Automovil")
let moto = new Vehiculo("XYZ456", "Honda", "2023", "Motocicleta")
let camioneta = new Vehiculo("DEF789", "Chevrolet", "2025", "Camioneta")

carro.verVehiculo()
moto.verVehiculo()
camioneta.verVehiculo()

let cliente1 = new Cliente("Andres", "987654", "3155555555")
let cliente2 = new Cliente("Laura", "123456", "3109876543")

cliente1.verInfo()
cliente2.verInfo()

let alquiler1 = new Alquiler("02/10/2026","05/10/2026",cliente1,carro)

let alquiler2 = new Alquiler("10/10/2026","15/10/2026",cliente1,moto)

let alquiler3 = new Alquiler("20/10/2026","25/10/2026",cliente2,camioneta)


cliente1.registrarAlquiler(alquiler1)
cliente1.registrarAlquiler(alquiler2)
cliente2.registrarAlquiler(alquiler3)

alquiler1.verAlquiler()
alquiler2.verAlquiler()
alquiler3.verAlquiler()

cliente1.verAlquileres()
cliente2.verAlquileres()
alquiler1.verAlquiler()
alquiler2.verAlquiler()
alquiler3.verAlquiler()

cliente1.verAlquileres()
cliente2.verAlquileres()
import Plato from "./Plato.js"
import Cliente from "./Cliente.js"
import Pedido from "./Pedido.js"

let hamburguesa = new Plato("Hamburguesa","Comida rapida",18000,true)

let pizza = new Plato("Pizza","Comida rapida",25000,true)

let ensalada = new Plato("Ensalada","Saludable",12000,true)

hamburguesa.verPlato()
pizza.verPlato()
ensalada.verPlato()

let cliente1 = new Cliente("Laura","123456","3105555555")

let cliente2 = new Cliente("Andres","654321","3159876543")

cliente1.verInfo()
cliente2.verInfo()

let pedido1 = new Pedido("02/10/2026",1001,cliente1)

let pedido2 = new Pedido("05/10/2026",1002,cliente1)

let pedido3 = new Pedido("06/10/2026",1003,cliente2)

pedido1.registrarPlato(hamburguesa)
pedido1.registrarPlato(pizza)

pedido2.registrarPlato(hamburguesa)
pedido2.registrarPlato(ensalada)

pedido3.registrarPlato(pizza)
pedido3.registrarPlato(ensalada)

cliente1.registrarPedido(pedido1)
cliente1.registrarPedido(pedido2)

cliente2.registrarPedido(pedido3)

pedido1.verPedido()
pedido2.verPedido()
pedido3.verPedido()

cliente1.verPedidos()
cliente2.verPedidos()
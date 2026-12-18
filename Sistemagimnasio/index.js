import Cliente from "./Cliente.js"
import Entrenador from "./Entrenador.js"
import Rutina from "./Rutina.js"

let entrenador1 = new Entrenador("Carlos","Musculacion","3001234567")

let entrenador2 = new Entrenador("Laura","Cardio","3159876543")

entrenador1.verInfo()
entrenador2.verInfo()

let rutina1 = new Rutina("Fuerza","Aumentar fuerza","60 minutos",entrenador1)

let rutina2 = new Rutina("Hipertrofia","Aumentar masa muscular","50 minutos",entrenador1)

let rutina3 = new Rutina("Cardio","Mejorar resistencia","45 minutos",entrenador2)

rutina1.verRutina()
rutina2.verRutina()
rutina3.verRutina()

entrenador1.registrarRutina(rutina1)
entrenador1.registrarRutina(rutina2)

entrenador2.registrarRutina(rutina3)

let cliente1 = new Cliente("Maria","123456","3109876543",20)

let cliente2 = new Cliente("Andres","654321","3204567890",25)

cliente1.verInfo()
cliente2.verInfo()

cliente1.registrarRutina(rutina1)
cliente1.registrarRutina(rutina2)

cliente2.registrarRutina(rutina3)

cliente1.verRutinas()
cliente2.verRutinas()

entrenador1.verRutinas()
entrenador2.verRutinas()
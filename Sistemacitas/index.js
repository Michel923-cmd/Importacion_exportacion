import Paciente from "./Paciente.js"
import Medico from "./Medico.js"
import Cita from "./Cita.js"

let paciente1 = new Paciente("Camila","123456",20,"3101234567")

let paciente2 = new Paciente("Laura","654321",25,"3159876543")

paciente1.verInfo()
paciente2.verInfo()

let medico1 = new Medico("Carlos Perez","789456","Medicina General","3009876543")

let medico2 = new Medico("Ana Martinez","456789","Pediatria","3014567890")

medico1.verInfo()
medico2.verInfo()

let cita1 = new Cita("02/10/2026","09:00","Dolor de cabeza",paciente1,medico1)

let cita2 = new Cita("10/10/2026","10:00","Control medico",paciente1,medico1)

let cita3 = new Cita("05/10/2026","11:00","Dolor de estomago",paciente2,medico2)

paciente1.registrarCita(cita1)
paciente1.registrarCita(cita2)

paciente2.registrarCita(cita3)

cita1.verCita()
cita2.verCita()
cita3.verCita()

paciente1.verCitas()
paciente2.verCitas()
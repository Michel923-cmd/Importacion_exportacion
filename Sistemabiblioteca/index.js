import Libros from "./Libros.js"
import Prestamo from "./Prestamo.js"
import Usuarios from "./Usuarios.js"

let quijote = new Libros("El Quijote","Miguel de Cervantes","Novela",1605)

let maria = new Libros("La Maria","Jorge Isaacs","Romance",1867)

let principito = new Libros("El Principito","Antoine de Saint-Exupéry","Fantasia",1943)

quijote.verLibro()
maria.verLibro()
principito.verLibro()

let alexa = new Usuarios("Alexandra","111","123")

let carlos = new Usuarios("Carlos","222","456")

alexa.verInfo()
carlos.verInfo()

let prestamo1 = new Prestamo(alexa,"2/10/2026","5/10/2026")

let prestamo2 = new Prestamo(alexa,"6/10/2026","10/10/2026")

let prestamo3 = new Prestamo(carlos,"3/10/2026","8/10/2026")

prestamo1.registrarLibros(quijote)
prestamo2.registrarLibros(maria)
prestamo3.registrarLibros(principito)

alexa.registrarPrestamo(prestamo1)
alexa.registrarPrestamo(prestamo2)
carlos.registrarPrestamo(prestamo3)

prestamo1.verLibros()
prestamo2.verLibros()
prestamo3.verLibros()

alexa.verPrestamos()
carlos.verPrestamos()
class Entrenador {
    nombre
    especialidad
    telefono

    constructor(nombre, especialidad, telefono) {
        this.nombre = nombre
        this.especialidad = especialidad
        this.telefono = telefono
        this.rutinas = []
    }

    registrarRutina(rutina) {
        this.rutinas.push(rutina)
    }

    verInfo() {
        console.log("Entrenador: " + this.nombre +" Especialidad: " + this.especialidad +" Telefono: " + this.telefono)
    }

    verRutinas() {
        for (let i = 0; i < this.rutinas.length; i++) {
            console.log("Rutina: " + this.rutinas[i].nombre +" Objetivo: " + this.rutinas[i].objetivo +" Duracion: " + this.rutinas[i].duracion)
        }
    }
}

export default Entrenador
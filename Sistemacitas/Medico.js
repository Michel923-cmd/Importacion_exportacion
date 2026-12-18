class Medico {
    nombre
    documento
    especialidad
    telefono

    constructor(nombre, documento, especialidad, telefono) {
        this.nombre = nombre
        this.documento = documento
        this.especialidad = especialidad
        this.telefono = telefono
    }

    verInfo() {
        console.log("Medico: " + this.nombre +" Documento: " + this.documento +" Especialidad: " + this.especialidad +" Telefono: " + this.telefono)
    }
}

export default Medico
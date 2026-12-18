class Cita {
    fecha
    hora
    motivo

    constructor(fecha, hora, motivo, paciente, medico) {
        this.fecha = fecha
        this.hora = hora
        this.motivo = motivo
        this.paciente = paciente
        this.medico = medico
    }

    verCita() {
        console.log("Fecha: " + this.fecha +" Hora: " + this.hora +" Motivo: " + this.motivo +" Paciente: " + this.paciente.nombre +" Documento paciente: " + this.paciente.documento +" Medico: " + this.medico.nombre +" Documento medico: " + this.medico.documento +" Especialidad: " + this.medico.especialidad +" Telefono medico: " + this.medico.telefono)
    }
}

export default Cita
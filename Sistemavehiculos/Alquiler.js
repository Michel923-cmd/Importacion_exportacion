class Alquiler {
    fechaInicio
    fechaFinalizacion

    constructor(fechaInicio, fechaFinalizacion, cliente, vehiculo) {
        this.fechaInicio = fechaInicio
        this.fechaFinalizacion = fechaFinalizacion
        this.cliente = cliente
        this.vehiculo = vehiculo
    }

    verAlquiler() {
        console.log("Fecha inicio: " + this.fechaInicio +" Fecha finalizacion: " + this.fechaFinalizacion +" Cliente: " + this.cliente.nombre +" Vehiculo: " + this.vehiculo.marca +" " + this.vehiculo.modelo +" Placa: " + this.vehiculo.placa)
    }
}

export default Alquiler
class Cliente {
    nombre
    documento
    telefono

    constructor(nombre, documento, telefono) {
        this.nombre = nombre
        this.documento = documento
        this.telefono = telefono
        this.alquileres = []
    }

    registrarAlquiler(alquiler) {
        this.alquileres.push(alquiler)
    }

    verInfo() {
        console.log("Cliente: " + this.nombre +" Documento: " + this.documento +" Telefono: " + this.telefono)
    }

    verAlquileres() {
        for (let i = 0; i < this.alquileres.length; i++) {
            console.log("Alquiler " + (i + 1) +" Vehiculo: " + this.alquileres[i].vehiculo.marca +" " + this.alquileres[i].vehiculo.modelo +" Placa: " + this.alquileres[i].vehiculo.placa)
        }
    }
}

export default Cliente
class Usuarios {
    nombre
    documento
    telefono

    constructor(nombre, documento, telefono) {
        this.nombre = nombre
        this.documento = documento
        this.telefono = telefono
        this.prestamos = []
    }

    registrarPrestamo(prestamo) {
        this.prestamos.push(prestamo)
    }

    verInfo() {
        console.log("Usuario: " + this.nombre +" Documento: " + this.documento +" Telefono: " + this.telefono)
    }

    verPrestamos() {
        for (let i = 0; i < this.prestamos.length; i++) {
            console.log("Prestamo: " + (i + 1) +" Fecha de prestamo: " + this.prestamos[i].fechaPrestamo +" Fecha de devolucion: " + this.prestamos[i].fechaDevolucion)
        }
    }
}

export default Usuarios
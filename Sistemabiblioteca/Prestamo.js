class Prestamo {
    fechaPrestamo
    fechaDevolucion

    constructor(usuario, fechaPrestamo, fechaDevolucion) {
        this.usuario = usuario
        this.fechaPrestamo = fechaPrestamo
        this.fechaDevolucion = fechaDevolucion
        this.libro = []
    }

    registrarLibros(libro) {
        this.libro.push(libro)
    }

    verLibros() {
        for (let i = 0; i < this.libro.length; i++) {
            console.log("Libro solicitado: " + this.libro[i].titulo +" Fecha prestamo: " + this.fechaPrestamo +" Fecha devolucion: " + this.fechaDevolucion +" Usuario: " + this.usuario.nombre)
        }
    }
}

export default Prestamo
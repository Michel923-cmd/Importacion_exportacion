class Libros {
    titulo
    autor
    genero
    año

    constructor(titulo, autor, genero, año) {
        this.titulo = titulo
        this.autor = autor
        this.genero = genero
        this.año = año
    }

    registrarTitulo(nuevoTitulo) {
        this.titulo = nuevoTitulo
    }

    registrarAutor(nuevoAutor) {
        this.autor = nuevoAutor
    }

    registrarGenero(nuevoGenero) {
        this.genero = nuevoGenero
    }

    registrarAño(nuevoAño) {
        this.año = nuevoAño
    }

    verLibro() {
        console.log("Titulo: " + this.titulo +" Autor: " + this.autor +" Genero: " + this.genero +" Año de publicación: " + this.año)
    }
}

export default Libros
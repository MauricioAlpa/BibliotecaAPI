export class Livro {
    #titulo
    #autor 
    #isbn 
    #anoPublicacao
    #disponivel

    constructor(titulo, autor, isbn, anoPublicacao, disponivel){
        this.#titulo = titulo;
        this.#autor = autor;
        this.#isbn = String(isbn);
        this.#anoPublicacao = Number(anoPublicacao);
        this.#disponivel = disponivel;
    }

    getAnoPublicacao(){
        return this.#anoPublicacao;
    }

    getIsbn(){
        return this.#isbn;
    }

    toJSON() {
        return {
            titulo: this.#titulo,
            autor: this.#autor,
            isbn: this.#isbn,
            anoPublicacao: this.#anoPublicacao,
            disponivel: this.#disponivel
        };
    }

}
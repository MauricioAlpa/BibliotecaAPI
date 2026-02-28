const date = new Date();

export class Biblioteca {
    #livros

    constructor(){
        this.#livros = [];
    }

    adicionarLivro(livro) {
        if(livro.getAnoPublicacao() < date.getFullYear() && livro.getIsbn().length == 13){
            this.#livros.push(livro)
            return true;
        } else {
            return false;
        }
    }

    listarLivros(){
        if(this.#livros.length === 0){
            return false
        }
        return this.#livros.map(livro => livro.toJSON()); //Metodo para pegar os atributos privados da classe livro e transformalos em JSON 
    }

    buscarPorIsbn(isbn){
        let resultado = this.#livros.find((livro) => livro.isbn === isbn);
        if(resultado){
            return resultado;
        }
        return false
    }

    removerIsbn(isbn){
        let arrLenght = this.#livros.length;
        this.#livros = this.#livros.filter((l) => l.isbn !== isbn);
        
        if(this.#livros.length < arrLenght){
            return true;
        } else {
            return false;
        }
    }
}
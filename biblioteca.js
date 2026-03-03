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
        let resultado = this.#livros.find((livro) => livro.getIsbn() === isbn);
        if(resultado){
            return resultado;
        }
        return false
    }

    removerIsbn(isbn){
        let arrLenght = this.#livros.length;
        this.#livros = this.#livros.filter((l) => l.getIsbn() !== isbn);
        
        if(this.#livros.length < arrLenght){
            return true;
        }
        return false;
    }

    atualiza(titulo, autor, isbn, anoPublicacao, disponivel){
        let alterou = false;

        
        const livro = this.#livros.find((l) => {
        
            const matchTitulo = titulo !== undefined && l.getTitulo() === titulo;
            const matchAutor = autor !== undefined && l.getAutor() === autor;

            // Retorna verdadeiro se corresponder pelo título OU pelo autor.
            return matchTitulo || matchAutor;
        });

        if(!livro){
            return false; 
        }

        if(isbn !== undefined){
            livro.setIsbn(isbn);
            alterou = true;
        }
        if(anoPublicacao !== undefined){
            livro.setAnoPublicacao(anoPublicacao);
            alterou = true;
        }
        if(disponivel !== undefined){
            livro.setDisponivel(disponivel);
            alterou = true;
        }

        return alterou;
    }
}
import { Livro } from "./livro.js";
import { Biblioteca } from "./biblioteca.js";
import express from "express";

const app = express();
app.use(express.json());
const port = 3000;
const biblioteca = new Biblioteca();

app.post('/biblioteca', (req, res) => {
    const {titulo, autor, isbn, anoPublicacao, disponivel} = req.body;
    const novoLivro = new Livro(titulo, autor, isbn, anoPublicacao, disponivel);
    const resultado = biblioteca.adicionarLivro(novoLivro);
    if(resultado){
        res.status(201).json({
            mensagem: "Livro adicionado com sucesso!",
        });
    } else {
        res.status(400).json({erro: "Livro não adicionado(Livro deve ter publicação menor que o ano atual e isbn com 13 caracteres"});
    }
})

app.get('/listarLivros', (req, res) => {
    const lista = biblioteca.listarLivros();
    if(lista){
        res.status(200).json(lista);
    }else{
        res.status(400).json({erro: "Lista vazia"});
    }
})

app.get('/buscarIsbn/:isbn', (req, res) => {
    const {isbn} = req.params;
    const resultado = biblioteca.buscarPorIsbn(isbn);
    if(resultado){
        res.status(200).json(resultado);
    }else{
        res.status(400).json({erro: "Livro não achado"});
    }
})

app.delete('/apagar/:isbn', (req, res) => {
    const {isbn} = req.params;
    const resultado = biblioteca.removerIsbn(isbn);
    console.log(resultado)
    if(resultado){
        res.status(200).json({mensagem: "Livro Apagado com sucesso!!"});
    }else{
        res.status(40).json({erro: "Livro não achado"});
    }
})


app.patch('/atualizar', (req, res) => {
    const { titulo, autor, isbn, anoPublicacao, disponivel } = req.body;
    
    if(!titulo && !autor){
        return res.status(400).json({ erro: 'Informe pelo menos titulo ou autor para localizar o livro' });
    }

    const resultado = biblioteca.atualiza(titulo, autor, isbn, anoPublicacao, disponivel);
    if(resultado){
        return res.status(200).json({ mensagem: 'Livro atualizado com sucesso' });
    }
    return res.status(404).json({ erro: 'Livro não encontrado ou nada para atualizar' });
});


app.listen(port, () =>{
    console.log(`Servidor rodando em http://localhost:${port}`)
})
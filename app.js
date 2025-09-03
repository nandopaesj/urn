const express = require('express');
const app = express();

app.use(express.json());
const PORT = 3000;

const books = {
    '0451450': {
        title: 'Em busca de um Cachorro Perdido',
        autor: 'Não sei',
        year: 1980
    },
    '00450050': {
        title: 'Livro 02',
        autor: 'Não sei',
        year: 2000
    }
}

//ROTA
app.get('/books/:urn', (req, res)=>{
    const urn = req.params.urn;
    if(books[urn]){
        res.status(200).json({
            urn: `urn:isbn:${urn}`,
            title: books[urn].title,
            author: books[urn].author,
            year: books[urn].year
        });
    }else{
        res.status(404).json({message: 'Livro não encontrado'})
    }
}),

app.post('/status-report', (req, res)=>{
    const { status, url } = req.body;

    console.log(`Código de status recebido: ${status}
        da URL: ${url}`);
    
    res.status(200).json({message: 'Status recebido com sucesso'})
})

app.listen(PORT, ()=>{
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
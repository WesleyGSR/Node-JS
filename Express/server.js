const express = require("express");
const app = express();

let produtos = [{id: 1, nome: "Caneta", preco: 1.50, }, {id: 2, nome: "Lápis", preco: 1.00}, 
    {id: 3, nome: "Caderno", preco: 15.00}, {id: 4, nome: "Borracha", preco: 0.50}, 
    {id: 5, nome: "Mochila", preco: 120.00}, {id: 6, nome: "Estojo", preco: 25.00}
];


//GET que retorna todos os produtos
app.get("/produtos", (req, res) => {
    res.json(produtos);
});

//GET que retorna um produto específico pelo id
app.get("/produtos/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const produto = produtos.find(p => p.id === id);
    if(produto){
        res.json(produto);
    } else {
        res.status(404).json({message: "Produto não encontrado"});
    }
});

//POST para adicionar um novo produto, retornando status 201
app.use(express.json());
app.post("/produtos", (req, res) => {
    const novoProduto = req.body;
    if(!novoProduto){
        res.status(400).json({message: "Dados do produto são obrigatórios"});
        return;
    }
    produtos.push(novoProduto);
    res.status(201).json(novoProduto);
});

//PUT para atualizar um produto existente pelo id
app.put("/produtos/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const indice = produtos.findIndex(p => p.id === id);
    if(indice !== -1){
        produtos[indice] = req.body;
        res.json(produtos[indice]);
    } else {
        res.status(404).json({message: "Produto não encontrado"});
    }
});

//DELETE para remover um produto pelo id
app.delete("/produtos/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const indice = produtos.findIndex(p => p.id === id);
    if(indice !== -1){
        produtos.splice(indice, 1);
        res.json({message: "Produto removido com sucesso"});
    } else {
        res.status(404).json({message: "Produto não encontrado"});
    }
});


//server ouvindo
app.listen(3000, () => {
    console.log("Server rodando na porta 3000");
});
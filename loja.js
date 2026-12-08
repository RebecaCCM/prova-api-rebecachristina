const express = require("express");
const app= express();
app.use(express.json());
//Loja De Jogos Digitais
let produtos =[
    {id:1, Nome: "Stardew Valley", Preço:"R$: 25"},
    {id:2, Nome:"The Sims 4", Preço:"R$:145"},
    {id:3, Nome:"Heartopia", Preço:"R$:89"},
];
let idproximo = 4;
let promo= true;
app.get("/produtos", (req,res) => {
    res.status(200).json(produtos);
  
});
app.get("/produtos/:id", (req, res) => {
  let id = Number(req.params.id);   // pega o id da rota e transforma em número
  let posicao = -1;                 
  for (let i = 0; i < produtos.length; i++) {  
    if (produtos[i].id === id) {      
      posicao = i;                  
      break;                        
    }
  }
  if (posicao !== -1) {             
    res.status(200).json(produtos[posicao]);   
  } else {                          
    res.status(404).json({ mensagem: "Produto não encontrado" });  
  }
});


app.post("/produtos", (req, res) => {
  let novoproduto = {             
    id: idproximo,              
    Nome: req.body.Nome,    
    Preço: req.body.Preço,
    Promoção: promo,
  };
idproximo++;    
    if(novoproduto.Preço < 100){
        promo = true
    }            
  produtos.push(novoproduto);      
  res.status(201).json(novoproduto);  
});

app.delete("/produtos/:id", (req,res) => {
let id = Number(req.params.id);   // pega o id da rota e transforma em número
  let posicao = -1;                 
  for (let i = 0; i < produtos.length; i++) {  
    if (produtos[i].id === id) {      
      posicao = i;                  
      break;                        
    }
  }
   if (posicao !== -1) {     
    produtos.splice(posicao,1);        
    res.status(200).json({mensagem: "Produto removido"});   
  } else {                          
    res.status(404).json({ mensagem: "Produto não encontrado" });  
  }

});

app.listen(3000,() => {
    console.log("O API está rodando em http://localhost:3000");
    
});


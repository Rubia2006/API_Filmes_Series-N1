const express = require("express");
const app = express();

app.use(express.json())

app.get("/", (req, res) => {
    res.send('API de filmes');
})

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta http://localhost:${PORT}`);

})

const filmes = [
    {
        id: 1,
        titulo: "Interestelar",
        genero: "ficção"
    },
    {
        id: 2,
        titulo:"O poderoso chefão",
        genero:"drama"
    },
    {
        id: 3,
        titulo:"Oblivion",
        genero:"ficção"
    },
    {
        id: 4,
        titulo:"Velozes e furiosos",
        genero:"ação"
    },
    {
        id: 5,
        titulo:"As branquelas",
        genero:"comédia"
    },
    {
        id: 6,
        titulo:"O Rei Leão",
        genero:"animação"   
    },
    {
        id: 7,
        titulo:"Eu sou a lenda",
        genero:"ficcão"
    },
];

app.get("/filmes", (req, res) => {
    res.json(filmes);
});


//Parâmetro de rotas 
//O ID vem da URL como texto(string), precisa ser convertido para numero(var)

app.get( "/filme/:id", (req, res) => {

    const id = number(req.params.id);
    const filmeEncontrado = filme.find((filmes) => filmes.id === id);
    res.json(filmeEncontrado);

});

app.post("/filmes", (req, res) => {

    const novoFilme = {

        id: filmes.length + 1,
        titulo: req.body.titulo,
        genero: req.body.genero,
    }

    filmes.push(novoFilme);
    //res.send("Filme adicionado com sucesso!")
    res.send(`Filme ${novoFilme.titulo} adicionado com sucesso!`);
});

//BD

const series = [
    
    {
        id: 1,
        titulo: "Breaking Bad",
        genero: "drama"
    },
    {
         id: 2,
        titulo:"Familia Sopranos",
        genero:"drama"
    },
    {
         id: 3,
        titulo:"O mentalista",
        genero:"policial"
    },
    {
         id: 4,
        titulo:"Grilmor Girls",
        genero:"comédia"
    },
    {
         id: 5,
        titulo:"La casa de papel",
        genero:"ficção"
    },
     {
         id: 6,
        titulo:"The Good Doctor",
        genero:"ficção"
    },
     {
         id: 7,
        titulo:"The Big Bang Theory",
        genero:"comédia"
    },
     {
         id: 8,
        titulo:"Mindhunter",
        genero:"policial"
    },
     {
         id: 9,
        titulo:"Outer Banks",
        genero:"aventura"
    },
     {
         id: 10,
        titulo:"Gossip Girl",
        genero:"drama"
     }
    ]

    app.get('/series', (req, res) => {
        res.send(series);
    })

    app.post('/series', (req, res) => {
        const novaSerie = {
            id: series.length + 1,
            titulo: req.body.titulo,
            genero: req.body.genero
                          }

        series.push(novaSerie);
        res.send(`Série ${novaSerie.titulo} adicionada com sucesso!`);
    })
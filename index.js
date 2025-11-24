const express = require('express')
const app = express()
const port = 3000


app.listen(port, () => {
    console.log(`Example app listening onn port ${port}`)
})

const listRecipies = [
    {
        title: "Ciambellone",
        content: "Cake",
        img: "cimbellone.jpg",
        tags: ["dolce", "buono"]
    },
    
    {
        title: "Craker Barbabietola",
        content: "Cake",
        img: "craker_barbabietola.jpg",
        tags: ["dolce", "buono"]
    },
    {
        title: "Pane Fritto",
        content: "Cake",
        img: "pane_fritto_dolce.jpg",
        tags: ["dolce", "buono"]
    }, {
        title: "Pasta Barbabietola",
        content: "Cake",
        img: "pasta_barbabietola.jpg",
        tags: ["dolce", "buono"]
    }, {
        title: "Torta Paesana",
        content: "Cake",
        img: "torta_paesana.jpg",
        tags: ["dolce", "buono"]
    }
]


app.get('/', (req, res) => {
    res.send('Server del mio blog')
})

app.get('/bacheca', (req, res) => {
    res.json(listRecipies)
})

app.use(express.static('public'));

const express = require('express');
const cors = require('cors');
const app = express();

app.use(express.json());
app.use(cors());

let tickets = [
    { id: 1, title: "Error en login", description: "No permite ingresar al sistema", status: "Pendiente" }
];

app.get('/api/tickets', (req, res) => {
    res.json(tickets);
});

app.post('/api/tickets', (req, res) => {
    const nuevoTicket = {
        id: tickets.length + 1,
        title: req.body.title,
        description: req.body.description,
        status: req.body.status || "Pendiente"
    };
    tickets.push(nuevoTicket);
    res.status(201).json(nuevoTicket);
});

app.listen(3000, () => {
    console.log("Servidor corriendo en http://localhost:3000");
});
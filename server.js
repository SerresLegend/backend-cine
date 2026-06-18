const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const Pelicula = require('./models/Pelicula'); 
const Ticket = require('./models/Ticket'); 

const app = express();
const PUERTO = 3000;

app.use(cors()); 
app.use(express.json());

const MONGO_URI = 'mongodb://127.0.0.1:27017/cinesantacruz';

mongoose.connect(MONGO_URI)
    .then(() => console.log(' Conectado a MongoDB (Cine Santa Cruz)'))
    .catch(err => console.error(' Error conectando a MongoDB:', err));



app.get('/', (req, res) => {
    res.send('Servidor de Cine Santa Cruz funcionando correctamente 🎬');
});

app.get('/api/cartelera', async (req, res) => {
    try {
        const peliculas = await Pelicula.find();
        res.json(peliculas);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener cartelera' });
    }
});

app.get('/api/peliculas/:id', async (req, res) => {
    try {
        const pelicula = await Pelicula.findById(req.params.id);
        if (!pelicula) return res.status(404).json({ mensaje: 'Película no encontrada' });
        res.json(pelicula);
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al buscar la película' });
    }
});

app.get('/api/ocupados', async (req, res) => {
    const { peliculaId, horario } = req.query;

    try {
        const tickets = await Ticket.find({ peliculaId, horario });
        
        let ocupados = [];
        tickets.forEach(ticket => {
            ocupados = ocupados.concat(ticket.asientos);
        });

        res.json(ocupados);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al obtener asientos ocupados' });
    }
});

app.post('/api/comprar', async (req, res) => {
    try {
        const nuevoTicket = new Ticket(req.body);
        await nuevoTicket.save(); 
        
        res.status(201).json({ mensaje: 'Compra exitosa', ticket: nuevoTicket });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error al procesar la compra' });
    }
});

app.get('/api/semilla', async (req, res) => {
    try {
        await Pelicula.deleteMany({});
        res.send(' Base de datos CINE SANTA CRUZ limpiada. Ejecuta el script "node Backend/models/subir_peliculas.js" para cargar la cartelera.');
    } catch (error) {
        res.status(500).send('Error en semilla');
    }
});

app.listen(PUERTO, () => {
    console.log(`🚀 Servidor Cine Santa Cruz corriendo en http://localhost:${PUERTO}`);
});
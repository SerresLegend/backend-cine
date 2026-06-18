const mongoose = require('mongoose');

const peliculaSchema = new mongoose.Schema({
    titulo: { 
        type: String, 
        required: true 
    },
    sinopsis: { 
        type: String, 
        required: true 
    },
    poster: { 
        type: String, 
        required: true 
    },
    etiqueta: { 
        type: String, 
        default: "" 
    },
    horarios: {
        type: [String], 
        required: true
    },
    precio: {
        type: Number,
        default: 75 
    }
});

const Pelicula = mongoose.model('Pelicula', peliculaSchema);

module.exports = Pelicula;
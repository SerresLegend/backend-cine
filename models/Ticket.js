const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
    peliculaId: String,
    titulo: String,
    horario: String,
    asientos: [String], 
    usuario: {
        nombre: String,
        email: String
    },
    fechaCompra: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Ticket', ticketSchema);
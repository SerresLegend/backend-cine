const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/cinesantacruz')
    .then(() => console.log('Buscando en la base de datos...'))
    .catch(err => console.error('Error conectando:', err));

const ticketSchema = new mongoose.Schema({
    titulo: String,
    horario: String,
    asientos: [String],
    usuario: { nombre: String }
});

const Ticket = mongoose.model('Ticket', ticketSchema);

async function verTickets() {
    try {
        const ventas = await Ticket.find();

        console.log('\n=== LISTA DE VENTAS REGISTRADAS ===');
        if (ventas.length === 0) {
            console.log('No hay ninguna venta guardada todavía.');
        } else {
            ventas.forEach((t, i) => {
                console.log(`\n TICKET #${i + 1}`);
                console.log(`Película: ${t.titulo}`);
                console.log(`Horario:  ${t.horario}`);
                console.log(`Asientos: ${t.asientos.join(', ')}`); 
                console.log(`Cliente:  ${t.usuario.nombre}`);
            });
        }
        console.log('\n===================================\n');

    } catch (error) {
        console.error(error);
    } finally {
        mongoose.connection.close(); 
    }
}

verTickets();
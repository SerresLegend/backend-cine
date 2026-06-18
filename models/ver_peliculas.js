const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/cinesantacruz')
    .then(() => console.log('Buscando películas en la base de datos...'))
    .catch(err => console.error('Error conectando:', err));

const peliSchema = new mongoose.Schema({
    titulo: String,
    sinopsis: String,
    poster: String,
    horarios: [String],
    precio: Number,
    etiqueta: String
});

const Pelicula = mongoose.model('Pelicula', peliSchema);

async function verCartelera() {
    try {
        const peliculas = await Pelicula.find();

        console.log('CARTELERA ACTUAL EN MONGODB');
        
        if (peliculas.length === 0) {
            console.log('La base de datos está vacía.');
        } else {
            console.log(`Total de películas encontradas: ${peliculas.length}\n`);
            
            peliculas.forEach((p, i) => {
                console.log(`[${i + 1}] ${p.titulo}`);
                console.log(`Precio: $${p.precio}`);
                console.log(`Horarios: ${p.horarios.join(', ')}`);
                console.log('-----------------------------------');
            });
        }
        console.log('\n=======================================\n');

    } catch (error) {
        console.error(error);
    } finally {
        mongoose.connection.close();
    }
}

verCartelera();
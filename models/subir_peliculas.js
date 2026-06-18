const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/cinesantacruz')
    .then(() => console.log(' Conectado a MongoDB para subir películas...'))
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

const peliculasParaSubir = [
    {
        titulo: "Intensamente 2",
        sinopsis: "Riley entra en la adolescencia y el Cuartel General sufre una repentina reforma para hacer sitio a algo totalmente inesperado: ¡nuevas emociones!",
        poster: "https://image.tmdb.org/t/p/w500/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg",
        etiqueta: "ANIMACIÓN",
        horarios: ["10:00", "12:30", "15:00", "17:30"],
        precio: 70
    },
    {
        titulo: "Deadpool & Wolverine",
        sinopsis: "Un apático Wade Wilson se esfuerza por adaptarse a la vida civil. Sus días como el mercenario moralmente flexible han quedado atrás.",
        poster: "https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg",
        etiqueta: "MARVEL",
        horarios: ["15:00", "18:00", "21:00", "23:59"],
        precio: 90
    },
    {
        titulo: "Mi Villano Favorito 4",
        sinopsis: "Gru, Lucy y las niñas dan la bienvenida a un nuevo miembro de la familia, Gru Jr., que se empeña en atormentar a su padre.",
        poster: "https://image.tmdb.org/t/p/w500/3w84hCFJATpiCO5g8hpdWVPBbmq.jpg",
        etiqueta: "FAMILIAR",
        horarios: ["11:00", "13:00", "16:00"],
        precio: 65
    },
    {
        titulo: "Bad Boys: Ride or Die",
        sinopsis: "Los policías más famosos del mundo regresan con su icónica mezcla de acción al límite y comedia escandalosa.",
        poster: "https://image.tmdb.org/t/p/w500/nP6RliHjxsz4irTKsxe8FRhKZYl.jpg",
        etiqueta: "ACCIÓN",
        horarios: ["19:00", "21:30"],
        precio: 80
    },
    {
        titulo: "El Planeta de los Simios: Nuevo Reino",
        sinopsis: "Ambientada varias generaciones en el futuro tras el reinado de César, en la que los simios son la especie dominante.",
        poster: "https://image.tmdb.org/t/p/w500/gKkl37BQuKTanygYQG1pyYgLVgf.jpg",
        etiqueta: "ESTRENO",
        horarios: ["13:00", "16:00", "19:00"],
        precio: 85
    },
    {
        titulo: "Furiosa",
        sinopsis: "Mientras el mundo caía, la joven Furiosa es arrebatada del Lugar Verde de Muchas Madres y cae en manos de una gran Horda.",
        poster: "https://image.tmdb.org/t/p/w500/iADOJ8Zymht2JPMoy3R7xceZprc.jpg",
        etiqueta: "IMAX",
        horarios: ["14:30", "17:30", "20:30"],
        precio: 95
    },
    {
        titulo: "Dune: Part Two",
        sinopsis: "El duque Paul Atreides se une a los Fremen y comienza un viaje espiritual y marcial para convertirse en Muad'dib.",
        poster: "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
        etiqueta: "ÉPICA",
        horarios: ["15:00", "18:45"],
        precio: 90
    },
    {
        titulo: "Godzilla x Kong",
        sinopsis: "Una aventura cinematográfica completamente nueva, que enfrentará al todopoderoso Kong y al temible Godzilla.",
        poster: "https://image.tmdb.org/t/p/w500/tMefBSflR6PGQLv7WvFPpKLZkyk.jpg",
        etiqueta: "3D",
        horarios: ["16:00", "18:30", "21:00"],
        precio: 85
    },
    {
        titulo: "Kung Fu Panda 4",
        sinopsis: "Po está listo para convertirse en el líder espiritual del Valle de la Paz, pero necesita un sucesor.",
        poster: "https://image.tmdb.org/t/p/w500/kDp1vUBnMpe8ak4rjgl3cLELqjU.jpg",
        etiqueta: "FAMILIAR",
        horarios: ["11:00", "13:00"],
        precio: 60
    },
    {
        titulo: "The Fall Guy",
        sinopsis: "Un doble de acción maltratado y pasado de moda se encuentra trabajando en un set de cine con una estrella desaparecida.",
        poster: "https://image.tmdb.org/t/p/w500/tSz1qsmSJon0rqjHBxXZmrotuse.jpg",
        etiqueta: "ACCIÓN",
        horarios: ["14:00", "16:30"],
        precio: 75
    },
    {
        titulo: "Civil War",
        sinopsis: "Un viaje a través de una América distópica en un futuro cercano, siguiendo a un equipo de periodistas militares.",
        poster: "https://image.tmdb.org/t/p/w500/sh7Rg8Er3tFcN9BpKIPOMvALgZd.jpg",
        etiqueta: "DRAMA",
        horarios: ["18:00", "20:30"],
        precio: 80
    },
    {
        titulo: "Ghostbusters: Apocalipsis",
        sinopsis: "La familia Spengler regresa al lugar donde empezó todo, el icónico parque de bomberos de Nueva York.",
        poster: "https://image.tmdb.org/t/p/w500/stmYfCUGd8Iy6kAMBr6AmWqx8Bq.jpg",
        etiqueta: "AVENTURA",
        horarios: ["14:00", "16:45"],
        precio: 75
    }
];

async function subirCartelera() {
    try {
        console.log('  Borrando películas antiguas...');
        await Pelicula.deleteMany({});
        console.log(' Base de datos limpia.');

        console.log(' Subiendo nuevas películas...');
        await Pelicula.insertMany(peliculasParaSubir);
        
        console.log(`\n ¡ÉXITO! Se han subido ${peliculasParaSubir.length} películas a la base de datos.`);

    } catch (error) {
        console.error(' Error al subir películas:', error);
    } finally {
        mongoose.connection.close();
    }
}

subirCartelera();
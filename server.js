const express = require('express');
const cors = require('cors');
const app = express();
const port = 3001;

app.use(cors());

// Servir archivos estáticos (las imágenes)
app.use('/img', express.static('img'));

const peliculas = [
  {
    id: 1,
    titulo: "Saint Catherine",
    imagen: "http://localhost:3001/img/SaintCatherine.jpg"
  },
  {
    id: 2,
    titulo: "Las Aventuras de Tommy",
    imagen: "http://localhost:3001/img/Gatos.jpg"
  },
  {
    id: 3,
    titulo: "10 Vidas",
    imagen: "http://localhost:3001/img/10Vidas.jpg"
  },
  {
    id: 4,
    titulo: "Los 4 Fantásticos y Silver Surfer",
    imagen: "http://localhost:3001/img/Fantastic.jpg"
  },
  {
    id: 5,
    titulo: "Transformers 4: La Era de la Extinción",
    imagen: "http://localhost:3001/img/Transformers.jpg"
  },
  {
    id: 6,
    titulo: "Tarot de la Muerte",
    imagen: "http://localhost:3001/img/TarotMuerte.jpg"
  },
  {
    id: 7,
    titulo: "Una Jungla de Locura",
    imagen: "http://localhost:3001/img/JunglaLocura.jpg"
  },
  {
    id: 8,
    titulo: "Shrek 2",
    imagen: "http://localhost:3001/img/Shrek2.jpg"
  },
  {
    id: 9,
    titulo: "Culpa tuya",
    imagen: "http://localhost:3001/img/CulpaTuya.jpg"
  },
  {
    id: 10,
    titulo: "Entrenando a Papá",
    imagen: "http://localhost:3001/img/EntrenandoPapá.jpg"
  },
  {
    id: 11,
    titulo: "Paranorman",
    imagen: "http://localhost:3001/img/Paranorman.jpg"
  },
  {
    id: 12,
    titulo: "Fromula Vody",
    imagen: "http://localhost:3001/img/FormulaVody.jpg"
  }
];

app.get('/api/peliculas', (req, res) => {
  res.json(peliculas);
});

app.listen(port, () => {
  console.log(`API corriendo en http://localhost:${port}`);
});

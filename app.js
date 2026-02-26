const express = require('express');
const app = express();
const fs = require('fs');
const port = 3000;

app.use(express.json());

function llegirDades() {
  const dadesJSON = fs.readFileSync('./data/motocicletes.json', 'utf8');
  return JSON.parse(dadesJSON);
}

function escriureDades(dades) {
  const dadesJSON = JSON.stringify(dades, null, 2);
  fs.writeFileSync('./data/motocicletes.json', dadesJSON);
}


app.post('/motocicletes', (req, res) => {
  const dades = llegirDades();
  const novaMoto = {
    id: dades.length > 0 ? dades[dades.length - 1].id + 1 : 1, // ID incremental
    marca: req.body.marca,
    model: req.body.model,
    any: req.body.any
  };
  dades.push(novaMoto);
  escriureDades(dades);
  res.status(201).json(novaMoto);
});


app.get('/motocicletes', (req, res) => {
  const dades = llegirDades();
  res.json(dades);
});


app.get('/motocicletes/:id', (req, res) => {
  const dades = llegirDades();
  const id = parseInt(req.params.id);
  const moto = dades.find(m => m.id === id); // Mètode modern per buscar en l'array

  if (moto) {
    res.json(moto);
  } else {
    res.status(404).send('Motocicleta no trobada');
  }
});


app.put('/motocicletes/:id', (req, res) => {
  const dades = llegirDades();
  const id = parseInt(req.params.id);
  const index = dades.findIndex(m => m.id === id);

  if (index !== -1) {
    dades[index].marca = req.body.marca || dades[index].marca;
    dades[index].model = req.body.model || dades[index].model;
    dades[index].any = req.body.any || dades[index].any;

    escriureDades(dades);
    res.json(dades[index]);
  } else {
    res.status(404).send('Motocicleta no trobada');
  }
});


app.delete('/motocicletes/:id', (req, res) => {
  const dades = llegirDades();
  const id = parseInt(req.params.id);
  const dadesFiltrades = dades.filter(m => m.id !== id);

  if (dades.length !== dadesFiltrades.length) {
    escriureDades(dadesFiltrades);
    res.send('Motocicleta eliminada');
  } else {
    res.status(404).send('Motocicleta no trobada');
  }
});


app.listen(port, () => {
  console.log(`Servidor actiu a http://localhost:${port}`);
})
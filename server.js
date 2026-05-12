const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();

app.use(cors());
app.use(bodyParser.json());

let commandes = [];

app.get("/", (req, res) => {
  res.send("Serveur Vortex actif 🚀");
});

app.post("/commandes", (req, res) => {

  commandes.push(req.body);

  res.json({
    message: "Commande ajoutée ✅"
  });
});

app.get("/commandes", (req, res) => {

  res.json(commandes);
});

app.listen(3000, () => {
  console.log("Serveur Vortex lancé sur port 3000");
});
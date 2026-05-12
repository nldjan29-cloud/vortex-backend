const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

let commandes = [];

/* 📦 ENREGISTRER COMMANDE */
app.post("/commande", (req, res) => {
    const data = req.body;
    commandes.push(data);

    console.log("Nouvelle commande :", data);

    res.json({ message: "Commande enregistrée", success: true });
});

/* 📊 VOIR COMMANDES */
app.get("/commandes", (req, res) => {
    res.json(commandes);
});

app.listen(3000, () => {
    console.log("Serveur Vortex lancé sur port 3000");
}); 
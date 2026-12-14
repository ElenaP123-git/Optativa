var express = require("express");
var router = express.Router();
var Juego = require("../models/juego");

router.get("/", async function(req, res) {
  var plataformas = await Juego.distinct("plataforma");
  res.render("plataformas", { titulo: "Plataformas", plataformas: plataformas, juegos: null });
});

router.get("/:nombre", async function(req, res) {
  var juegos = await Juego.find({ plataforma: req.params.nombre }).sort({ titulo: 1 });
  res.render("plataformas", { titulo: "Plataforma: " + req.params.nombre, plataformas: [], juegos: juegos });
});

module.exports = router;

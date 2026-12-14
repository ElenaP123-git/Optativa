var express = require("express");
var router = express.Router();
var Juego = require("../models/juego");

router.get("/", async function(req, res) {
  try {
    var plataformas = await Juego.distinct("plataforma");
    res.render("plataformas", {
      titulo: "Plataformas",
      plataformas: plataformas,
      juegos: []
    });
  } catch (error) {
    res.render("plataformas", {
      titulo: "Plataformas",
      plataformas: [],
      juegos: []
    });
  }
});

router.get("/:nombre", async function(req, res) {
  try {
    var plataforma = req.params.nombre;
    var juegos = await Juego.find({ plataforma: plataforma }).sort({ titulo: 1 });
    res.render("plataformas", {
      titulo: "Plataforma: " + plataforma,
      plataformas: [],
      juegos: juegos
    });
  } catch (error) {
    res.render("plataformas", {
      titulo: "Plataformas",
      plataformas: [],
      juegos: []
    });
  }
});

module.exports = router;
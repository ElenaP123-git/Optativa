var express = require("express");
var router = express.Router();
var Juego = require("../models/juego");

router.get("/", async function(req, res) {
  try {
    var total = await Juego.countDocuments();
    res.render("index", { titulo: "GameZone", total: total });
  } catch (error) {
    res.render("index", { titulo: "GameZone", total: 0 });
  }
});

module.exports = router;
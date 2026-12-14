var express = require("express");
var router = express.Router();
var Juego = require("../models/juego");

router.get("/", async function(req, res) {
  var total = await Juego.countDocuments();
  res.render("index", { titulo: "GameZone", total: total });
});

module.exports = router;
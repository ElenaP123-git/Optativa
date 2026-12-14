var mongoose = require("mongoose");

var juegoSchema = new mongoose.Schema({
  titulo: { type: String, required: true, unique: true },
  plataforma: { type: String, required: true },
  precio: { type: Number, required: true, min: 0 }
});

var Juego = mongoose.model("Juego", juegoSchema, "juegos");

module.exports = Juego;
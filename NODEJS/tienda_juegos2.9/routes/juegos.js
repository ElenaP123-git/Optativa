var express = require("express");
var router = express.Router();
var Juego = require("../models/juego");

router.get("/", async function(req, res) {
  var juegos = await Juego.find().sort({ _id: -1 });
  res.render("juegos", {
    titulo: "Juegos",
    subtitulo: "Total: " + juegos.length + " juegos",
    juegos: juegos
  });
});

router.get("/baratos", async function(req, res) {
  var juegos = await Juego.find({ precio: { $lt: 30 } }).sort({ precio: 1 });
  res.render("juegos", {
    titulo: "Juegos baratos",
    subtitulo: "Total: " + juegos.length + " juegos",
    juegos: juegos
  });
});

router.get("/crear", function(req, res) {
  res.render("crear", { titulo: "Nuevo juego", datos: {} });
});

router.post("/", async function(req, res) {
  var datos = req.body;
  try {
    await Juego.create(datos);
    res.redirect("/juegos");
  } catch (error) {
    res.render("crear", {
      titulo: "Nuevo juego",
      datos: datos,
      error: "Revisa los datos: título, plataforma y precio (0 o más) son obligatorios"
    });
  }
});

router.get("/:id", async function(req, res) {
  try {
    var juego = await Juego.findById(req.params.id);
    if (!juego) {
      return res.render("detalle", {
        titulo: "Error",
        error: true,
        mensaje: "Juego no encontrado"
      });
    }
    res.render("detalle", {
      titulo: juego.titulo,
      juego: juego,
      error: false
    });
  } catch (error) {
    res.render("detalle", {
      titulo: "Error",
      error: true,
      mensaje: "Juego no encontrado"
    });
  }
});

router.put("/:id", async function(req, res) {
  try {
    var editado = await Juego.findByIdAndUpdate(req.params.id, req.body, {
      runValidators: true,
      new: true
    });
    if (!editado) {
      return res.json({ estado: false, mensaje: "El juego no existe" });
    }
    res.json({ estado: true, mensaje: "Juego editado" });
  } catch (error) {
    res.json({ estado: false, mensaje: "No se pudo editar: revisa los datos" });
  }
});

router.delete("/:id", async function(req, res) {
  try {
    var borrado = await Juego.findByIdAndDelete(req.params.id);
    if (!borrado) {
      return res.json({ estado: false, mensaje: "El juego no existe" });
    }
    res.json({ estado: true, mensaje: "Juego eliminado" });
  } catch (error) {
    res.json({ estado: false, mensaje: "No se pudo eliminar" });
  }
});

module.exports = router;
var mongoose = require('mongoose');

var plataformaSchema = new mongoose.Schema({
  nombre: { type: String, required: true, trim: true },
  fabricante: { type: String, required: true, trim: true },
  anio: { type: Number, required: true }
});

module.exports = mongoose.model('Plataforma', plataformaSchema, 'plataformas');
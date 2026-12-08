var express = require('express');
var app = express();
var PORT = 3000;

app.set('view engine', 'ejs');
app.set('views', __dirname + '/views');
app.use(express.static(__dirname + '/public'));

app.use('/', require('../NODEJS/tienda-juegos2.7/routes/web'));
app.use('/juegos', require('../NODEJS/tienda-juegos2.7/routes/juegos'));
app.use('/plataformas', require('./routes/plataformas'));

// 404
app.use(function(req, res) {
  res.status(404).render('404', { titulo: 'Página no encontrada' });
});

app.listen(PORT, function() {
  console.log('Servidor en http://localhost:' + PORT);
});
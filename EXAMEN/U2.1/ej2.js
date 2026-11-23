var fs = require("fs");

console.log("1. Arrancando script en Node " + process.version);

var cabecera = fs.readFileSync("cabecera.txt", "utf8");
console.log("2. Cabecera: " + cabecera);

fs.readFile("cuerpo.txt", "utf8", function(err,contenido){
    if(err){
        console.log("3. Error leyendo cuerpo: " + err.message);
    }
    else{
        console.log("3. Cuerpo: " + datos);
    }
});

console.log("4. Lectura asíncrona pedida (no bloquea)");

setTimeout(function(){
    console.log("5. Fin del aviso tras 1.5 segundos");
}, 1500);
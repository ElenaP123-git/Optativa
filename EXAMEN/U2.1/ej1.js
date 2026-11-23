var fs = require("fs");

console.log("Iniciando lectura...");

fs.readFile("datos.txt", "utf-8", function(err,contenido){
    if(err){
        console.log("Error " + err.message);
    } 
    else{
        console.log("Contenido: " + contenido);
    }
});

console.log("Petición enviada");
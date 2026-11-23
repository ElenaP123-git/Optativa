var fs = require("fs/promises");

function contarPendientes(lista){
    var contador = 0;
    for(var i = 0; i < lista.length; i++){
        if (lista[i].hecha === false) {
            contador = contador + 1;
    }
    } return contador;
}

function pausaBreve(ms){
    return new Promise(function(resolve,reject){
        if(ms <0){
            reject(new Error("Tiempo inválido"));
        }
        else{
            setTimeout(function(){
                resolve("Han pasado " + ms + " ms");
            }, ms);
        }
    });
}

module.exports = {
    contarPendientes : contarPendientes,
    pausaBreve : pausaBreve
}
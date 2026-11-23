var gestorTareas = require("./gestorTareas");
var fsPromises = require("fs/promises");
var pc = require('picocolors');

async function ejecutar(){
    try{
        var mensaje = await gestorTareas.pausaBreve(500);
        console.log(mensaje);

        var contenido = await fsPromises.readFile("tareas.json", "utf-8");
        var lista = JSON.parse(contenido); //convierto a lista (necesario para leer el json y podeer usar .hecha, .titulo...)
        var totalPendientes = gestorTareas.contarPendientes(lista);

        if(totalPendientes > 0){
            console.log(pc.yellow("Tareas pendientes: " + totalPendientes));
        } else{
            console.log(pc.green("No hay tareas pendientes"));
        }
    } catch(err){
        console.log(pc.red("Error: " + err.message));
    }
}

ejecutar();
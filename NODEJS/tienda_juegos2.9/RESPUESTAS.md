Respuestas

1. ¿Por qué `?plataforma=Xbox` responde 200 con `[]` y no 404?
Porque el recurso `/api/juegos` existe y la petición es correcta. El filtro simplemente no encuentra ningún juego, y una lista vacía no es un error.

2. Sin `returnDocument: 'after'`, ¿qué precio devuelve el PUT de 9.99? ¿Se ha guardado?
Devuelve 19.99, el documento tal como estaba antes de modificarlo. El cambio sí se ha guardado: un GET posterior muestra 9.99.

3. ¿Por qué REST Client obtiene los juegos y el navegador no?
CORS es una protección del navegador. El servidor responde en los dos casos, pero el navegador no deja que una página de otro origen (puerto 4200) lea la respuesta del puerto 3000 si no llega la cabecera `Access-Control-Allow-Origin`. REST Client no es un navegador y no aplica esa regla.

4. ¿Por qué con `http://127.0.0.1:4200` vuelve el error?
El origen es protocolo + dominio + puerto, y se compara como texto. Aunque `127.0.0.1` y `localhost` sean la misma máquina, son orígenes distintos, y cors solo permite `http://localhost:4200`.

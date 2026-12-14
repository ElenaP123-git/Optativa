# tienda-juegos (U2.9)

1. `npm install`
2. Copia `.env.example` a `.env` y pon tu cadena de Atlas (base `gamezone`).
3. Terminal 1: `npm run dev` (puerto 3000)
4. Terminal 2: `npm run cliente` (puerto 4200)

Para la captura del error de CORS, comenta la línea `app.use("/api", cors(...))` de `app.js`.

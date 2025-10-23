const express = require("express");
const cors = require("cors");
const conection= require('./database/conection');
const { default: mongoose } = require("mongoose");

const swaggerUI = require('swagger-ui-express');
const swaggerDocumentation = require('./swagger.json'); 

    conection();
    
    const conferenciasRoutes= require("./routes/conferencias.routes");
    const conciertoRoutes= require("./routes/concierto.routes");
    const culturaRoutes= require("./routes/cultural.routes");
    const eventosRoutes= require("./routes/eventoD.routes");
    const gruposRoutes= require("./routes/grupos.routes");
    const ponentesRoutes= require("./routes/ponente.routes");

    const{vesion} = require ('mongoose');
    const app= express();
    const PORT= 3690;
    Array
    app.use(cors());

    app.use(express.json());
    app.use(express.urlencoded(
        {
            extended: true
        }
    ));

    app.use('/doc', swaggerUI.serve, swaggerUI.setup(swaggerDocumentation));

    app.use("/api/v1/conferencia",conferenciasRoutes);
    app.use("/api/v1/concierto",conciertoRoutes);
    app.use("/api/v1/cultura",culturaRoutes);
    app.use("/api/v1/evento",eventosRoutes);
    app.use("/api/v1/grupos",gruposRoutes);
    app.use("/api/v1/ponentes",ponentesRoutes);

app.listen(PORT, () => {
    console.log(`El server is running on http://localhost:${PORT}`);
})
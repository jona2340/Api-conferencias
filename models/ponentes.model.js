const {Schema, model, Types, default: mongoose} = require("mongoose");
const {trim , default: _default}= require("validator")

const ponenteSchema= new Schema({
    nombre_ponente:{
        type: String,
        require: true,
        trim: true
    },
    trayectoria_profesional:{
        type: String,
        require: false,
    },
    logros_relevantes:{
        type: String,
        require: false,
    },
    historia_potencial:{
        type: String,
        require: false,
        trim:true
    },
    calificacion:{
        type: Number,
        require: true
    },
    imagen:{
        type: String,
        default: "imagen-del-platillo.jpg"
    }

});

module.exports= model(
    "ponenteSchema",
    ponenteSchema,
    "ponenteSchema"
)
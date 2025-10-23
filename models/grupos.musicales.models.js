const {Schema, model, Types} = require("mongoose");
const {trim , default: _default}= require("validator")
const mongoose = require('mongoose');

const gruposMusicalesSchema= new Schema({
    nombre_artistico:{
        type: String,
        require: true,
        trim: true
    },
    formacion:{
        type: String,
        require: true,
    },
    integrantes:{
        type: String,
        require: true,
    },
    estilo_musical:{
        type: String,
        require: true
    },
    ventas_discos:{
        type: String,
        require: true
    },
    discografia:{
        type: String,
        require: true
    }

});


module.exports= model(
    "gruposMusicalesSchema",
    gruposMusicalesSchema,
    "gruposMusicalesSchema",
)
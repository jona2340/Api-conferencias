const {Schema, model, Types} = require("mongoose");
const {trim , default: _default}= require("validator")

const eventoDSchema= new Schema({
    nombre:{
        type: String,
        require: true,
        trim: true
    },
    deporte:{
        type: String,
        require: true,
    },
    fecha:{
        type: Date,
        require: true,
    },
    horario:{
        type: Number,
        require: false,
        trim:true
    },
    estado:{
        type: String
    }

});

module.exports= model(
    "eventosD",
    eventoDSchema,
    "participates"
)
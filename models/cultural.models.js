const {Schema, model, Types} = require("mongoose");
const {trim , default: _default}= require("validator")

const culturalSchema= new Schema({
    nombre:{
        type: String,
        require: true,
        trim: true
    },
    fecha:{
        type: Date,
        require: true
    },
    lugar:{
        type: String,
        require: false
    },
    precio:{
        type: Number,
        trim: true
    },
    categoria:{
        type: String,
        require: true
    }

});

module.exports= model(
    "culturales",
    culturalSchema,
    "equipos"
)
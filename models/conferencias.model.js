const {Schema, model, Types} = require("mongoose");
const {trim , default: _default}= require("validator")

const conferenciasSchema= new Schema({
    nombre_conferencista:{
        type: String,
        require: true,
        trim: true
    },
    fecha:{
        type: Number,
        require: false,
    },
    hora:{
        type: Number,
        require: true,
    },
    objetivo:{
        type: String,
        require: false,
        trim:true
    },
    lugar:{
        type: String,
        require: true
    },
    evento_privado:{
        type: String,
        require: true,
    },
    ponetos:{
        type: Schema.Types.ObjectId, 
        ref: 'ponenteSchema'
    }

});

module.exports= model(
    "conferencias",
    conferenciasSchema,
    "conferencias"
)
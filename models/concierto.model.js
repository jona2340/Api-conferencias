const {Schema, model, Types, default: mongoose} = require("mongoose");
const {trim , default: _default}= require("validator")
const conciertoSchema = new Schema({
    nombre: {
        type: String,
        required: true, 
        trim: true
    },
    artista: {
        type: String,
        required: true, 
    },
    fecha: {
        type: Date, 
        required: true, 
    },
    ubicacion: {
        type: String,
        required: true, 
    },
    horario: {
        type: String, 
        required: false,
        trim: true
    },
    categoria: {
        type: String
    },

    grupo: {
        type: Schema.Types.ObjectId, 
        ref: 'gruposMusicalesSchema' 
    }
});


module.exports= model(
    "conciertos",
    conciertoSchema,
    "conciertos"
)
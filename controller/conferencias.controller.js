//proyecto.controller.js

//1.- importar el modelo que vamos a ocupar en este controlador
const conferencias = require('../models/conferencias.model');
const Ponetos = require('../models/ponentes.model');

//2.- Crear metodos (acciones que hara el controlador)

    //guardarRegistro
    const guardar = async(req, res)=>{
       /** */ try {
            //1.- Recibir los datos
            const {nombre_conferencista, fecha, hora, objetivo, lugar, evento_privado,ponetos}= req.body;
            
            //2.-Validar datos obligatorios
            if (!nombre_conferencista|| !fecha || !hora || !lugar || !evento_privado ) {
                res.status(400).json({
                    status: "Error",
                    message: "Los campos nombre_conferencista, fecha, hora, lugar, evento_privado son obligatorios"
                })
            }
            //3.-Crear objeto usando el modelo
            const  nuevaConferencia= new conferencias({
                nombre_conferencista,
                fecha,
                hora,
                objetivo,
                lugar,
                evento_privado,
                ponetos: ponetos

            })
            //4.-Guardar ese objeto en la base de datos
            const conferenciaGuardado= await nuevaConferencia.save();
            //5.-Devolver una respueta
            return res.status(201).json({
                status: "success",
                message: "Conferencia guardada correctamente",
                data: conferenciaGuardado
            })
        } catch (error) {
            console.log("ERROR al guardar conferencia", error);
            return res.status(500).json({
                status: "error",
                message: "Error del servidor",
                error: error.message
            });
        }
    };
    //obtener todos
    const listarTodos = async (req, res)=>{
        try {
           //1.- obtener datos de la BD 
        const conferenciaBD = await conferencias.find({}).populate("ponetos");
           //2.- Responder
        return res.status(200).json({
            status: "success",
            message: "Todos las conferencias almacenadas en la BD",
            data:conferenciaBD
        })
        } catch (error) {
            return res.status(500).json({
                status: "error",
                message: "Error del servidor",
                error: error.message
            });
        }
    } 

    //obtenerPorID
    const conferenciaPorId = async (req, res)=>{
        try {
          //1.- Recoger el parametro de la URL
        const id= req.params.id;
        
          //2.- Buscar ese id en la BD
        const conferenciaBuscado= await conferencias.findById(id).populate("ponetos");

          //3.- si no existe, responder 404
        if (!conferenciaBuscado) {
            return res.status(404).json({
                status: "error ",
                message: "Conferencia no encontrado en la BD"
            })
        }

          //4.- si si existe, responder ok 200
        return res.status(200).json({
            status: 'succes',
            message: "conferencia encontrado en la BD",
            data: conferenciaBuscado
        })

        } catch (error) {
            console.log("Error al encontrar conferencia", error);
            return res.status(500).json({
                status: "error",
                message: "Error del servidor",
                error: error.message
            });
        }
    }
    //eliminar
    const eliminarConferencia= async(req, res)=>{
        try {
            //1- recoger parametro id de la URL
            const id= req.params.id;
            
            //2.-Busascar, eliminar y obtener el documento eliminado
            const conferenciaEliminado = await conferencias.findByIdAndDelete(id).lean();

            //si no exites, responder un 404
            if (!conferenciaEliminado) {
                return res.status(404).json({
                    status: "error",
                    message: "conferencia no encontrado"
                })
            }

            if (conferenciaEliminado.ponetos) {
            await Ponetos.findByIdAndDelete(conferenciaEliminado.ponetos, {
            $pull: { conciertos: conferenciaEliminado._id }
            });
                }

            //4.- si si exite responder ok
            return res.status(200).json({
                status: "succes",
                message: "Conferencia eliminado correctamente",
                data: conferenciaEliminado
            })
        } catch (error) {
            console.log("Error al eliminar conferencia", error);
            return res.status(500).json({
                status: "error",
                message: 
                "Error del servidor",
                error: error.message
            });
        }
    }
    //actualizar
    const actualizarConferencia= async(req, res)=>{
        try {
            //1.-recoger el paramentro id de la URL
            const id = req.params.id;

            //2.- Recibir los datos a actualizar desde el body
            const {nombre_conferencista, fecha, hora, objetivo, lugar, evento_privado, ponetos}= req.body;

            //3.- Validar que almenos un campo venga para actualizar
            if (!nombre_conferencista && !fecha && !hora && !lugar && !evento_privado && !ponetos ) {
                return res.satus(400).json({
                    status: "error",
                    message: "Debe proporcionar almenos un campo para actualizar"
                })
            } 
            //4.- Crear un objeto con solo los campos que viene en la solicitud o en el body
            const datosActualizar= {};
            if (nombre_conferencista) datosActualizar.nombre_conferencista = nombre_conferencista;
            if (fecha) datosActualizar.fecha = fecha; 
            if (hora) datosActualizar.hora = hora; 
            if (objetivo) datosActualizar.objetivo = objetivo; 
            if (lugar) datosActualizar.lugar = lugar;
            if (evento_privado) datosActualizar.evento_privado = evento_privado;
            if (ponetos) datosActualizar.ponetos = ponetos;
            
            //5.- Buscar y actualizar el resgistro en la BD
            const conferenciaAcutualizado = await conferencias.findByIdAndUpdate(id, datosActualizar,{
                new: true, // Devolver el documento actualizado
                runValidators: true //Ejecuta las validadciones del Schema

            })
            //6.- Si no existe el proyecto responder un 404
            if (!conferenciaAcutualizado) {
                return res.satus(404).json({
                    status: "error",
                    message: "conferencia no encontrado"
                })
            }

            if (conferenciaAcutualizado.ponetos) {
                await Ponetos.findByIdAndUpdate(conferenciaAcutualizado.ponetos, {
                    $pull: { ponetos: conferenciaAcutualizado.ponetos }
                });
            }

            //7.- Si existe el proyecto y si lo actualizazo, responder con un 200 ok
            return res.status(200).json({
                status: "succes",
                message: "conferencia actualizado correctamente",
                data: conferenciaAcutualizado
            })
        } catch (error) {
            console.log("Error al actualizar conferencia", error);
            return res.status(500).json({
                status: "error",
                message: 
                "Error del servidor",
                error: error.message
            });
        }
    }
//3.-Exportar los metodos
module.exports={
    guardar,
    listarTodos,
    conferenciaPorId,
    eliminarConferencia,
    actualizarConferencia
}
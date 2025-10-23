//proyecto.controller.js

//1.- importar el modelo que vamos a ocupar en este controlador
const grupos = require('../models/grupos.musicales.models');

//2.- Crear metodos (acciones que hara el controlador)

    //guardarRegistro
    const guardar = async(req, res)=>{
       /** */ try {
            //1.- Recibir los datos
            const {nombre_artistico, formacion, integrantes, estilo_musical, ventas_discos, discografia}= req.body;
            //2.-Validar datos obligatorios
            if (!nombre_artistico|| !formacion || !integrantes || !estilo_musical || !ventas_discos || !discografia) {
                res.status(400).json({
                    status: "Error",
                    message: "Los campos nombre_artistico, formacion, integrantes, estilo_musical, ventas_discos, discografia son obligatorios"
                })
            }
            //3.-Crear objeto usando el modelo
            const  grupoPlatillo = new grupos({
                nombre_artistico,
                formacion,
                integrantes,
                estilo_musical,
                ventas_discos,
                discografia
            })
            //4.-Guardar ese objeto en la base de datos
            const grupoGuardado= await grupoPlatillo.save();
            //5.-Devolver una respueta
            return res.status(201).json({
                status: "success",
                message: "Grupo guardado correctamente",
                data: grupoGuardado
            })
        } catch (error) {
            console.log("ERROR al guardar Grupo", error);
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
           const GrupoBD = await grupos.find();
           //2.- Responder
           return res.status(200).json({
            status: "success",
            message: "Todos los conciertos almacenados en BD",
            data:GrupoBD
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
    const grupoPorID = async (req, res)=>{
        try {
          //1.- Recoger el parametro de la URL
          const id= req.params.id;
          
          //2.- Buscar ese id en la BD
          const grupoBuscado= await grupos.findById(id);

          //3.- si no existe, responder 404
          if (!grupoBuscado) {
            return res.status(404).json({
                status: "error ",
                message: "grupo no encontrado en la BD"
            })
          }

          //4.- si si existe, responder ok 200
          return res.status(200).json({
            status: 'succes',
            message: "grupo encontrado en la BD",
            data: grupoBuscado
          })

        } catch (error) {
            console.log("Error al encontrar grupo", error);
            return res.status(500).json({
                status: "error",
                message: "Error del servidor",
                error: error.message
            });
        }
    }
    //eliminar
    const eliminargrupo= async(req, res)=>{
        try {
            //1- recoger parametro id de la URL
            const id= req.params.id;
            
            //2.-Busascar, eliminar y obtener el documento eliminado
            const grupoEliminado = await grupos.findByIdAndDelete(id).lean();


            //si no exites, responder un 404
            if (!grupoEliminado) {
                return res.status(404).json({
                    status: "error",
                    message: "grupo no encontrado"
                })
            }

            //4.- si si exite responder ok
            return res.status(200).json({
                status: "succes",
                message: "grupo eliminado correctamente",
                data: grupoEliminado
            })
        } catch (error) {
            console.log("Error al eliminar grupo", error);
            return res.status(500).json({
                status: "error",
                message: 
                "Error del servidor",
                error: error.message
            });
        }
    }
    //actualizar
    const actualizargrupo= async(req, res)=>{
        try {
            //1.-recoger el paramentro id de la URL
            const id = req.params.id;

            //2.- Recibir los datos a actualizar desde el body
            const {nombre_artistico, formacion, integrantes, estilo_musical, ventas_discos, discografia}= req.body;

            //3.- Validar que almenos un campo venga para actualizar
            if (!nombre_artistico && !formacion && !integrantes && !estilo_musical && !discografia && !ventas_discos) {
                return res.satus(400).json({
                    status: "error",
                    message: "Debe proporcionar almenos un campo para actualizar"
                })
            } 
            //4.- Crear un objeto con solo los campos que viene en la solicitud o en el body
            const datosActualizar= {};
            if (nombre_artistico) datosActualizar.nombre_conferencista = nombre_artistico;
            if (formacion) datosActualizar.fecha = formacion; 
            if (integrantes) datosActualizar.hora = integrantes; 
            if (estilo_musical) datosActualizar.lugar = estilo_musical;
            if (discografia) datosActualizar.evento_privado = discografia;
            
            //5.- Buscar y actualizar el resgistro en la BD
            const grupoActualizado = await grupos.findByIdAndUpdate(id, datosActualizar,{
                new: true, // Devolver el documento actualizado
                runValidators: true //Ejecuta las validadciones del Schema

            })
            //6.- Si no existe el proyecto responder un 404
            if (!grupoActualizado) {
                return res.satus(404).json({
                    satus: "error",
                    message: "grupo no encontrado"
                })
            }
            //7.- Si existe el proyecto y si lo actualizazo, responder con un 200 ok
            return res.status(200).json({
                status: "succes",
                message: "grupo actualizado correctamente",
                data: grupoActualizado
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
    grupoPorID,
    eliminargrupo,
    actualizargrupo
}
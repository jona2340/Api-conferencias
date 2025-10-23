//proyecto.controller.js

//1.- importar el modelo que vamos a ocupar en este controlador
const { json } = require('express');
const ponentes = require('../models/ponentes.model');

//2.- Crear metodos (acciones que hara el controlador)

    //guardarRegistro
    const guardar = async(req, res)=>{
       /** */ try {
            //1.- Recibir los datos
            const {nombre_ponente, calificacion,trayectoria_profesional,logros_relevantes,historia_potencial}= req.body;
            //2.-Validar datos obligatorios
            if (!nombre_ponente|| !calificacion) {
                res.status(400).json({
                    status: "Error",
                    message: "Los campos nombre, calificacion son obligatorios"
                })
            }
            //3.-Crear objeto usando el modelo
            const  nuevoPonente= new ponentes({
                nombre_ponente,
                trayectoria_profesional,
                logros_relevantes,
                historia_potencial,
                calificacion
            })
            //4.-Guardar ese objeto en la base de datos
            const ponenteGurdado= await nuevoPonente.save();
            //5.-Devolver una respueta
            return res.status(201).json({
                status: "success",
                message: "Ponente guardado correctamente",
                data: ponenteGurdado
            })
        } catch (error) {
            console.log("ERROR al guardar Ponente", error);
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
           const ponenteDB = await ponentes.find();
           //2.- Responder
           return res.status(200).json({
            status: "success",
            message: "Todos los ponentes almacenados en BD",
            data:ponenteDB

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
    const ponentePorId = async (req, res)=>{
        try {
          //1.- Recoger el parametro de la URL
          const id= req.params.id;
          
          //2.- Buscar ese id en la BD
          const ponentesBuscado= await ponentes.findById(id);

          //3.- si no existe, responder 404
          if (!ponentesBuscado) {
            return res.status(404).json({
                status: "error ",
                message: "Conferencia no encontrado en la BD"
            })
          }

          //4.- si si existe, responder ok 200
          return res.status(200).json({
            status: 'succes',
            message: "conferencia encontrado en la BD",
            data: ponentesBuscado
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
    const eliminarPonente= async(req, res)=>{
        try {
            //1- recoger parametro id de la URL
            const id= req.params.id;
            
            //2.-Busascar, eliminar y obtener el documento eliminado
            const conferenciaEliminado = await ponentes.findByIdAndDelete(id).lean();

            //si no exites, responder un 404
            if (!conferenciaEliminado) {
                return res.status(404).json({
                    status: "error",
                    message: "conferencia no encontrado"
                })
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
    const actualizarPonente= async(req, res)=>{
        try {
            //1.-recoger el paramentro id de la URL
            const id = req.params.id;

            //2.- Recibir los datos a actualizar desde el body
            const {nombre_conferencista, fecha, hora, historia_potencial, lugar, evento_privado}= req.body;

            //3.- Validar que almenos un campo venga para actualizar
            if (!nombre_conferencista && !fecha && !hora && !lugar && !evento_privado) {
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
            if (lugar) datosActualizar.lugar = lugar;
            if (evento_privado) datosActualizar.evento_privado = evento_privado;
            
            //5.- Buscar y actualizar el resgistro en la BD
            const conferenciaAcutualizado = await ponentes.findByIdAndUpdate(id, datosActualizar,{
                new: true, // Devolver el documento actualizado
                runValidators: true //Ejecuta las validadciones del Schema

            })
            //6.- Si no existe el proyecto responder un 404
            if (!conferenciaAcutualizado) {
                return res.satus(404).json({
                    satus: "error",
                    message: "conferencia no encontrado"
                })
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
    ponentePorId,
    eliminarPonente,
    actualizarPonente
}
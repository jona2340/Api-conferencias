//proyecto.controller.js

//1.- importar el modelo que vamos a ocupar en este controlador
const eventosD = require('../models/eventosD.models');

//2.- Crear metodos (acciones que hara el controlador)

    //guardarRegistro
    const guardar = async(req, res)=>{
       /** */ try {
            //1.- Recibir los datos
            const {nombre, deporte, fecha, horario,estado}= req.body;
            //2.-Validar datos obligatorios
            if (!nombre|| !deporte || !fecha) {
                res.status(400).json({
                    status: "Error",
                    message: "Los campos nombre, deporte, y fecha son obligatorios"
                })
            }
            //3.-Crear objeto usando el modelo
            const  nuevoeventoD= new eventosD({
                nombre,
                fecha,
                deporte,
                lugar: horario,
                categoria: estado
            })
            //4.-Guardar ese objeto en la base de datos
            const eventoDGuardado= await nuevoeventoD.save();
            //5.-Devolver una respueta
            return res.status(201).json({
                status: "success",
                message: "evento deportivo guardado correctamente",
                data: eventoDGuardado
            })
        } catch (error) {
            console.log("ERROR al guardar evento deportivo", error);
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
           const eventoDBD = await eventosD.find();
           //2.- Responder
           return res.status(200).json({
            status: "success",
            message: "Todos los eventos deportivos almacenados en BD",
            data:eventoDBD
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
    const eventosDPorId = async (req, res)=>{
        try {
          //1.- Recoger el parametro de la URL
          const id= req.params.id;
          
          //2.- Buscar ese id en la BD
          const eventoDBuscado= await eventosD.findById(id);

          //3.- si no existe, responder 404
          if (!eventoDBuscado) {
            return res.status(404).json({
                status: "error ",
                message: " evento deportivo no encontrado en la BD"
            })
          }

          //4.- si si existe, responder ok 200
          return res.status(200).json({
            status: 'succes',
            message: "evento deportivo encontrado en la BD",
            data: eventoDBuscado
          })

        } catch (error) {
            console.log("Error al encontrar el concierto", error);
            return res.status(500).json({
                status: "error",
                message: "Error del servidor",
                error: error.message
            });
        }
    }

    //eliminar
    const eliminarEventosD= async(req, res)=>{
        try {
            //1- recoger parametro id de la URL
            const id= req.params.id;
            
            //2.-Busascar, eliminar y obtener el documento eliminado
            const eventoDEliminado = await eventosD.findByIdAndDelete(id).lean();

            //si no exites, responder un 404
            if (!eventoDEliminado) {
                return res.status(404).json({
                    status: "error",
                    message: "evento deportivo no encontrado"
                })
            }

            //4.- si si exite responder ok
            return res.status(200).json({
                status: "succes",
                message: "evento deportivo eliminado correctamente",
                data: eventoDEliminado
            })
        } catch (error) {
            console.log("Error al eliminar el evento deportivo", error);
            return res.status(500).json({
                status: "error",
                message: 
                "Error del servidor",
                error: error.message
            });
        }
    }
    
    //actualizar
    const actualizarEventosD= async(req, res)=>{
        try {
            //1.-recoger el paramentro id de la URL
            const id = req.params.id;

            //2.- Recibir los datos a actualizar desde el body
            const {nombre, deporte, fecha, horario,estado}= req.body;

            //3.- Validar que almenos un campo venga para actualizar
            if (!nombre && !deporte && !fecha && !horario &&!estado) {
                return res.satus(400).json({
                    status: "error",
                    message: "Debe proporcionar almenos un campo para actualizar"
                })
            } 
            //4.- Crear un objeto con solo los campos que viene en la solicitud o en el body
            const datosActualizar= {};
            if (nombre) datosActualizar.nombre = nombre;
            if (deporte) datosActualizar.deporte = deporte; 
            if (fecha) datosActualizar.fecha = fecha; 
            if (horario) datosActualizar.horario = horario;
            if (estado) datosActualizar.estado = estado;

            //5.- Buscar y actualizar el resgistro en la BD
            const eventoDAcutualizado = await eventosD.findByIdAndUpdate(id, datosActualizar,{
                new: true, // Devolver el documento actualizado
                runValidators: true //Ejecuta las validadciones del Schema

            })
            //6.- Si no existe el proyecto responder un 404
            if (!eventoDAcutualizado) {
                return res.satus(404).json({
                    satus: "error",
                    message: "eventos deportivo no encontrado"
                })
            }
            //7.- Si existe el proyecto y si lo actualizazo, responder con un 200 ok
            return res.status(200).json({
                status: "succes",
                message: "evento deportivos actualizado correctamente",
                data: eventoDAcutualizado
            })
        } catch (error) {
            console.log("Error al actualizar evento cultural", error);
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
    eventosDPorId,
    eliminarEventosD,
    actualizarEventosD
}
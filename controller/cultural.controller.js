//proyecto.controller.js

//1.- importar el modelo que vamos a ocupar en este controlador
const Cultural = require('../models/cultural.models');

//2.- Crear metodos (acciones que hara el controlador)

    //guardarRegistro
    const guardar = async(req, res)=>{
       /** */ try {
            //1.- Recibir los datos
            const {nombre, fecha, lugar, categoria,precio}= req.body;
            //2.-Validar datos obligatorios
            if (!nombre|| !fecha || !categoria) {
                res.status(400).json({
                    status: "Error",
                    message: "Los campos nombre, fecha, y categoria son obligatorios"
                })
            }
            //3.-Crear objeto usando el modelo
            const  nuevoCultura= new Cultural({
                nombre,
                fecha,
                precio,
                lugar: lugar,
                categoria: categoria
            })
            //4.-Guardar ese objeto en la base de datos
            const CulturaGuardado= await nuevoCultura.save();
            //5.-Devolver una respueta
            return res.status(201).json({
                status: "success",
                message: "evento cultural guardado correctamente",
                data: CulturaGuardado
            })
        } catch (error) {
            console.log("ERROR al guardar Ropa", error);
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
        const culturaBD = await Cultural.find();
           //2.- Responder
        return res.status(200).json({
            status: "success",
            message: "Todos los eventos culturales almacenados en BD",
            data:culturaBD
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
    const culturalPorId = async (req, res)=>{
        try {
          //1.- Recoger el parametro de la URL
        const id= req.params.id;
        
          //2.- Buscar ese id en la BD
        const CulturaBuscado= await Cultural.findById(id);

          //3.- si no existe, responder 404
        if (!CulturaBuscado) {
            return res.status(404).json({
                status: "error ",
                message: " evento cultural no encontrado en la BD"
            })
        }

          //4.- si si existe, responder ok 200
        return res.status(200).json({
            status: 'succes',
            message: "evento cultural encontrado en la BD",
            data: CulturaBuscado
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
    const eliminarCultural= async(req, res)=>{
        try {
            //1- recoger parametro id de la URL
            const id= req.params.id;
            
            //2.-Busascar, eliminar y obtener el documento eliminado
            const CulturalEliminado = await Cultural.findByIdAndDelete(id).lean();

            //si no exites, responder un 404
            if (!CulturalEliminado) {
                return res.status(404).json({
                    status: "error",
                    message: "evento cultural no encontrado"
                })
            }

            //4.- si si exite responder ok
            return res.status(200).json({
                status: "succes",
                message: "evento cultural eliminado correctamente",
                data: CulturalEliminado
            })
        } catch (error) {
            console.log("Error al eliminar el evento cultural", error);
            return res.status(500).json({
                status: "error",
                message: 
                "Error del servidor",
                error: error.message
            });
        }
    }
    
    //actualizar
    const actualizarCultural= async(req, res)=>{
        try {
            //1.-recoger el paramentro id de la URL
            const id = req.params.id;

            //2.- Recibir los datos a actualizar desde el body
            const {nombre, fecha, lugar, categoria,precio}= req.body;

            //3.- Validar que almenos un campo venga para actualizar
            if (!nombre && !lugar && !fecha && !precio &&!categoria) {
                return res.satus(400).json({
                    status: "error",
                    message: "Debe proporcionar almenos un campo para actualizar"
                })
            } 
            //4.- Crear un objeto con solo los campos que viene en la solicitud o en el body
            const datosActualizar= {};
            if (nombre) datosActualizar.nombre = nombre;
            if (lugar) datosActualizar.lugar = lugar; 
            if (fecha) datosActualizar.fecha = fecha; 
            if (precio) datosActualizar.precio = precio;
            if (categoria) datosActualizar.categoria = categoria;

            //5.- Buscar y actualizar el resgistro en la BD
            const CulturalAcutualizado = await Cultural.findByIdAndUpdate(id, datosActualizar,{
                new: true, // Devolver el documento actualizado
                runValidators: true //Ejecuta las validadciones del Schema

            })
            //6.- Si no existe el proyecto responder un 404
            if (!CulturalAcutualizado) {
                return res.satus(404).json({
                    satus: "error",
                    message: "evento cultural no encontrado"
                })
            }
            //7.- Si existe el proyecto y si lo actualizazo, responder con un 200 ok
            return res.status(200).json({
                status: "succes",
                message: "evento cultural actualizado correctamente",
                data: CulturalAcutualizado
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
    culturalPorId,
    eliminarCultural,
    actualizarCultural
}
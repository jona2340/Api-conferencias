//proyecto.controller.js

//1.- importar el modelo que vamos a ocupar en este controlador
const concierto = require('../models/concierto.model');
const Grupos = require('../models/grupos.musicales.models');
//2.- Crear metodos (acciones que hara el controlador)

    //guardarRegistro
    const guardar = async(req, res)=>{
       /** */ try {
            //1.- Recibir los datos
            const {nombre, artista, fecha, ubicacion, horario, categoria,grupo}= req.body;
            //2.-Validar datos obligatorios
            if (!nombre|| !artista || !fecha, !ubicacion) {
                res.status(400).json({
                    status: "Error",
                    message: "Los campos nombre, artista, fecha y ubicacion son obligatorios"
                })
            }

            if (grupo) { // Solo si se proporciona un ID de grupo
            const grupoEncontrado = await Grupos.findById(grupo);
            if (!grupoEncontrado) {
                return res.status(404).json({
                    status: "Error",
                    message: "No se encontró el grupo musical con el ID proporcionado"
                });
            }
        }

            //3.-Crear objeto usando el modelo
            const  nuevoConcierto= new concierto({
                nombre,
                artista,
                fecha,
                ubicacion,
                horario: horario,
                categoria: categoria,
                grupo: grupo
            })
            //4.-Guardar ese objeto en la base de datos
            const ConciertoGuardado= await nuevoConcierto.save();
            //5.-Devolver una respueta
            return res.status(201).json({
                status: "success",
                message: "evento concierto guardado correctamente",
                data: ConciertoGuardado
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
        const ConciertoBD = await concierto.find({}).populate("grupo");
           //2.- Responder
        return res.status(200).json({
            status: "success",
            message: "Todos los conciertos almacenados en BD",
            data:ConciertoBD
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
    const conciertoPorId = async (req, res)=>{
        try {
          //1.- Recoger el parametro de la URL
        const id= req.params.id;
        
          //2.- Buscar ese id en la BD
        const ConciertoBuscado= await concierto.findById(id).populate("grupo");

          //3.- si no existe, responder 404
            if (!ConciertoBuscado) {
            return res.status(404).json({
                status: "error ",
                message: " concierto no encontrado en la BD"
            })
            }
          //4.- si si existe, responder ok 200
        return res.status(200).json({
            status: 'succes',
            message: "concierto encontrado en la BD",
            data: ConciertoBuscado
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
    const eliminarConcierto= async(req, res)=>{
        try {
            //1- recoger parametro id de la URL
            const id= req.params.id;
            
            //2.-Busascar, eliminar y obtener el documento eliminado
            const ConicertoEliminado = await concierto.findByIdAndDelete(id);

            //si no exites, responder un 404
            if (!ConicertoEliminado) {
                return res.status(404).json({
                    status: "error",
                    message: "Concierto no encontrado"
                })
            }

            if (ConicertoEliminado.grupo) {
            await Grupos.findByIdAndDelete(ConicertoEliminado.grupo, {
            $pull: { conciertos: ConicertoEliminado._id }
            });
                }

            //4.- si si exite responder ok
            return res.status(200).json({
                status: "succes",
                message: "Concierto eliminado correctamente",
                data: ConicertoEliminado
            })
        } catch (error) {
            console.log("Error al eliminar la concierto", error);
            return res.status(500).json({
                status: "error",
                message: 
                "Error del servidor",
                error: error.message
            });
        }
    }
    //actualizar
    const actualizarConcierto= async(req, res)=>{
        try {
            //1.-recoger el paramentro id de la URL
            const id = req.params.id;

            //2.- Recibir los datos a actualizar desde el body
            const {nombre, artista, fecha, ubicacion, horario, categoria, grupo}= req.body;

            //3.- Validar que almenos un campo venga para actualizar
            if (!nombre && !artista && !fecha && !ubicacion && !horario && !categoria && !grupo) {
                return res.status(400).json({
                    status: "error",
                    message: "Debe proporcionar almenos un campo para actualizar"
                })
            } 
            //4.- Crear un objeto con solo los campos que viene en la solicitud o en el body
            const datosActualizar= {};
            if (nombre) datosActualizar.nombre = nombre;
            if (artista) datosActualizar.artista = artista; 
            if (fecha) datosActualizar.fecha = fecha; 
            if (ubicacion) datosActualizar.ubicacion = ubicacion;
            if (horario) datosActualizar.horario = horario;
            if (categoria) datosActualizar.categoria = categoria;
            if (grupo) datosActualizar.grupo = grupo;

            //5.- Buscar y actualizar el resgistro en la BD
            const ConciertoAcutualizado = await concierto.findByIdAndUpdate(id, datosActualizar,{
                new: true, // Devolver el documento actualizado
                runValidators: true //Ejecuta las validadciones del Schema

            })
            //6.- Si no existe el proyecto responder un 404
            if (!ConciertoAcutualizado) {
                return res.satus(404).json({
                    satus: "error",
                    message: "concierto no encontrado"
                })
            }

                if (ConciertoAcutualizado.grupo) {
                await Grupos.findByIdAndUpdate(ConciertoAcutualizado.grupo, {
                    $pull: { grupo: ConciertoAcutualizado.grupo }
                });
            }
            
            //7.- Si existe el proyecto y si lo actualizazo, responder con un 200 ok
            return res.status(200).json({
                status: "succes",
                message: "concierto actualizado correctamente",
                data: ConciertoAcutualizado
            })
        } catch (error) {
            console.log("Error al actualizar Concierto", error);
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
    conciertoPorId,
    eliminarConcierto,
    actualizarConcierto
}
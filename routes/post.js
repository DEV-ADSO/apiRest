// ==========================================
// RUTAS DE POSTS - CRUD API
// ==========================================
// Este archivo define todas las rutas (endpoints) para manejar Posts
// CRUD: Create, Read, Update, Delete

const express = require('express');
const router = express.Router(); // Crear un router de Express
const Post = require("../models/Post"); // Importar el modelo de Post

// ==========================================
// CREATE - POST /api/posts
// ==========================================
// Crear un nuevo post
router.post('/', async (req, res) => {
    // Crear una nueva instancia de Post con los datos del cuerpo de la petición
    const post = new Post({
        title: req.body.title,           // Título del post
        description: req.body.description // Descripción del post
    });

    try {
        // Guardar el post en la base de datos
        const savePost = await post.save();
        // Devolver el post guardado (con su ID generado por MongoDB)
        res.json(savePost);
    } catch (error) {
        // En caso de error, devolver un estado 500 y el mensaje de error
        res.status(500).json({ mensaje: error.message });
    }
});

// ==========================================
// READ - GET /api/posts
// ==========================================
// Obtener todos los posts
router.get('/', async (req, res) => {
    try {
        // Buscar todos los posts en la base de datos
        const posts = await Post.find();
        // Devolver los posts en formato JSON
        res.json(posts);
    } catch (error) {
        // En caso de error, devolver un estado 500 y el mensaje de error
        res.status(500).json({ mensaje: error.message });
    }
});

// ==========================================
// READ - GET /api/posts/:id
// ==========================================
// Obtener un post específico por su ID
router.get('/:id', async (req, res) => {
    try {
        // Buscar el post por su ID
        const post = await Post.findById(req.params.id);
        
        // Si el post no existe, devolver error 404
        if (!post) {
            return res.status(404).json({ mensaje: 'Post no encontrado' });
        }
        
        // Devolver el post encontrado
        res.json(post);
    } catch (error) {
        // En caso de error, devolver un estado 500 y el mensaje de error
        res.status(500).json({ mensaje: error.message });
    }
});

// ==========================================
// UPDATE - PUT /api/posts/:id
// ==========================================
// Actualizar un post existente
router.put('/:id', async (req, res) => {
    try {
        // Buscar el post por ID y actualizarlo con los nuevos datos
        // { new: true } devuelve el documento actualizado
        const updatedPost = await Post.findByIdAndUpdate(
            req.params.id,              // ID del post a actualizar
            {
                title: req.body.title,                    // Nuevo título
                description: req.body.description,         // Nueva descripción
            },
            { new: true }               // Opción para devolver el documento actualizado
        );

        // Si el post no existe, devolver error 404
        if (!updatedPost) {
            return res.status(404).json({ mensaje: 'Post no encontrado' });
        }

        // Devolver el post actualizado
        res.json(updatedPost);
    } catch (error) {
        // En caso de error, devolver un estado 500 y el mensaje de error
        res.status(500).json({ mensaje: error.message });
    }
});

// ==========================================
// DELETE - DELETE /api/posts/:id
// ==========================================
// Eliminar un post
router.delete('/:id', async (req, res) => {
    try {
        // Buscar el post por ID y eliminarlo
        const deletedPost = await Post.findByIdAndDelete(req.params.id);
        
        // Si el post no existe, devolver error 404
        if (!deletedPost) {
            return res.status(404).json({ mensaje: 'Post no encontrado' });
        }
        
        // Devolver mensaje de éxito
        res.json({ mensaje: 'Post eliminado correctamente' });
    } catch (error) {
        // En caso de error, devolver un estado 500 y el mensaje de error
        res.status(500).json({ mensaje: error.message });
    }
});

// Exportar el router para usarlo en app.js
module.exports = router;

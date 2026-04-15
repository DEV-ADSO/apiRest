// ==========================================
// MODELO DE POST - Esquema MongoDB
// ==========================================

const mongoose = require('mongoose');

// Definir el esquema (estructura) de un Post
const PostSchema = mongoose.Schema(
    {
        // Título del post - requerido
        title: {
            type: String,
            required: true, // Este campo es obligatorio
            // trim: true,   // Opcional: elimina espacios en blanco al inicio/final
            // minlength: 5  // Opcional: mínimo 5 caracteres
        },
        
        // Descripción/contenido del post - requerido
        description: {
            type: String,
            required: true, // Este campo es obligatorio
            // minlength: 10 // Opcional: mínimo 10 caracteres
        },
        
        // Fecha de creación del post - se establece automáticamente
        date: {
            type: Date,
            default: Date.now // Asigna la fecha actual automáticamente si no se proporciona
        }
    }
);

// Exportar el modelo de Post
// El primer parámetro ('Post') es el nombre del modelo
// El segundo parámetro (PostSchema) es el esquema definido arriba
module.exports = mongoose.model('Post', PostSchema);
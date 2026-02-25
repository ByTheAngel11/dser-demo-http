const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

/**
 * Definición de las opciones de Cors
 * permite conexiones desde cualquier origen
 * métodos de HTTP 
 * Expone el encabezado Etag para ser leido desde el cliente
 */
const corsOptions = {
    origin: '*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    exposedHeaders: ['Etag']
  };

// Middleware para servir archivos estáticos
app.use(express.static('public'));

/**
 * Cros-origin Reference Sharing 
 * Mecanismo que permite o restringe las solicitudes HTTP 
 * a recursos de diferentes orígenes (dominios, protocolos o puertos) 
 * distintos al origen desde el cual se carga la página web.
 * 
 * Política de seguridad que ayuda a evitar ataques como el 
 * Cross-Site Request Forgery
 */
app.use(cors(corsOptions));

/**
 * Definición de un endpoint de nuestra API
 */
app.get('/data', (req, res) => {
    const producto = {
        id: 2,
        nombre: "Smartphone",
        precio: 599.99
    };

    // Fecha de última modificación del producto
    const lastModified = new Date('2026-02-22T10:00:00Z');
    res.setHeader('Last-Modified', lastModified.toUTCString());

    // Verificar si el cliente envió el encabezado If-Modified-Since
    const ifModifiedSince = req.headers['if-modified-since'];
    if (ifModifiedSince && new Date(ifModifiedSince) >= lastModified) {
        // El producto no ha cambiado, responde con 304 Not Modified
        return res.status(304).end();
    }

    // El producto ha cambiado o no se envió If-Modified-Since
    res.json(producto);
});

app.get('/pokemon', (req, res) => {
    const pokemon = {
        nombre: "pikachu",
        tipo: "electrico",
        poder: "rayos"
    };

    res.json(pokemon);
});

    app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});

let producto = {
    id: 1,
    nombre: "Laptop Fer Nueva Neta nueva",
    precio: 999.99,
    updatedAt: new Date('2026-02-20T12:00:00Z') // Fecha inicial
};

app.get('/producto', (req, res) => {
    // Fecha de última modificación del producto
    const lastModified = producto.updatedAt;
    res.setHeader('Last-Modified', lastModified.toUTCString());

    // Verificar si el cliente envió el encabezado If-Modified-Since
    const ifModifiedSince = req.headers['if-modified-since'];
    if (ifModifiedSince && new Date(ifModifiedSince) >= lastModified) {
        // El producto no ha cambiado, responde con 304 Not Modified
        return res.status(304).end();
    }

    // El producto ha cambiado o no se envió If-Modified-Since
    res.json({
        id: producto.id,
        nombre: producto.nombre,
        precio: producto.precio
    });
});

// Endpoint para modificar el producto manualmente
app.post('/producto', (req, res) => {
    // Simular una actualización del producto
    producto.nombre = "Laptop Fer Actualizada";
    producto.precio = 1099.99;
    producto.updatedAt = new Date(); // Actualizar la fecha de última modificación

    res.json({ message: "Producto actualizado correctamente." });
});

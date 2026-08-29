const http = require("http");

const PORT = 3000;

const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "text/html; charset=utf-8");

    if (req.url === "/") {
        res.statusCode = 200;
        res.end("<h1>Bienvenido al servidor Node.js </h1>");
    } else if (req.url === "/about") {
        res.statusCode = 200;
        res.end("<h1>Acerca de nosotros</h1><p>Este es un servidor básico.</p>");
    } else if (req.url === "/contact") {
        res.statusCode = 200;
        res.end("<h1>Contacto</h1><p>Escríbenos a contacto@ejemplo.com</p>");
    } else if (req.url === "/services") {
        res.statusCode = 200;
        res.end(`
            <h1>Nuestros Servicios</h1>
            <ul>
                <li><strong>Desarrollo Web:</strong> Creación de sitios web y aplicaciones</li>
                <li><strong>APIs RESTful:</strong> Diseño e implementación de APIs</li>
                <li><strong>Bases de Datos:</strong> Administración y optimización de bases de datos</li>
                <li><strong>Consultoría:</strong> Asesoría en arquitectura de software</li>
            </ul>
            <a href="/">Volver al inicio</a>
            `)
    } else if (req.url === "/error") {
        res.statusCode = 500;
        res.end(`
            <h1>Error 500 - Internal Server Error</h1>
            <p>Ha ocurrido un error interno en el servidor.</p>
            <p><strong>Código de estado:</strong> 500</p>
            <p>Por favor, intenta más tarde.</p>
            <a href="/">Volver al inicio</a>
        `);
    } else {
        res.statusCode = 404;
        res.end("<h1>404 - Página no encontrada</h1>");
    }
});

server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
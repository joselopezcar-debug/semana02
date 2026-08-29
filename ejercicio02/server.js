const http = require("http");
const fs = require("fs");
const path = require("path");
const handlebars = require("handlebars");

const PORT = 3000;

const studentsData = [
    { name: "Ana Martínez", grade: 18, status: "Aprobado" },
    { name: "Luis García", grade: 16, status: "Aprobado" },
    { name: "Pedro Sánchez", grade: 14, status: "Aprobado" },
    { name: "María Torres", grade: 12, status: "Aprobado" },
    { name: "Carlos Pérez", grade: 10, status: "Desaprobado" },
    { name: "Laura Flores", grade: 19, status: "Aprobado" },
    { name: "Diego Ramírez", grade: 8, status: "Desaprobado" },
    { name: "Sofía Castro", grade: 15, status: "Aprobado" },
];

handlebars.registerHelper('gt', function(a, b) {
    return a > b;
});

handlebars.registerHelper('gte', function(a, b) {
    return a >= b;
});

handlebars.registerHelper('eq', function(a, b) {
    return a === b;
});

const server = http.createServer((req, res) => {
    if (req.url === "/" || req.url === "/home") {
        const filePath = path.join(__dirname, "views", "home.hbs");

        fs.readFile(filePath, "utf8", (err, templateData) => { 
            if (err) {
                res.statusCode = 500;
                res.end("Error interno del servidor");
                return;
            }

            const template = handlebars.compile(templateData);

            const data = {
                title: "Servidor con Handlebars",
                welcomeMessage: "Bienvenido al laboratorio de Node.js",
                day: new Date().toLocaleDateString("es-PE"),
                students: ["Ana", "Luis", "Pedro", "María"],
            };

            const html = template(data);
            res.setHeader("Content-Type", "text/html; charset=utf-8");
            res.end(html);
        });
    } else if (req.url === "/about") {
         const filePath = path.join(__dirname, "views", "about.hbs");

        fs.readFile(filePath, "utf8", (err, templateData) => {
            if (err) {
                console.error("Error al leer about.hbs:", err);
                res.statusCode = 500;
                res.end("Error interno del servidor");
                return;
            }

            try {
                const template = handlebars.compile(templateData);
                const data = {
                    courseName: "Desarrollo de Aplicaciones Web Avanzado",
                    professor: "Edwin William Arévalo Sermeño",
                    section: "5 - C24 - A-B",
                    semester: "2026-1",
                    date: new Date().toLocaleDateString("es-PE", {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                    }),
                    university: "Tecsup",
                };
                const html = template(data);
                res.statusCode = 200;
                res.end(html);
            } catch (error) {
                console.error("Error al compilar about.hbs:", error);
                res.statusCode = 500;
                res.end("Error al procesar la plantilla");
            }
        });
    } else if (req.url === "/students") {
         const filePath = path.join(__dirname, "views", "students.hbs");

        fs.readFile(filePath, "utf8", (err, templateData) => {
            if (err) {
                console.error("Error al leer students.hbs:", err);
                res.statusCode = 500;
                res.end("Error interno del servidor");
                return;
            }

            try {
                const template = handlebars.compile(templateData);
                const data = {
                    title: "Lista de Estudiantes",
                    students: studentsData,
                };
                const html = template(data);
                res.statusCode = 200;
                res.end(html);
            } catch (error) {
                console.error("Error al compilar students.hbs:", error);
                res.statusCode = 500;
                res.end("Error al procesar la plantilla");
            }
        });
    } else {
        res.statusCode = 404;
        res.end("<h1>404 - Pagina no encontrada</h1>");
    }
});
server.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
    console.log(`📋 Rutas disponibles:`);
    console.log(`   - GET /        → home.hbs`);
    console.log(`   - GET /about   → about.hbs (NUEVO)`);
    console.log(`   - GET /students → students.hbs (NUEVO)`);
    console.log(`\n📊 Datos de estudiantes cargados: ${studentsData.length}`);
});
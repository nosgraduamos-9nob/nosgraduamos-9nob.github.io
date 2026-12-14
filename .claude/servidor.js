// Servidor local SÓLO para probar la invitación en esta PC: node .claude/servidor.js [puerto]
// GitHub Pages no lo usa.
const http = require('http');
const fs = require('fs');
const path = require('path');

const raiz = path.resolve(__dirname, '..');
const puerto = Number(process.argv[2]) || 8790;
const tipos = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.ics': 'text/calendar; charset=utf-8',
};

http.createServer((pedido, respuesta) => {
  let archivo = path.join(raiz, decodeURIComponent(new URL(pedido.url, 'http://local').pathname));
  if (archivo.endsWith(path.sep)) archivo = path.join(archivo, 'index.html');
  if (!archivo.startsWith(raiz + path.sep)) { respuesta.writeHead(403).end(); return; } // nada fuera de la carpeta
  fs.readFile(archivo, (error, datos) => {
    if (error) { respuesta.writeHead(404).end('No encontrado'); return; }
    respuesta.writeHead(200, {
      'Content-Type': tipos[path.extname(archivo)] || 'application/octet-stream',
      'Cache-Control': 'no-store',
    });
    respuesta.end(datos);
  });
}).listen(puerto, '127.0.0.1', () => console.log(`Invitación en http://localhost:${puerto}/`));

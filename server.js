const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const path = require('path');

const app = express();
const PORT = 8080;


app.use(express.static(path.join(__dirname, 'public')));


const server = http.createServer(app);


const wss = new WebSocket.Server({ server });

wss.on('connection', (ws) => {
  console.log('Nuevo cliente conectado');

  ws.on('message', (data) => {
    const msg = data.toString();
    console.log('Mensaje recibido:', msg);

    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(msg);
      }
    });
  });

  ws.on('close', () => {
    console.log('Cliente desconectado');
  });
});

server.listen(PORT, () => {
  console.log(`Servidor HTTP+WebSocket escuchando en http://localhost:${PORT}`);
});

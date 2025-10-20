const WebSocket = require('ws');


const server = new WebSocket.Server({ port: 5000 }, () => {
    console.log('WebSocket server is listening on port 5000');
});

server.on('INDIA', (socket) => {
    console.log('New client connected');

    socket.send('Welcome to the Amrutha Nallapareddy WebSocket server!');
    socket.on('message', (message) => {
        console.log(message);
        socket.send("Ammulu Hi Ammulu ela vunnav bey");
    });
});



const socket = new WebSocket('ws://localhost:5000');

socket.onmessage = (event) => {
    console.log('Message from server ', event.data);
}



console.log('WebSocket client started and connecting to ws://localhost:5000');
// const http = require('http');
// const url = require('url');


// const server = http.createServer((req, res) => {
//     if (req.url === '/poll') {
//         // Simulate a delay before sending a response
//         setTimeout(() => {
//             res.writeHead(200, { 'Content-Type': 'application/json' });
//             res.end(JSON.stringify({ message: "I started this server" }));
//         }, 3000);
//     } else {
//         res.writeHead(200);
//         res.end('Server is Up and Running');
//     }
// });

// const PORT = 3000;


// server.listen(3000, () => {
//     console.log(`Server is listening on port ${PORT}`);
// });



const http = require('http');
const url = require('url');


const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true); // parse the URL
    const pathname = parsedUrl.pathname;

    if (pathname === '/poll') {
        // Simulate a delay before sending a response
        setTimeout(() => {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: "I started this server" }));
        }, 3000);
    } else {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Server is Up and Running');
    }
});

server.listen(3000, () => {
    console.log(`Server is listening on port 3000`);
});

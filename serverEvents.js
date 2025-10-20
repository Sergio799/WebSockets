// const http = require('http');
// const url = require('url');


// const server = http.createServer((req, res) => {
//     if (req.url === '/events') {
//         res.writeHead(200, {
//             'Content-Type': 'text/event-stream',
//             'Cache-Control': 'no-cache',
//             'Connection': 'keep-alive'
//         });
//         const interval = setInterval(() => {
//             res.write(`data: ${new Date().toISOString()}\n\n`);
//         }, 2000);
//         req.on('close', () => {
//             clearInterval(interval);
//             res.end();
//         });
//     }
//     else {
//         res.writeHead(200, { 'Content-Type': 'text/plain' });
//         res.end('Server is Up and Running');
//     }
// });

// server.listen(4000, () => {
//     console.log('server listening and running and walking at 4000');
// })




const http = require('http');
const url = require('url');

const PORT = 4000;

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;

    if (pathname === '/events') {
        // Set headers for Server-Sent Events (SSE)
        res.writeHead(200, {
            'Content-Type': 'text/event-stream',
            'Cache-Control': 'no-cache',
            'Connection': 'keep-alive'
        });

        // Send a comment to keep the connection alive in some proxies
        res.write(': connected\n\n');

        const interval = setInterval(() => {
            res.write(`data: ${new Date().toISOString()}\n\n`);
        }, 2000);

        // Cleanup on client disconnect
        req.on('close', () => {
            clearInterval(interval);
            res.end();
            console.log('Client disconnected, interval cleared');
        });
    } else {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Server is Up and Running\n');
    }
});

server.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});

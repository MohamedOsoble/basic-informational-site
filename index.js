import http from 'node:http';
import fs from 'fs';

const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'})
    if(req.url === '/' || req.url === '/index') {
        fs.createReadStream('index.html').pipe(res);
    } else if (req.url == '/about') {
        fs.createReadStream('about.html').pipe(res)
    } else if (req.url == '/contact-me') {
        fs.createReadStream('contact-me.html').pipe(res)
    } else {
        fs.createReadStream('404.html').pipe(res)
    };
});

server.listen('8080');
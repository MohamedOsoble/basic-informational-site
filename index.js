const fs = require("fs");
const express = require("express")

const app = express();
const PORT = 8080
const errorPage = fs.createReadStream('404.html');

app.get('/', (req, res) => {
    fs.createReadStream('index.html').pipe(res);
});

app.get('/about', (req, res) => {
    fs.createReadStream('about.html').pipe(res);
});

app.get('/contact-me', (req, res) => {
    fs.createReadStream('contact-me.html').pipe(res);
});

app.use((req, res, next) => {
    res.status(404);
    fs.createReadStream('404.html').pipe(res);
});

app.listen(PORT, console.log(`Server is listening on port: ${PORT}`))
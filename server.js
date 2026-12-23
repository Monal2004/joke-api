
const dotenv = require('dotenv');
const http = require('http');
const colors = require('colors');
const fs = require('fs');
const path = require('path');

dotenv.config();

const port = process.env.PORT || 3000;

const jokes = JSON.parse(fs.readFileSync(path.join(__dirname, 'joke.json'), 'utf8'));

const server = http.createServer((req,res)=>{
    const pathname = new URL(req.url, `http://${req.headers.host || 'localhost'}`).pathname;

    if (req.method !== 'GET') {
        res.writeHead(405, { 'Content-Type': 'text/plain', 'Allow': 'GET' });
        res.end('Method not allowed');
    } else if(pathname === '/'){
        res.writeHead(200, {'Content-Type': 'text/plain'});
        res.write(' Welcome to the Joke API');
        res.end();

    }else if(pathname === '/joke'){
        const randomIndex = Math.floor(Math.random() * jokes.length);
        res.writeHead(200, {'Content-Type': 'text/plain'});
        res.write(jokes[randomIndex].joke);
        res.end();

    }else if(pathname === '/health'){
        res.writeHead(200, {'Content-Type': 'application/json'});
        res.end(JSON.stringify({
            status: 'OK',
            uptime: process.uptime().toFixed(2) + ' seconds'
        }));

    }else{
        res.writeHead(404, {'Content-Type': 'text/plain'});
        res.write('404 page not found'.red);
        res.end();
    }
});

server.listen(port,()=>{
    console.log(`Server is running on port ${port}`.bgCyan.green);
    console.log(`http://localhost:${port}`.underline.green);
});

import http from "node:http";

const port = 4000;

const server = http.createServer((req, res) => {
    const response = {
        message: "API Restaurante",
        version: "1.0.0",
        outros: "XPTO"
    };

    res.writeHead(200, {
        "content-type": "application/json"
    });

    res.end(JSON.stringify(response));
})

server.listen(port, () => {
    console.log(`Servidor executado em http://localhost:${port}`)
})
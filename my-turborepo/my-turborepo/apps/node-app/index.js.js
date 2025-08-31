const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello from Node! " + new Date().toISOString() + "\n");
});

const port = 3001;
server.listen(port, () => {
  console.log("Node app running at http://localhost:" + port);
  console.log("Node version:", process.versions.node);
});

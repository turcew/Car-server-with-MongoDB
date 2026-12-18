const http = require("http");

require("dotenv").config();

require("./src/models");
const app = require("./src/app");

const HOST_NAME = process.env.HOST || "127.0.0.1";
const PORT = process.env.PORT || 5000;

const server = http.createServer(app);

server.listen(PORT, HOST_NAME, () => {
  console.log(`Server running at http://${HOST_NAME}:${PORT}`);
});

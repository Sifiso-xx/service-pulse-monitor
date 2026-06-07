const http = require("http");

const PORT = process.env.PORT || 3004;

function json(response, statusCode, payload) {
  response.writeHead(statusCode, { "Content-Type": "application/json" });
  response.end(JSON.stringify(payload, null, 2));
}

function handler(request, response) {
  const url = new URL(request.url, `http://localhost:${PORT}`);

  if (request.method === "GET" && url.pathname === "/health") {
    json(response, 200, {
      status: "ok",
      service: "service-pulse-monitor",
      timestamp: new Date().toISOString()
    });
    return;
  }

  if (request.method === "GET" && url.pathname === "/version") {
    json(response, 200, {
      service: "Service Pulse Monitor",
      version: process.env.APP_VERSION || "0.1.0"
    });
    return;
  }

  json(response, 200, {
    name: "Service Pulse Monitor",
    problem: "Small teams need a simple way to know whether important APIs are up, slow, or failing before users complain.",
    docs: "See README.md and docs/ for the build roadmap."
  });
}

if (require.main === module) {
  http.createServer(handler).listen(PORT, () => {
    console.log(`Service Pulse Monitor running on http://localhost:${PORT}`);
  });
}

module.exports = { handler };

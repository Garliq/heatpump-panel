// SPDX-License-Identifier: GPL-3.0-only
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { parseArgs } = require("node:util");
const { values } = parseArgs({options:{port:{type:"string",default:"4173"}}});
const port = Number(values.port);
if(!Number.isInteger(port)||port<0||port>65535) throw Error("Invalid preview port");
const routes = {
  "/":["demo/index.html","text/html; charset=utf-8"],
  "/demo.js":["demo/demo.js","text/javascript; charset=utf-8"],
  "/heatpump-panel.js":["heatpump-panel.js","text/javascript; charset=utf-8"],
};
const server = http.createServer((req,res)=>{
  const route=routes[new URL(req.url,"http://localhost").pathname];
  if(!route) {res.writeHead(404);res.end("Not found");return;}
  fs.readFile(path.join(__dirname,route[0]),(error,data)=>{
    if(error){res.writeHead(500);res.end("Preview file unavailable");return;}
    res.writeHead(200,{"Content-Type":route[1],"Cache-Control":"no-store","X-Content-Type-Options":"nosniff"});
    res.end(data);
  });
});
server.on("error",error=>{
  console.error(error.code==="EADDRINUSE"?"Port zajęty. Uruchom node preview.cjs --port 4174":error.message);
  process.exitCode=1;
});
server.listen(port,"127.0.0.1",()=>console.log(`HeatPump Panel: http://127.0.0.1:${server.address().port}/`));

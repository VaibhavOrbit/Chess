import {WebSocketServer } from "ws"
import { GameManager } from "./GameManager";

const wss = new WebSocketServer ({port:8080}); 

const gameManager = new GameManager();

wss.on("connection", function connection(ws){
      gameManager.addUser(ws);
      ws.on("disconnect", ()=> gameManager.removeUser(ws))
}) 



// function connection(ws)
// This is the callback function triggered for every new connection.
// ws is the WebSocket object for the specific client that just connected.
// Think of ws as a personal channel to that client:
// You can send messages: ws.send("Hello Client!")
// You can receive messages: ws.on("message", msg => ...)
// You can close the connection: ws.close()
// Every client gets its own separate ws object, even if 100 clients connect at once 
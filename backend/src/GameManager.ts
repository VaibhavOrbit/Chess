import WebSocket, { WebSocketServer } from "ws";
import { INIT_GAME } from "./message";

export class GameManager{
    private games: Game[];
    private pandingUser: WebSocket | null
    private user: WebSocket[];

    constructor() {
        this.games = [];
        this.pandingUser = null;
        this.user =  [];
    }

    addUser(socket: WebSocket){
        this.user.push(socket);
        this.addHandler(socket)
        
    }
    
    removeUser(socket:WebSocket) {
        this.user.filter(user=> user !== socket)
    }

    private addHandler(socket:WebSocket) {
        socket.on("message",  (data)=> {
                const message = JSON.parse(data.toString())  // Converts the binary Buffer → text string.
        
           if(message.type == INIT_GAME){
            if(this.pandingUser){
                
                
            } else {
                this.pandingUser = socket; 
            }
            
           }
        })
    }
}
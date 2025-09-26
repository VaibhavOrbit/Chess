import WebSocket from "ws";
import { INIT_GAME, MOVE } from "./message";
import { Game } from "./Game";

export class GameManager {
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

    private addHandler(socket: WebSocket) {
        socket.on("message", (data) => {
            const message = JSON.parse(data.toString());
            if(message.type === INIT_GAME) {
                if(this.pandingUser) {
                    const game = new Game(this.pandingUser, socket);
                    this.games.push(game);
                    this.pandingUser = null
                } else {
                    this.pandingUser = socket; 
                }
            }

            if(message.type === MOVE) {   
                const game = this.games.find(game => game.player1 === socket || game.player2 === socket); 
                if(game) {
                    game.makeMove(socket, message.move); 
                }
            }

        })
    }

}



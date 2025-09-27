import { ChessBoard } from "@/app/componet/ChessBoard";
import { useSocket } from "@/app/hooks/socket";
import React from "react";
import { json } from "stream/consumers";



const Game= () => {
  const socket = useSocket()!; 
  if(!socket) return <div>connecting...</div>

  return (
    <main className="flex justify-center items-center w-screen h-screen bg-black text-white">
      <section className="p-12 flex gap-12 text-center items-center">
        {/* Image placeholder */}
        <div className="text-xl font-semibold">
          <ChessBoard/>
        </div>

        
        <div 
        className="text-2xl font-bold bg-green-600 p-2 rounded-2xl"
        onClick={()=>{
          socket.send(JSON.stringify({
            type: "init_game"
          }))
          
        }}

        >
          play
        </div>
      </section>
    </main>
  );
};

export default Game;

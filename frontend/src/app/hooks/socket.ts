import { useEffect, useState } from "react";

export const useSocket = () => {
    const [socket, setSocket] = useState<WebSocket | null> (null);

    useEffect(()=> {
        const ws = new WebSocket("ws://localhost:3001");

        ws.onopen = () => {
            console.log("connected");
                 setSocket(ws); 

        }
            ws.onclose = () => {
                console.log("❌ WebSocket disconnected");
                setSocket(null);
            } 

            return () => {
                ws.close(); 
            }
            
        

    }, [])


}



// useState<WebSocket | null>
// useState is a React hook that lets you create a state variable in a functional component.
// <WebSocket | null> is a TypeScript type annotation.
// It means the state can either hold:
// a WebSocket object
// or null
// null is the initial value (since we don’t have a WebSocket connection at first).

// Example:
// Before you connect → socket = null
// After connecting → socket = WebSocket instance
import { useEffect, useRef, useState } from "react";



export const useWebSocket = (url: string) => {
    const [messages, setMessages] = useState<string[]>([]);
    const socketRef = useRef<WebSocket | null>(null);


    useEffect(() => {
        // initialize WebSocket
        socketRef.current = new WebSocket(url);


        // event handlers
        socketRef.current.onopen = () => {
            console.log("WebSocket connection opened");
        };

        // socketRef.current.onmessage = (event) => {
        //     const message = JSON.parse(event.data);
        //     setMessages((prevMessages) => [...prevMessages, message]);
        // };
        
        socketRef.current.onmessage = (event) => {
            const message = event.data;
            setMessages((prevMessages) => [...prevMessages, message]);
        };
       
        socketRef.current.onclose = () => {
            console.log("WebSocket connection closed");
        };

        // cleanup function
        return () => {
            if (socketRef.current) {
                socketRef.current.close();
            }
        };
    },[url])

    // send message
    const sendMessage = (message: string) => {
        if (socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
            socketRef.current.send(message);
        }
    };

    return {messages, sendMessage};
}
import { useState } from 'react'
import { useWebSocket } from '../../services/useWebsocket';
import type { ChatProps } from '../../interface/InterfaceType';



function Chat({token , groupID} : ChatProps) {
  const [input, setInput] = useState("");
  const { messages , sendMessage} = useWebSocket(`ws://localhost:8080/ws/${groupID}?token=${token}`);


  const handleSend = (e : any) => {
    e.preventDefault();
    if (input.trim() !== "") {
      sendMessage(input);
      setInput("");
    }
  }

  return (
    <div>
      <h1>Chat App</h1>
      <div className='flex flex-col rounded-lg w-[800px] h-[500px] border-2 border-gray-500 p-4 overflow-y-scroll'>
        {messages.map((item, index) => (<div key={index}> {item} </div>))}

      </div>
      <form className='flex gap-2' onSubmit={handleSend}>
        <input type="text"
        onChange={(e) => setInput(e.target.value)}
        value={input}
        className='border-2 border-gray-500 p-2 w-full'
        />
        <button  className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded'>Send</button>
      </form>
     

        
    </div>
  )
}

export default Chat
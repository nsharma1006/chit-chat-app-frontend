import  { useEffect, useRef, useState } from "react"
import { useCurrentUser, useSocket } from "../SocketProvider"
import SendIcon from "../icons/SendIcon"
import type { messageFormat } from "../types/types"
import { useParams } from "react-router"



const SendDm = () => {
  const currentUser = useCurrentUser()
  const socket = useSocket()
  const [msg , setMsg] = useState<messageFormat[]>([])
  const inputMsg = useRef<HTMLInputElement | null>(null)
  const {recieverId} = useParams() 

  const sendMsg = () => {

    const messageToSend = inputMsg.current?.value
    console.log(messageToSend);
    
    if(!messageToSend){
      return 
    } 
    const sendMsgData : messageFormat = {
     type : "dm",
     payload : {
      recieverId ,
      message : messageToSend,
      
     }
    }
    console.log(sendMsgData)
    socket?.send(JSON.stringify(sendMsgData))
    
    if(inputMsg.current){
      inputMsg.current.value = ""
    }
  }
  
  useEffect(()=>{
    if(!socket) return
    const handleChange = (event : MessageEvent) => {
      console.log(event)
      console.log(event.data)
      const data : messageFormat = JSON.parse(event.data)
      setMsg((prev) => [
        ...prev , data
      ])
    }
    socket.addEventListener("message" , handleChange)
    return () => {
  socket.removeEventListener("message", handleChange);
};
  } , [socket])
  const messagesRef = useRef<HTMLDivElement | null>(null);
useEffect(() => {
  if (messagesRef.current) {
    messagesRef.current.scrollTop =
      messagesRef.current.scrollHeight;
  }
}, [msg]);
useEffect(() => {
  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === "/") {
      e.preventDefault();
      inputMsg.current?.focus();
    }
  };

  window.addEventListener("keydown", handleKeyDown);

  return () => {
    window.removeEventListener("keydown", handleKeyDown);
  };
}, []);



  return (
    <div className="flex h-full bg-transparent pt-20 pb-10 px-10">
      <div className="bg-primary1 h-full flex flex-1 flex-col scrollbar-none overflow-hidden rounded-xl  ">
        <div className="text-xl text-blue-400 shadow-white text-center mt-5 justify-center shadow-xl">{recieverId}</div>
        <div className="flex-1 overflow-y-auto p-4" 
        ref={messagesRef}>
          <div className={`flex flex-col gap-y-2 `}>
          {
            msg.map((m,index)=>(
              <div key={index} className={`px-6 py-2  bg-blue-300 rounded-xl  w-fit ${m.payload.senderId === currentUser?.username   ? "self-end bg-green-300" : "self-start "} `}>
              <div  className="text-white text-lg">{m.payload.message}</div>
              <div  className="text-sm">{m.payload.date}</div>
              </div>
            ))
          }
        </div>
        </div>
        
        <div className={"mt-4 flex gap-x-6 px-4 mb-5 "}>
          <input
            className="flex w-full items-center justify-center rounded-lg border-2 border-slate-200 p-2 outline-hidden"
            placeholder="Enter message to send"
            ref={inputMsg}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
              sendMsg();
            }
  }}
          />
          <div className="bg-secondary1 flex cursor-pointer items-center justify-center gap-x-2 rounded-2xl px-3.5 py-2.5 text-lg" 
          onClick={sendMsg}
          
          >
            <p className="">Send</p>
            <SendIcon />
          </div>
        </div>
      </div>
    </div>
  );
}

export default SendDm
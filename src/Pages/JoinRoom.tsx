import { useRef, useState } from "react"
import { useForm } from "react-hook-form"
import type { messageFormat } from "../types/types"
import { Navigate, useNavigate } from "react-router"
import { useSocket } from "../SocketProvider"



const CreateRoom = () => {
    const createInputRef = useRef<HTMLInputElement>(null)
    const socket = useSocket()
    const navigator = useNavigate()

    const RoomCreation = () => {  
    const roomId = createInputRef.current?.value
    const sendMsgData : messageFormat = {
       type : "room",
       payload : {
        message : "create",
        roomId : roomId
       }
      }
      socket?.send(JSON.stringify(sendMsgData))
      if(!roomId){
        alert("Enter roomId first")
        return
      }
      alert(`Joined room ${roomId}`)
      navigator(`/app/room/${roomId}`)
}
return (
    <div className="flex flex-col w-full pt-30 p-30 ">
      <input
      className="flex-1 outline-hidden border-2 border-secondary1 rounded-xl  p-2 mb-5" 
      placeholder="Enter roomId to create " 
      ref={createInputRef}
      
      />
      <div className="px-6 py-2 cursor-pointer bg-blue-500 hover:scale-3d rounded-2xl  " onClick={RoomCreation}>Create</div>
      
    </div>
  )

}

const RoomJoining = () => {
  const joinInputRef = useRef<HTMLInputElement>(null)
const socket = useSocket()
    const navigator = useNavigate()

  const RoomCreation = () => {
    
    const roomId = joinInputRef.current?.value
    const sendMsgData : messageFormat = {
       type : "room",
       payload : {
        message : "Joining room",
        roomId : roomId
       }
      }
      socket?.send(JSON.stringify(sendMsgData))
      if(!roomId){
        alert("Enter valid roomId ")
        return
      }
      navigator(`/app/room/${roomId}`)
}


  return (
    <div className="flex flex-col w-full pt-30 p-30 ">
      <input
      className="flex-1 outline-hidden border-2 border-secondary1 rounded-xl  p-2 mb-5" 
      placeholder="Enter roomId to join " 
      ref={joinInputRef}
      
      />
      <div className="px-6 py-2 cursor-pointer bg-blue-500 hover:scale-3d rounded-2xl  " onClick={RoomCreation}>Join</div>
      
    </div>
  )
}




const JoinRoom = () => {
  const [craeteStatus , setCreateStatus] = useState<boolean>(true)

  return (
     <div className="flex h-full bg-transparent pt-20 pb-10 px-10">
      <div className="bg-primary1 h-full flex flex-1 flex-col scrollbar-none overflow-hidden rounded-xl ">
        <div className="flex mt-20 justify-center gap-x-20">
          <div className="bg-blue-300 px-6 py-2.5 rounded-xl cursor-pointer hover:scale-3d hover:bg-blue-700 hover:transition-all  hover:delay-100 " onClick={()=>{setCreateStatus(true)}} > Create Room</div>
          <div className="bg-blue-300 px-6 py-2.5 rounded-xl cursor-pointer hover:scale-3d hover:bg-blue-700 transition-all delay-100 " onClick={()=>{setCreateStatus(false)}} > Join Room</div>
        </div>
        {
          craeteStatus ? <div>
            <CreateRoom/>
          </div> : <div><RoomJoining/></div>
        }
      
      </div>
    </div>
  )
}



export default JoinRoom
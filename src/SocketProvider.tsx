import axios from "axios";
import  { createContext, useContext, useEffect, useState  } from "react";

type Users = {
  _id ?: string,
  username : string
}

type SocketContextType = {
  socket: WebSocket | null;
  user: Users[] | null ;
  currentUser : Users | null;
};
const SocketContext = createContext<SocketContextType | null>(null);




const SocketProvider =  ({children} : any) =>{
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [user, setUsers] = useState<Users[] | null  >(null);
  const [currentUser, setcurrentUser] = useState<Users | null  >(null);
  useEffect(() => {
    const ws = new WebSocket("ws://localhost:3000");
    setSocket(ws);
    return () => {
        ws.close()
    }
  }, []);
  const getCurrentUser = async() => {
    const response = await axios.get("/api/v1/user/me")
    setcurrentUser(response.data)
  }
  const getUsers =  async() => {
    const response = await axios.get("/api/v1/user/")
    setUsers(response.data.users)
  }
  useEffect(()=>{
    getCurrentUser()
    getUsers()
  } , [])

  return (
    <SocketContext.Provider value={{
      socket,user,currentUser
    }}>
        {children}
    </SocketContext.Provider>
  );
};

export function useSocket(){
    const context = useContext(SocketContext)
    return context?.socket
}
export function useUsers(){
  const context = useContext(SocketContext)
    return context?.user
}
export function useCurrentUser(){
  const context = useContext(SocketContext)
    return context?.currentUser
}


export default SocketProvider;

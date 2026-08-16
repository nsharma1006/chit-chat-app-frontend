

import { Navigate, Outlet, replace, useNavigate } from "react-router";
import "./App.css";
import SideBar from "./Pages/SideBar";
import { useEffect, useState } from "react";
import axios from "axios";


function App() {
  const [authenticated, setAuthenticated] = useState<boolean | null>(null);
  const myInfo = async() => {
     const response = await axios.get("/api/v1/user/me")
     if(response.data.authenticated) {setAuthenticated(true)} else setAuthenticated(false)
    } 

  useEffect((
    
  )=>{
    myInfo()
  },[])
  if (authenticated === null) return <div>Loading...</div>;
  if (!authenticated){
    <Navigate to={"/"} replace={true} />
  }
  return (
     
    <div className=" flex h-screen w-full bg-linear-to-br from-tertiary1 via-tertiary1  to-secondary1  ">
      <SideBar />
      <div className = "z-20 flex-1">
        <Outlet  />
      </div>
      

    </div>
  );
}

export default App;


// socket?.send(message?.toString())
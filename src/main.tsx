import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter, Route, Routes } from "react-router";
import JoinRoom from "./Pages/JoinRoom.tsx";
import SocketProvider from "./SocketProvider.tsx";
import Everyone from "./Pages/Everyone.tsx";
import Login from "./Pages/Auth/Login.tsx";
import AuthLayout from "./Pages/Auth/AuthLayout.tsx";
import Register from "./Pages/Auth/Register.tsx";
import Room from "./Pages/Room.tsx";
import DmPage from "./Pages/DmPage.tsx";
import SendDm from "./Pages/SendDm.tsx";

createRoot(document.getElementById("root")!).render(
  
    
  <BrowserRouter>
    <Routes >
      <Route element={<AuthLayout/>} path="/" >
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
      </Route>
      <Route element={<SocketProvider>
          <App />
        </SocketProvider>} path="/app" >
      <Route path="room/:roomId" element={<Room />} />
      <Route path="join-room" element={<JoinRoom />} />
      <Route path="dm" element={<DmPage/>} />
      <Route path="everyone" element={<Everyone/>} />
      <Route path="dm/:recieverId" element={<SendDm/>} />
      </Route>
    </Routes>
  </BrowserRouter>
  
  ,
);


import  {motion, type Variants}  from 'motion/react'
import DMIcons from '../icons/DMIcons'
import RoomLogo from '../icons/RoomLogo'
import AllServer from '../icons/AllServer'
import ChatLogo from '../icons/ChatLogo'
import { Link } from 'react-router'


const SideBar = () => {
  const MotionLink = motion.create(Link)
  const container : Variants = {
  
        hidden : {
        },
        visible : {
         transition : {
        staggerChildren : 0.15, 
        } 

    }
    }
    const items : Variants = {
      hidden : {
        opacity : 0,
          x : -100,
      },
      visible : {
        x: 0,
         opacity : 1,
         transition : { 
        duration : 0.3,
        ease : "easeOut"
        } 
      }
    }
  
    const SideBarContents = [
    
    {
      name : "Dm's",
      icon : <DMIcons/>,
      path : "/app/dm"
    },
    {
      name : "Join A Room",
      icon : <RoomLogo/>,
      path : "/app/join-room"
    },
    {
      name : "EveryOne",
      icon : <AllServer/>,
      path : "/app/everyone"
    }
  ]
  return (
    <div className=" flex flex-col w-70 inset-0  border-r-2 border-bg1/50  ">
        <motion.div
        whileHover={{
          rotateY:360  ,
          scale:1.4,
        }}
        transition={{
          duration : 0.5,
          ease : 'easeInOut'
        }} 
        className="flex gap-x-2 justify-center items-center h-20 -translate-x-4 ml-5">
          <div>
            <ChatLogo />
          </div> 
          <div className="font-logo text-4xl tracking-wider text-bg1">Chat It up</div>
        </motion.div>
      <motion.div
      variants={container}
      initial= "hidden"
      animate = "visible"
      className="flex flex-col gap-y-2 mt-5  pl-0 ml-0  ">
        {SideBarContents.map((item, index) => (
          < MotionLink 
          variants={items}
           to={item.path} 
           key={index} 
            className="flex items-center gap-x-3 mt-5  p-4 text-2xl pl-10 hover:bg-primary1 hover:text-black cursor-pointer">
            <div className = "z-10">
              {item.icon}
            </div>
            <div className = "z-10">
              {item.name}
            </div>
          </MotionLink>
        ))}
      </motion.div>
       
      
      </div>
  )
}

export default SideBar
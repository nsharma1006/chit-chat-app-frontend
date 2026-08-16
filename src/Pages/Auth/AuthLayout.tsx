
import { Outlet, useNavigate,  } from 'react-router'

const AuthLayout = () => {
    const navigator =  useNavigate()
  return (
    <div className='flex flex-col h-screen w-full bg-linear-to-br from-tertiary1 via-tertiary1  to-secondary1'>
       
            <div className='flex text-green-700 text-7xl tracking-wide text-shadow-lg shadow-primary1 p-10 font-heading justify-center items-center'>
            Welcome to Chat It Up !!!
        </div>
        <div className='flex gap-x-20 justify-center'>
            <div className='cursor-pointer bg-primary1 px-7 py-3 rounded-xl text-neutral-700 text-xl ' onClick={() => navigator("/register")}>Register</div>
            <div className='cursor-pointer bg-primary1 px-7 py-3 rounded-xl text-neutral-700 text-xl' onClick={() => navigator("/login")}>Login</div>
        </div>

        
        <Outlet/>
    </div>
  )
}

export default AuthLayout
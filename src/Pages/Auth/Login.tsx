
import axios from 'axios'
import { useForm} from 'react-hook-form'
import { useNavigate } from 'react-router'



const Login = () => {

    const navigator = useNavigate()
    const {register , handleSubmit , formState:{errors}  } = useForm({

    })
    const handleLogin   = async(data : any) => {
        console.log("Data => " , data)
        try {
            const response = await axios.post("/api/v1/user/register" , 
                data
            )
            console.log(response.data)
            alert("Login succesful")
            navigator("/app" , {replace:true})
        } catch (error) {
            console.log(error)
        }
        
    }
  return (

    <div className='flex flex-col justify-center pl-20 mt-10 '>
        <div className='text-4xl  tracking-wide mb-10 '>Login</div>
        <form className='flex flex-col justify-center items-center h-90 aspect-square ' onSubmit={handleSubmit(handleLogin)}>
            <div>
            <div>Username</div>
            <div>
                <input {...register("username")} placeholder='Enter Username' />
                {errors.username && <span>Username not valid</span>}
            </div>
            </div>
            <div>
            <div>Password</div>
            <div>
                <input {...register("password")} placeholder='Enter Password' />
            </div>
            </div>
            <input className='cursor-pointer bg-amber-200 rounded-2xl px-6 py-2 mt-5' type='submit' ></input>
        </form>
        
        
    </div>
  )
}

export default Login
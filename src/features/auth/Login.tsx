import  { useState } from 'react'
import { Eye, EyeOff } from "lucide-react";
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'react-router-dom';
import { loginSchema } from './AuthSchema';
import type { LoginSchema } from './AuthSchema';
import { userLogin } from './AuthApi';

function Login() {
  const [showPassword, setShowPassword] = useState(false)


  const {register, handleSubmit, formState : {errors}} = useForm<LoginSchema>({resolver: zodResolver(loginSchema)})
  
  const onSubmit = async (data : LoginSchema) => {
    // console.log(data);
 
    const res = await userLogin(data)
    if(!res.success){
      alert(res.error);
      return
    }
    // console.log( "res.data =",res.data);
    // console.log("res.data..data.token",res.data.data.token);
    const token = res?.data?.data?.token;      
    localStorage.setItem("token", token);
    
    console.log(token);
    alert("Login Success");
    
  };


  return (
    <div className='flex flex-col justify-center items-center min-h-screen'>
      
      <div className='flex flex-col justify-center items-center bg-gray-100 p-4 rounded-lg w-[400px]'>

        <h1 className='text-center mb-6 mt-10'>GOCHAT</h1>
      
        <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col w-full'>
          
          <label className='text-sm text-gray-900 font-medium px-1' htmlFor='email'>Email</label>
          <input type="email" placeholder='your@mail.com' id='email' {...register("email")}
          className='w-full text-sm bg-transparent py-2 px-3 border
           border-gray-300 rounded-md shadow-sm focus:outline-none focus:border-blue-300'
          />
          {errors.email && (<p className='text-xs px-2 py-1 text-red-500'>{errors.email.message}</p>)}
          
          <label className='text-sm text-gray-900 px-1 font-medium mt-3'>Password</label>
          <div className='relative'>
            <input id="password" {...register("password")}
             className='w-full text-sm bg-transparent py-2 px-3 border
           border-gray-300 rounded-md shadow-sm 
           focus:outline-none focus:border-blue-300' 
           type={showPassword ? "text" : "password"}  placeholder="Input password" />

            <button 
              type="button" onClick={() => setShowPassword(!showPassword)}
              className='absolute inset-y-0 right-0 flex items-center px-3 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-600'
            >
              {showPassword ? <Eye size={14} /> : <EyeOff size={14} />}
            
            </button>

          </div>

          {errors.password && (<p className='text-xs px-2 py-1 text-red-500'>{errors.password.message}</p>)}

          <button className='text-sm bg-blue-500 rounded-md px-3 py-2 my-6 hover:bg-blue-400'>Login</button>
        </form>

        <span className='text-xs text-center mb-10'>Don't have an acoount? <Link to="/register" className='text-blue-500 hover:underline '>Register</Link></span>

      </div>
        

    </div>
  )
}

export default Login
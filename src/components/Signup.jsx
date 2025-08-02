import React, { useState } from 'react'
import {Button,Input,Logo} from './index'
import {login} from '../store/authSlice'
import { useDispatch } from 'react-redux'
import authService from '../appwrite/auth'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'

function Signup() {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const [error,setError] = useState("")
    const {register,handleSubmit} = useForm()
    
    const create = async(data) =>{
        setError("")
        try {
            console.log("In create",data)
            const userAccount = await authService.createAccount(data)
            if (userAccount) {
                const session = await authService.login({
                email: data.email,
                password: data.password,
            });

            if (session) {
                const currentUser = await authService.getCurrentUser();
                if (currentUser) {
                    dispatch(login(currentUser));
                    navigate('/');
                } else {
                    setError("Login succeeded but fetching user failed");
                }
            } 
            else {
                setError("Account created but login failed");
            }
        }

        } catch (error) {
            setError(error.message)
        }
    }

  return (
    <div className="flex items-center justify-center">
       <div className={`mx-auto w-full max-w-lg bg-gray-100 rounded-xl p-10 border border-black/10`}>
            <div className="mb-2 flex justify-center">
                <span className="inline-block w-full max-w-[150px]">
                    <Logo width="100%" />
                </span>
            </div>
            <h2 className="text-center text-2xl font-bold leading-tight">Sign up to create account</h2>
            <p className="mt-2 text-center text-base text-black/60">Already have an account?&nbsp;
                <Link
                to="/login"
                className="font-medium text-primary transition-all duration-200 hover:underline"
                >
                    Sign In
                </Link>
            </p>

            {error && <p className="text-red-600 mt-8 text-center">{error}</p>}

            <form onSubmit={handleSubmit(create)}>
                <div className='space-y-5'>
                    <Input
                    label="Full name:"
                    placeholder = "Enter your full name:"
                    autoComplete="name"
                    {...register("name",{
                        required:true
                    })}
                    ></Input>

                    <Input 
                    label = "Email: " 
                    placeholder= "Enter your email" 
                    autoComplete = "username"
                    type="email"
                    {...register("email",{
                        required:true,
                        validate:{
                            matchPattern: (value) => /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) 
                            ||
                            "Email address must be a valid address",
                        }
                    })}
                    ></Input>
    
                    <Input 
                    label="password" 
                    placeholder="Enter Your password" 
                    type="password"
                    autoComplete="new-password"
                    {...register("password",{
                        required:true
                    })}
                    ></Input>
    
                    <Button 
                    type="submit"
                    className="w-full"
                    >Create Account</Button>
                </div>
            </form>
       </div>
    </div>
  )
}

export default Signup

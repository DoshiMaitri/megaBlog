import { useEffect, useState } from 'react'
import {useDispatch} from 'react-redux'
import authService from './appwrite/auth'
import { login, logout } from './store/authSlice'
import {Header,Footer} from "./components/index"
import { Outlet } from 'react-router-dom'
import { useSelector } from 'react-redux'

function App() {
  // console.log(import.meta.env.VITE_APPWRITE_URL) 
  // accessing env vars using vite documentation

  const [loading,setLoading] = useState(true)
  const dispatch = useDispatch() //sends data to actions like when in login time
  const authStatus = useSelector((state) => state.auth.status)

  useEffect(()=>{
    if (authStatus){
      authService.getCurrentUser()
      //successfull-there is a user
      .then((userData)=>{
        if(userData){
          dispatch(login({userData}))
        }
        else{
          dispatch(logout())
        }
      }) 
      // runs even if there is a error
      .finally(()=>{
        setLoading(false)
      })
    }
    else{
      setLoading(false)
    }
  },[authStatus])

  return !loading ? 
  (
    <div className='min-h-screen flex flex-wrap content-between bg-gray-400'>
      <div className='w-full block'>
        <Header/>
        <main>
          <Outlet/>
        </main>
        <Footer/>
      </div>
    </div>
  ) : null
}

export default App

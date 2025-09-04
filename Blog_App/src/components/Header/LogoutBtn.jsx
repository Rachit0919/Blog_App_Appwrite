import React from 'react'
import {useDispatch} from 'react-redux'
import authService from '../../appwrite/auth'
import {logout} from '../../store/authSlice'

function LogoutBtn() {
    const dispatch = useDispatch()
    const logoutHandler = () => {
        authService.logout().then(() => {
            dispatch(logout())
        })
    }
  return (
    <button
    className='inline-block px-6 py-2 duration-200 bg-indigo-600 hover:bg-white text-white hover:text-indigo-800 rounded-full shadow-md font-medium transition-all'
    onClick={logoutHandler}
    >Logout</button>
  )
}

export default LogoutBtn
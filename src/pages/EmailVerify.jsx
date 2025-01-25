import React, { useContext, useEffect } from 'react'
import { assets } from '../assets/assets'
import { Navigate, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import axios from 'axios'
import { AppContext } from '../context/AppContext'


export const EmailVerify = () => {

  axios.defaults.withCredentials = true

  const { backendUrl, isLoggedin, userData,
    setUserData, getUserData } = useContext(AppContext)

  const navigate = useNavigate()


  const inputRef = React.useRef([]);



  const handelinput = (e, index) => {
    if (e.target.value.length > 0 && index < inputRef.current.length - 1) {
      inputRef.current[index + 1].focus()
    }
  }


  const handelkeyDown = (e, index) => {
    if (e.key === 'Backspace' && e.target.value === '' && index > 0) {
      inputRef.current[index - 1].focus();
    }
  }


  const handelPaste = (e) => {
    const paste = e.clipboardData.getData('text')
    const pasteArray = paste.split('');

    pasteArray.forEach((char, index) => {
      if (inputRef.current[index]) {
        inputRef.current[index].value = char;


      }
    })
  }


  const onSubminHandler = async (e) => {
    try {


      e.preventDefault()


      const otpArray = inputRef.current.map(e => e.value)
      const otp = otpArray.join('')

      const { data } = await axios.post(backendUrl + '/api/user/verify-account', { otp })

      if (data.success) {
        toast.success(data.message)
        getUserData()
        navigate('/')
      }else{
        toast.error(data.message)
      }

    } catch (error) {
      toast.error(error.message)
    }
  }



useEffect(()=>{
isLoggedin && userData && userData.isAccountVerified && navigate('/')

},[isLoggedin ,userData])


  return (
    <>



      <div className='flex items-center justify-center min-h-screen px-6 sm:px-0 bg-gradient-to-br  from-blue-200 to-purple-400 '>

        <img
          onClick={() => navigate('/')}
          src={assets.logo}
          className="absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer"
          alt="Logo"
        />


        <form onSubmit={onSubminHandler} className='bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm ' >
          <h1 className='text-white text-2xl font-semibold text-center mb-4 '>Email Verify OTP</h1>
          <p className='text-center mb-6 text-indigo-300 '>Enter the 6-digits code send to your email id.</p>





          <div className="flex justify-between mb-8 " onPaste={handelPaste} >
            {Array(6).fill(0).map((_, index) => (
              <input ref={e => inputRef.current[index] = e}
                onInput={(e) => handelinput(e, index)}
                onKeyDown={(e) => handelkeyDown(e, index)}
                type="text" maxLength='1' key={index} required className='w-12 h-12 bg-[#333A5C] text-white  text-center  text-xl rounded-md ' />

            ))}
          </div>


          <button  className='w-full py-3 bg-gradient-to-r from-indigo-500 to-indigo-900 text-white rounded-full '>Verify Email </button>


        </form>
      </div>



    </>
  )
}

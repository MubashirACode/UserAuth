import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'

export const ResetPassword = () => {


  const { backendUrl, } = useContext(AppContext)


  axios.defaults.withCredentials = true

  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [newpassword, setNewPassword] = useState('');

  const [isEmailSent, setIsEmailSent] = useState('');
  const [otp, setOTP] = useState(0);
  const [isOtpSubmint, setIsOTPSubminted] = useState(false)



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



  const onSubmintEmail = async (e) => {
    try {
      e.preventDefault();

      const { data } = await axios.post(backendUrl + '/api/user/send-reset-otp', { email })


      data.success ? toast.success(data.message) : toast.error(data.message)

      data.success && setIsEmailSent(true)

    } catch (error) {
      toast.error(error.message)
    }
  }


  const onSubmintOTP = async (e) => {
    try {
      e.preventDefault();


      const otpArray = inputRef.current.map(e => e.value)

      setOTP(otpArray.join(''))
      setIsOTPSubminted(true);


    } catch (error) {
      toast.error(error.message)
    }
  }


  const onSubmitNewPassword = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.post(`${backendUrl}/api/user/reset-password`, {
        email,
        otp,
        newpassword,
      });
      if (data.success) {
        toast.success(data.message);
        navigate('/login');
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'An error occurred. Please try again.');
    }
  };

  return (
    <>


      <div className="flex items-center justify-center min-h-screen px-6 sm:px-0 bg-gradient-to-br  from-blue-200 to-purple-400">

        <img
          onClick={() => navigate('/')}
          src={assets.logo}
          className="absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer"
          alt="Logo"
        />


        {/* Enter email id */}

        {!isEmailSent &&

          <form onSubmit={onSubmintEmail} className='bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm'>


            <h1 className='text-white text-2xl font-semibold text-center mb-4 '>Reset Password</h1>
            <p className='text-center mb-6 text-indigo-300 '>Enter Your register email address</p>


            <div className="mb-4 flex items-center gap-3 w-full px-5 py-2.5  rounded-full bg-[#333A5C]">
              <img src={assets.mail_icon} alt="" className='w-3 h-3 ' />
              <input value={email} onChange={(e) => setEmail(e.target.value)} required type="email" placeholder='Email  id ' className='bg-transparent outline-none text-white ' />
            </div>


            <button className='w-full py-2.5  bg-gradient-to-r from-indigo-500 to-indigo-900 text-white rounded-full mt-3 '> Submint</button>

          </form>
        }





        {/* otp input from */}


        {!isOtpSubmint && isEmailSent &&
          <form onSubmit={onSubmintOTP} className='bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm ' >
            <h1 className='text-white text-2xl font-semibold text-center mb-4 '>Reset password OTP </h1>
            <p className='text-center mb-6 text-indigo-300 '>Enter the 6-digits code send to your email id.</p>





            <div className="flex justify-between mb-8 " onPaste={handelPaste} >
              {Array(6).fill(0).map((_, index) => (
                <input ref={e => inputRef.current[index] = e}
                  onInput={(e) => handelinput(e, index)}
                  onKeyDown={(e) => handelkeyDown(e, index)}
                  type="text" maxLength='1' key={index} required className='w-12 h-12 bg-[#333A5C] text-white  text-center  text-xl rounded-md ' />

              ))}
            </div>


            <button className='w-full py-3 bg-gradient-to-r from-indigo-500 to-indigo-900 text-white rounded-full '>Submint </button>


          </form>
        }

        {/* enter new password */}

        {isOtpSubmint && isEmailSent &&


          <form onSubmit={onSubmitNewPassword} className='bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm'>


            <h1 className='text-white text-2xl font-semibold text-center mb-4 '>New Password</h1>
            <p className='text-center mb-6 text-indigo-300 '>Enter the new password</p>


            <div className="mb-4 flex items-center gap-3 w-full px-5 py-2.5  rounded-full bg-[#333A5C]">
              <img src={assets.lock_icon} alt="" className='w-3 h-3 ' />
              <input value={newpassword} onChange={(e) => setNewPassword(e.target.value)} required type="password" placeholder='Password ' className='bg-transparent outline-none text-white ' />
            </div>


            <button className='w-full py-2.5  bg-gradient-to-r from-indigo-500 to-indigo-900 text-white rounded-full mt-3 '> Submint</button>

          </form>
        }

      </div>



    </>
  )
}

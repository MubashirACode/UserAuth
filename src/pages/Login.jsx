import { useContext, useState } from 'react';
import { assets } from '../assets/assets';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

import axios from 'axios';
import { toast } from 'react-toastify';

export const Login = () => {
    const { backendUrl, setIsLoggedin, getUserData } = useContext(AppContext);
    const navigate = useNavigate();

    const [state, setState] = useState('SignUp');
    const [fullname, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const onSubmitHandler = async (e) => {
        e.preventDefault(); // Prevent form default submission

        try {
            axios.defaults.withCredentials = true; // Ensure credentials are sent with requests

            if (state === 'SignUp') {
                // Corrected the API request
                const { data } = await axios.post(backendUrl + '/api/user/register', {
                    fullname,
                    email,
                    password,
                });

                console.log(data);

                if (data.success) {
                    setIsLoggedin(true);
                    getUserData()
                    navigate('/');
                    toast.success('Account created successfully');
                } else {
                    toast.error(data.message);
                }
            } else {
                const { data } = await axios.post(`${backendUrl}/api/user/login`, {
                    email,
                    password,
                });

                console.log(email, password);
                console.log(data);

                if (data.success) {
                    setIsLoggedin(true);
                    getUserData()
                    navigate('/');
                    toast.success('Login successful');
                } else {
                    toast.error(data.message);
                }
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'An error occurred. Please try again.');
        }
    };

    return (
        <>
            <div className="flex items-center justify-center min-h-screen px-6 sm:px-0 bg-gradient-to-br from-blue-200 to-purple-400">
                <img
                    onClick={() => navigate('/')}
                    src={assets.logo}
                    className="absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer"
                    alt="Logo"
                />

                <div className="bg-slate-900 p-10 rounded-lg shadow-lg w-full sm:w-96 text-indigo-300 text-sm">
                    <h2 className="text-3xl font-semibold text-white text-center mb-3">
                        {state === 'SignUp' ? 'Create Your Account' : 'Login'}
                    </h2>
                    <p className="text-center text-sm mb-6">
                        {state === 'SignUp'
                            ? 'Sign up to create your account'
                            : 'Login to access your account'}
                    </p>

                    <form onSubmit={onSubmitHandler} className="">
                        {state === 'SignUp' && (
                            <div className="mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]">
                                <img src={assets.person_icon} alt="Person Icon" />
                                <input
                                    onChange={(e) => setFullName(e.target.value)}
                                    value={fullname}
                                    className="bg-transparent outline-none w-full"
                                    type="text"
                                    placeholder="Full Name"
                                    required
                                />
                            </div>
                        )}

                        <div className="mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]">
                            <img src={assets.mail_icon} alt="Mail Icon" />
                            <input
                                onChange={(e) => setEmail(e.target.value)}
                                value={email}
                                className="bg-transparent outline-none w-full"
                                type="email"
                                placeholder="Email"
                                required
                            />
                        </div>

                        <div className="mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]">
                            <img src={assets.lock_icon} alt="Lock Icon" />
                            <input
                                onChange={(e) => setPassword(e.target.value)}
                                value={password}
                                className="bg-transparent outline-none w-full"
                                type="password"
                                placeholder="Password"
                                required
                            />
                        </div>

                        {state === 'Login' && (
                            <p
                                onClick={() => navigate('/reset-password')}
                                className="mb-4 text-indigo-500 cursor-pointer"
                            >
                                Forgot password?
                            </p>
                        )}

                        <button
                            type="submit"
                            className="w-full py-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-indigo-900 text-white font-medium"
                        >
                            {state}
                        </button>
                    </form>

                    <div className="text-center text-xs mt-4">
                        {state === 'SignUp' ? (
                            <>
                                <p className="text-gray-400">Already have an account?</p>
                                <span
                                    onClick={() => setState('Login')}
                                    className="text-blue-400 cursor-pointer underline"
                                >
                                    Login Here
                                </span>
                            </>
                        ) : (
                            <>
                                <p className="text-gray-400">Don't have an account?</p>
                                <span
                                    onClick={() => setState('SignUp')}
                                    className="text-blue-400 cursor-pointer underline"
                                >
                                    Sign up
                                </span>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

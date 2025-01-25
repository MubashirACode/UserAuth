import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

export const AppContext = createContext();


axios.defaults.withCredentials = true;


// eslint-disable-next-line react/prop-types
export const AppContextProvider = ({ children }) => {


    const backendUrl = import.meta.env.VITE_BACKEND_URL
    const [isLoggedin, setIsLoggedin] = useState(false);
    const [userData, setUserData] = useState(false)



    const getAuthState = async () => {
        try {
            const { data } = await axios.get(backendUrl + '/api/user/is-auth')



            if (data) {

                setIsLoggedin(true)
                getUserData()
            } else {
                console.log("getAuthState is not working")
            }


        } catch (error) {
            toast.error(error.message)
        }
    }

    const getUserData = async () => {


        try {

            const { data } = await axios.get(`${backendUrl}/api/get/data `)

            data.success ? setUserData(data.userData) : toast.error(data.message)


        } catch (error) {
            toast.error(error.message)
        }
    }






    useEffect(() => {
        getAuthState()
    }, [])

    const value = {
        backendUrl,

        isLoggedin,
        setIsLoggedin,
        userData,
        setUserData,
        getUserData,


    }



    return (


        <>



            <AppContext.Provider value={value}>

                {children}
            </AppContext.Provider>



        </>
    )

}




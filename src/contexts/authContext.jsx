import { createContext, useState } from "react";
import { useNavigate } from "react-router-dom"
import { toast } from "sonner";

export const authContext = createContext()
const AuthProvider = ({ children }) => {
    const [signingUp, setSigningUp] = useState(false)
    const [logingIn, setLoginIn] = useState(false)
    const baseUrl = import.meta.env.VITE_BASE_URL
    const navigate = useNavigate();

    // SIGN UP
    const signup = async (data) => {
        if (data.confirmPassword !== data.password) {
            toast.error("passwords do not match")
            return
        }
        setSigningUp(true)
        try {
            const res = await fetch(`${baseUrl}/auth/signup`, {
                method: "POST",
                body: JSON.stringify(data),
                headers: {
                    "Content-Type": "application/json"
                }
            })
            const resData = await res.json()
            console.log(resData)
            if (res.ok) {
                toast.success("Welcome to SQI Flash Card. Redirecting...")
                // redirect to login
                navigate("/login");
            }
        } catch (error) {
            console.log(error)
            toast.error(error.message || "Unable to sign up")
        } finally {
            setSigningUp(false)
            
        }
    }

    const login = async (data) => {
        setLoginIn(true)
        try {
            setTimeout(() => {
                setLoginIn(false)
                console.log(data)
            }, 1000 * 3)

        } catch (error) {
            console.log(error)
            toast.error(error.message || "Unable to sign up")
        } finally {
        }
    }

    const value = { logingIn, signingUp, signup, login }
    return <authContext.Provider value={value}>{children}</authContext.Provider>
}


export default AuthProvider
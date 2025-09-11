
import { createContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

export const authContext = createContext()
const AuthProvider = ({ children }) => {
    const [signingUp, setSigningUp] = useState(false)
    const [logingIn, setLoginIn] = useState(false)
    const baseUrl = import.meta.env.VITE_BASE_URL
    const navigate = useNavigate()
    const [user, setUser] = useState()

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
                navigate("/login")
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
            const res = await fetch(`${baseUrl}/auth/login`, {
                method: "POST",
                body: JSON.stringify(data),
                headers: {
                    "Content-Type": "application/json"
                }
            })
            const resData = await res.json()
            if (res.ok) {
                localStorage.setItem("token", resData.token)
                toast.success("Welcome back. Redirecting...")
                navigate("/")
            }

        } catch (error) {
            console.log(error)
            toast.error(error.message || "Unable to sign up")
        } finally {
            setLoginIn(false)
        }
    }

    const isAuth = async () => {
        const token = localStorage.getItem("token")
        if (!token) {
            return false
        }
        try {
            const res = await fetch(`${baseUrl}/auth/verify-auth`, {
                method: "POST",
                headers: {
                    authorization: `Bearer ${token}`
                }
            })
            if (res.status !== 200) {
                return false
            }

            return true
        } catch (error) {
            console.log(error)
        }

    }

    const getMyProfile = async () => {
        const token = localStorage.getItem("token")
        if (!token) {
            throw new Error("No token found")
        }
        try {
            const res = await fetch(`${baseUrl}/auth/verify-auth`, {
                method: "POST",
                headers: {
                    authorization: `Bearer ${token}`
                }
            })
            const data = await res.json()
            setUser(data.user)
        } catch (error) {
            console.log(error)
        }

    }
    const value = { logingIn, signingUp, user, signup, login, isAuth, getMyProfile }
    return <authContext.Provider value={value}>{children}</authContext.Provider>
}


export default AuthProvider

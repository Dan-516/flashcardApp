import React, {useContext, useEffect} from "react"
import { authContext } from "../contexts/authContext"
import { toast } from "sonner"
import { Outlet, useNavigate } from "react-router-dom"

const ProtectedRoute = () =>{
    const {isAuth} = useContext(authContext)
    const navigate = useNavigate

    useEffect(() => {
        const verifyUser = async () => {
            const authState = await isAuth()
            console.log(authState)
            if (!authState) {
                toast.error("You have to be logged in")
                navigate("/login")
            }
        }
        verifyUser()
    }, [])

    return <>{!isAuth() ? null : <Outlet />}</>
}

export default ProtectedRoute
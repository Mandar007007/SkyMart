import React from 'react'
import { Navigate } from 'react-router'

const ProtectedRoutes = ({children}) => {
    const loggedInUser = localStorage.getItem("loggedInUser");

    if(!loggedInUser) {
        return <Navigate to="/auth/login" replace />
    }
    return children;
}

export default ProtectedRoutes;
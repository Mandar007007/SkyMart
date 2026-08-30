import React, { createContext, useState } from 'react';


export const authContext = createContext();

const readStoredJson = (key) => {
    const value = localStorage.getItem(key);

    return value ? JSON.parse(value) : null;
};

const AuthContext = ({ children }) => {
    const [registeredUsers, setRegisteredUsers] = useState(() => {
        return readStoredJson("registeredUsers") ?? [];
    });
    const [loggedInUser, setLoggedInUser] = useState(() => {
        return readStoredJson("loggedInUser");
    });

  return (

    <authContext.Provider value={{
        registeredUsers,
        setRegisteredUsers,
        loggedInUser,
        setLoggedInUser,
    }}>
        {children}
    </authContext.Provider>
  )
}

export default AuthContext
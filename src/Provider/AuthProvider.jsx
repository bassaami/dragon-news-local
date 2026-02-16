import React, { createContext, useState } from 'react';

export const AuthContext = createContext()

const AuthProvider = ({ children }) => {

    const [usser, setUser] = useState({
        name: " mirax miaz",
        email: "mi@miraz.corn"
})

    const authData = { usser, setUser}

    return <AuthContext value={authData}>{children} </AuthContext>
};

export default AuthProvider;
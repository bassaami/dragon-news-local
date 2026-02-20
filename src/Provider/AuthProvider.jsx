import React, { createContext, useEffect, useState } from 'react';
import { getAuth, createUserWithEmailAndPassword, onAuthStateChanged, signOut, signInWithEmailAndPassword } from "firebase/auth";
import app from "../FireBase/firebase.config"
// import { AuthContext } from './AuthContext';

export const AuthContext = createContext()

const auth = getAuth(app);

const AuthProvider = ({ children }) => {

    const [usser, setUser] = useState(null)    

    const [loading, setLoading] = useState(true)
    console.log(usser, loading)

    let createUser = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password)
    }

    let LogIn = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password)
    }

    useEffect(() => {
        let unSubscribe = onAuthStateChanged(auth, (presenTuser) => {

            setUser(presenTuser);
            setLoading(false);
        })

        return () => {
            unSubscribe()
        }

    }, [])

    let LogOutt = () => {
        return signOut(auth)
    }


    const authData = { usser, setUser, createUser, LogIn, LogOutt, loading, setLoading }

    return <AuthContext value={authData}>   {children} </AuthContext>
};

export default AuthProvider;
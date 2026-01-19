import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import React, { createContext, useEffect, useState } from 'react';
import { GoogleAuthProvider } from "firebase/auth";
import auth from '../Firebase/firebase.init';
export const Provider = new GoogleAuthProvider();
export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [sportsData, setSportsData] = useState([]);

    const createAccount = (email, password) => {
        setLoading(true);
        return createUserWithEmailAndPassword(auth , email, password);


    }
    const userLogin = (email, password) => {
        setLoading(true);
        return signInWithEmailAndPassword(auth , email, password);
    }

    const singInWithGoogle = () => {
        setLoading(true);
        return signInWithPopup(auth, Provider);
    }

    const userSingOut = () => {
        setLoading(true);
        return signOut(auth)
    }
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, user => {
            setUser(user);
            console.log('auth state change', user);
            setLoading(false);
        })

        return () => { unsubscribe() };
    }, []);

    const info = {
        createAccount,
        userLogin,
        userSingOut,
        user,
        loading,
        sportsData,
        setSportsData,
        singInWithGoogle,

    }
    return (
        <AuthContext.Provider value={info}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;
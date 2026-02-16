import React from 'react';
import NavBar from '../Componentt/NavBar';
import { Outlet } from 'react-router';

const AuthenLay = () => {
    return (
        <div className='bg-base-200 min-h-screen'>
            <header className='w-11/12 mx-auto py-5'> <NavBar></NavBar></header>
            
            <main className='w-11/12 mx-auto py-5'>
            <Outlet></Outlet>
            </main>
        </div>
    );
};

export default AuthenLay;
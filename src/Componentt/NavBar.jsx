import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import userIcon from "../assets/user.png"
import { AuthContext } from '../Provider/AuthProvider';

const NavBar = () => {

    const { usser, LogOutt } = use(AuthContext)

    let handleLogOut = () => {
        LogOutt().then(() => {
            alert("Sign-out successful.")
        }).catch((error) => {
            console.log("An error happened.dddddddd", error);
        });

    }

    return (
        <div className="flex items-center justify-between">
            <div className="">{usser?.name}{usser?.email} </div>
            <div className="navv text-accent flex gap-6">
                <NavLink to="/" >Home </NavLink>
                <NavLink to="/about" >About </NavLink>
                <NavLink to="/career" >Career </NavLink>
            </div>
            <div className="login-btnn flex gap-5">
                <img className='w-10 rounded-full'
                 src={`${usser ? usser.photoURL : userIcon}`} alt="" />
                {usser ?
                    <button onClick={handleLogOut} className='btn btn-primary px-9'>Log Out</button> :
                    <Link to="/authen/login" className='btn btn-primary px-9'>Login</Link >}

            </div>
        </div>
    );
};

export default NavBar;
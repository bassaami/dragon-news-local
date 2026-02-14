import React from 'react';
import { NavLink } from 'react-router';
import userr from "../assets/user.png"

const NavBar = () => {
    return (
        <div className="flex items-center justify-between">
            <div className=""></div>
            <div className="navv text-accent flex gap-6">
                <NavLink to="/" >Home </NavLink>
                <NavLink to="/about" >About </NavLink>
                <NavLink to="/career" >Career </NavLink>
            </div>
            <div className="login-btnn flex gap-5">
                <img src={userr} alt="" />
                <button className='btn btn-primary px-9'>Login</button>
            </div>
        </div>
    );
};

export default NavBar;
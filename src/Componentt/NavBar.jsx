import React, { use } from 'react';
import { Link, NavLink } from 'react-router';
import userr from "../assets/user.png"
import { AuthContext } from '../Provider/AuthProvider';

const NavBar = () => {

const {usser} = use(AuthContext)

    return (
        <div className="flex items-center justify-between">
            <div className="">{usser?.name}{ usser?.email } </div>
            <div className="navv text-accent flex gap-6">
                <NavLink to="/" >Home </NavLink>
                <NavLink to="/about" >About </NavLink>
                <NavLink to="/career" >Career </NavLink>
            </div>
            <div className="login-btnn flex gap-5">
                <img src={userr} alt="" />
                <Link to="/authen/login" className='btn btn-primary px-9'>Login</Link >
            </div>
        </div>
    );
};

export default NavBar;
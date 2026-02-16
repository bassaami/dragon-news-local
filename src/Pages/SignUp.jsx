import React from 'react';
import { Link } from 'react-router';

const SignUp = () => {
    return (
         <div className='flex justify-center min-h-screen items-center'>
            <div className="card  bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                <h2 className="font-semibold text-2xl text-center py-5">Register your account</h2>
                <div className="card-body">
                    <fieldset className="fieldset">
                        {/* name */}
                        <label className="label">Name</label>
                        <input type="text" className="input" placeholder="Name" />
                        {/* URL */}
                        <label className="label">Photo</label>
                        <input type="link" className="input" placeholder="Photo URL" />
                        {/* email */}
                        <label className="label">Email</label>
                        <input type="email" className="input" placeholder="Email" />


                        <label className="label">Password</label>
                        <input type="password" className="input" placeholder="Password" />
                        
                        <button className="btn btn-neutral mt-4">Sign Up</button>

                        <p className="font-semibold text-center pt-4">Already Have an Account?
                <Link className='text-secondary' to="/authen/login"> Login</Link> </p>
                    </fieldset>
                </div>
            </div>
        </div>
    );
};

export default SignUp;
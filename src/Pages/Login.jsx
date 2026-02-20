import React, { use } from 'react';
import { Link } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';

const Login = () => {
    let { LogIn } = use(AuthContext)

    let handleLogin = (e) => {
        e.preventDefault()
        let form = e.target
        let email = form.email.value
        let password = form.password.value
        console.log({ email, password });

        LogIn( email, password).then(result => { let user = result.user; console.log(user) })
            .catch((error) => {
                const errorCode = error.code;
                const errorMessage = error.message;
                alert(errorCode, errorMessage)
            });

    }


    return (
        <div className='flex justify-center  min-h-[60%] items-center'>
            <div className="card  bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                <h2 className="font-semibold text-2xl text-center py-5">Login your account</h2>
                <form onSubmit={handleLogin} className="card-body">
                    <fieldset className="fieldset">
                        {/* email */}
                        <label  className="label">Email</label>
                        <input name="email" type="email" className="input" placeholder="Email" />
                        {/* password */}
                        <label  className="label">Password</label>
                        <input name="password" type="password" className="input" placeholder="Password" />

                        <div><a className="link link-hover">Forgot password?</a></div>
                        <button type='submit' className="btn btn-neutral mt-4">Login</button>

                        <p className="font-semibold text-center pt-4">Don't Have an Account?
                            <Link className='text-secondary' to="/authen/signup"> Sign UP</Link> </p>
                    </fieldset>
                </form>
            </div>
        </div>
    );
};

export default Login;
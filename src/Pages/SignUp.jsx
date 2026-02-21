import React, { use, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { AuthContext } from '../Provider/AuthProvider';

const SignUp = () => {

    let { createUser, setUser, updateUser } = use(AuthContext)
    let [nameErr, setNameErr] = useState("")
let navigate = useNavigate()

    const handleRegister = (e) => {
        e.preventDefault()
        // console.log(e.target);
        let form = e.target
        let name = form.name.value
        let photo = form.photo.value
        let email = form.email.value
        let password = form.password.value
        // console.log({ name, photo, email, password });

        if (name.length < 5) {
            setNameErr("Name should be more than 5 character")
            return
        } else { setNameErr("") }

        createUser(email, password).then((userCredential) => {
            // Signed up 
            const user = userCredential.user;
            updateUser({ displayName: name, photoURL: photo }).then(() => {
                // Profile updated!
                setUser({ ...user, displayName: name, photoURL: photo })
                navigate("/")
                // ...
            }).catch((error) => {
                // An error occurred
                setUser(user)
                console.log(error);
            });
            // ...
        }).catch((error) => {
            // const errorCode = error.code;
            const errorMessage = error.message;
            console.log(errorMessage);
            // ..
        });

    }

    return (
        <div className='flex justify-center min-h-[60%] items-center'>
            <div className="card  bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
                <h2 className="font-semibold text-2xl text-center py-5">Register your account</h2>

                <form onSubmit={handleRegister} className="card-body">
                    < fieldset className="fieldset">
                        {/* name */}
                        <label className="label">Name</label>
                        <input name='name' type="text" className="input" placeholder="Name" />
                        {nameErr && <p className="text-red-500"> {nameErr}   </p>}
                        {/* URL */}
                        <label className="label">Photo</label>
                        <input name='photo' type="link" className="input" placeholder="Photo URL" />
                        {/* email */}
                        <label className="label">Email</label>
                        <input name='email' type="email" className="input" placeholder="Email" />


                        <label className="label">Password</label>
                        <input name='password' type="password" className="input" placeholder="Password" />

                        <button type='submit' className="btn btn-neutral mt-4">Sign Up</button>

                        <p className="font-semibold text-center pt-4">Already Have an Account?
                            <Link className='text-secondary' to="/authen/login"> Login</Link> </p>
                    </fieldset>
                </form>
            </div>
        </div>
    );
};

export default SignUp;
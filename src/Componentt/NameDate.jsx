import React from 'react';
import logo from "../assets/logo.png"
import { format } from 'date-fns';


const NameDate = () => {
    return (
        <div className='flex justify-center flex-col items-center gap-3'>
            <img src={logo} className='w-[400px]' alt="" />
            <p className="text-accent">Bangladeshi Journalism Without Fear or Favour</p>
            <p className="text-accent font-semibold ">
                {format(new Date(), " EEEE, MMMM dd, yyyy ")}
            </p>
        </div>
    );
};

export default NameDate;
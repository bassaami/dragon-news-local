import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

const FindUs = () => {
    return (
        <div>
            <p className="font-bold mb-5">Find Us on</p>
            <div className="">
                <div className="join join-vertical w-full">
                    <button className='justify-start btn join-item'> <FaFacebook/> facebook</button>
                    <button className='justify-start btn join-item'><FaTwitter/> twitter</button>
                    <button className='justify-start btn join-item'><FaInstagram/> instagram</button>
                </div>
            </div>
        </div>
    );
};

export default FindUs;
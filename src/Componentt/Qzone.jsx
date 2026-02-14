import React from 'react';
import swimmingImg from "../assets/swimming.png"
import playImg from "../assets/playground.png"
import classImg from "../assets/class.png"

const Qzone = () => {
    return (
        <div className='bg-base-200 p-3'>
            <p className="font-bold mb-5">QZone</p>
            <div className="sapce-y-5">
                <img src={swimmingImg} alt="" />
                <img src={playImg} alt="" />
                <img src={classImg} alt="" />
            </div>
        </div>
    );
};

export default Qzone;
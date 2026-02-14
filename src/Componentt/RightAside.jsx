import React from 'react';
import SocialLog from './SocialLog';
import FindUs from './FindUs';
import Qzone from './Qzone';

const RightAside = () => {
    return (
        <div className='space-y-8'>
            <SocialLog></SocialLog>
            <FindUs></FindUs>
<Qzone></Qzone>

        </div>
    );
};

export default RightAside;
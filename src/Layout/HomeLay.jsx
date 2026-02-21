import React from 'react';
import { Outlet, useNavigation } from 'react-router';
import NameDate from '../Componentt/NameDate';
import BreakingNew from '../Componentt/BreakingNew';
import NavBar from '../Componentt/NavBar';
import LeftAside from '../Componentt/LeftAside';
import RightAside from '../Componentt/RightAside';
import Loadingg from '../Componentt/Loadingg';

const HomeLay = () => {

    let { state } = useNavigation()

    return (
        <div>
            <header>
                <NameDate></NameDate>
                
                <section className='w-11/12 mx-auto my-3'>
                    <BreakingNew></BreakingNew>
                </section>

                <nav className=" w-11/12 mx-auto my-3 ">
                    <NavBar></NavBar>
                </nav>

            </header>

            <main className='w-11/12 mx-auto my-3 gap-5 grid grid-cols-12'>

                <aside className='col-span-3 sticky top-2 h-fit'>
                    <LeftAside></LeftAside>
                </aside>

                <section className="main col-span-6">
                    {state == "loading" ? <Loadingg></Loadingg> : <Outlet></Outlet>}

                </section>

                <aside className='col-span-3 sticky top-2 h-fit'>
                    <RightAside></RightAside>
                </aside>

            </main>

        </div>
    );
};

export default HomeLay;
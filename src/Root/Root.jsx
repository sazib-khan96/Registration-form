import React from 'react';
import Navbar from '../Components/Navbar/Navbar';
import { Outlet } from 'react-router';

const Root = () => {
    return (
        <div className='bg-[#F2F3F5] mx-auto'>
            <Navbar></Navbar>
            <main>
                <Outlet></Outlet>
            </main>
        </div>
    );
};

export default Root;
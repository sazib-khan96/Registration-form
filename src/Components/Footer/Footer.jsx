import React from 'react';
import logos from '../../assets/vite.svg'

const Footer = () => {
    return (
        <div className='bg-[#16191F] py-10'>
            <div className='parent max-w-7xl px-5 py-8 mx-auto border text-white grid gap-5 grid-cols-4'>
                <div className='space-y-3'>
                   <img src={logos} alt="" />
                   <p >Lorem ipsum dolor sit amet consectetur adipisicing elit. Explicabo, excepturi.</p>
                </div>
                <div>
                    <h3 className='text-2xl'>Quick Links</h3>
                    <ul>
                        <li>Home</li>
                        <li>Home</li>
                        <li>Home</li>
                        <li>Home</li>
                        <li>Home</li>
                    </ul>
                </div>
                <div>
                    <h3 className='text-2xl'>Get Helps</h3>
                    <ul>
                        <li>Help Center</li>
                        <li>Shipping Abd Delivery</li>
                        <li>Payments</li>
                        <li>Return</li>
                    </ul>
                </div>
                <div>
                    <h3 className='text-2xl'>For Buyers</h3>
                    <ul>
                        <li>How to Order</li>
                        <li>Browes Categoris</li>
                        <li>My Account</li>
                    </ul>
                </div>
             
            </div>
            <p className='text-white'>Copy write by Sazib khan</p>
        </div>
    );
};

export default Footer;
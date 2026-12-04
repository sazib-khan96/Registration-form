import React, { use } from 'react';
import { NavLink } from 'react-router';



const Navbar = () => {

    return (
       <nav className='p-3 bg-gray-100 flex justify-between items-center'>
        <ul className='flex gap-5 justify-center items-center'>
            <li><NavLink to='/'>Home</NavLink></li>
            <li><NavLink to='/regester'>Registration</NavLink></li>
            <li><NavLink to='/Login'>Login</NavLink></li>
            <li><NavLink to='/products'>Products</NavLink></li>
            
        </ul>
        <div>
          <button>Help!</button>
        </div>
       </nav>
    );
};

export default Navbar;
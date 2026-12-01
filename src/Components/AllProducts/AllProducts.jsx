import React from 'react';
import { Link } from 'react-router';

const AllProducts = ({product}) => {
  
    return (
      
        <div className='gap-5 mt-5 border-none md:border-gray-200 border px-5 py-8 rounded-2xl shadow-2xl'>
            <img src={product.thumbnail} alt="" />
            <h1>{product.title}</h1>
            <Link to={`products/${product.id}`}>
            <button className='border border-gray-100 px-8 py-3 shadow-2xl bg-amber-300 mt-5 rounded'>Buy Now!</button>
            </Link>
        </div>
    
    );
};

export default AllProducts;
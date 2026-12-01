import React from 'react';
import { useLoaderData } from 'react-router';
import AllProducts from '../../Components/AllProducts/AllProducts';

const Products = () => {
    const product = useLoaderData()
    const products = product.products
    console.log(products)
    return (
        <div>
            <h1>Products page</h1>
            <form>
                <input type="search" placeholder='Search Your Product here' className='w-full border border-gray-100 p-3 my-8 bg-gray-50'/>
            </form>
            <div className='px-2 md:grid grid-cols-3 gap-5 '>
                {
                    products.map(product => <AllProducts product={product}></AllProducts> )
                }
            </div>
        </div>
    );
};

export default Products;
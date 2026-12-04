import React from 'react';
import { useLoaderData } from 'react-router';

const SingalProduct = () => {
    const products = useLoaderData()
    console.log(products)
   
    return (
        <div>
            
        </div>
    );
};

export default SingalProduct;
import React from 'react';
import { useLoaderData } from 'react-router';

const SingalProduct = () => {
    const data = useLoaderData()
    const singProduct = data.products
    return (
        <div>
            <h1>{}</h1>
        </div>
    );
};

export default SingalProduct;
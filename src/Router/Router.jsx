import React from 'react';
import { createBrowserRouter } from 'react-router';
import Root from '../Root/Root';
import Registration from '../Pages/Registration/Registration';
import Login from '../Pages/Login/Login';
import Home from '../Pages/Home/Home';
import Products from '../Pages/Products/Products';
import SingalProduct from '../Components/SingalProduct/SingalProduct';



const Router = createBrowserRouter([
    {
        path: '/',
        Component: Root,
        children: [
            {
                path:'regester',
                Component: Registration
            },
            {
                path: 'login',
                Component:Login
            },
            {
                path: '/',
                Component: Home
            },
            {
                path: 'products',
                loader : () => fetch('https://dummyjson.com/products'),
                Component: Products
            },
            {
                path: 'productDetails/:id',
                loader : ({params}) => fetch(`https://dummyjson.com/products/${params.id}`),
                Component:SingalProduct
            }
        ]
    }
])


export default Router;
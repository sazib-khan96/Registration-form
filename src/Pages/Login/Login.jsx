import React, { useState } from "react";
import { TrendingUp } from "lucide-react";
import { GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { auth } from './../../Firebase/Firebase.init';
import { Link } from "react-router";

const googleProvider = new GoogleAuthProvider()

const Login = () => {
  const [success,setSuccess] = useState('')
  const [error, setError] = useState('')
  const [users, setUsers] = useState(false)

  const googleRegesterHandle = (e) => {
    signInWithPopup(auth, googleProvider)
    .then(result => {
      const user = result.user
      console.log(user.displayName)
      setUsers(user.displayName)
     setSuccess('Your Regestration Hasbeen Successfully')

    })
    .catch(error => {
      console.log(error.message)
      setError('Please try again!')
    }) 
    
  }

  const googleSignOut =() =>{
    signOut(auth)
    .then( () => {
      console.log('signout')
      setUsers(false)
    })
    .catch( (errpr) => {
      console.log(error)
    })
  }

  return (
    <div className="py-12 w-6/10 mx-auto">
      <div className="parent flex items-center justify-between gap-6 rounded-3xl w-8/10 shadow-2xl mx-auto relative mt-8">
        <div className=" bg-amber-400 p-8 rounded-l-3xl flex-1 h-100">
          <h1 className="text-3xl font-bold text-white">
            Global wholesale, made simple
          </h1>
          <p>
            No password to remember. Enter your mobile or email, and we'll send
            a code.
          </p>
          <div className="absolute bottom-3 left-8">
            <ul className="flex flex-col gap-2 items-center justify-center">
              <li className="flex gap-2"><span className="p-1 rounded-4xl text-white bg-amber-200"><TrendingUp/></span>Escrow buyer protection</li>
              <li className="flex gap-2"><span className="p-1 rounded-4xl text-white bg-amber-200"><TrendingUp/></span>Escrow buyer protection</li>
              <li className="flex gap-2"><span className="p-1 rounded-4xl text-white bg-amber-200"><TrendingUp/></span>Escrow buyer protection</li>
              
            </ul>
          </div>
        </div>
        <div className="flex-1 px-5">
          
          <div className="flex gap-5">
            <p className="text-green-400 ">{success}</p>
          <p className="font-bold">{users}</p>
          </div>
          <form onSubmit={''}>
            
            <input
              type="text"
              name="name"
              placeholder="Enter Your Name"
              className="block bg-white p-2 w-100 rounded mt-2"
            />
            <br />
            
            <input
              type="email"
              name="email"
              placeholder="Enter Your Email"
              className="block bg-white p-2 w-100 rounded mt-2"
            />
            <br />
            
            <input
              type="password"
              name="password"
              placeholder="Enter Your Password"
              className="block bg-white p-2 w-100 rounded mt-2"
            />
            <br />
            <input
              type="submit"
              value="Submit"
              className="bg-amber-500 px-6 py-2 text-white font-bold rounded shadow-2xl"
            />
           
          </form>
          <div className="mt-5 flex gap-5">
            

            {
              users ?  <button onClick={googleSignOut} className="border px-5 p-2 border-amber-400 rounded">Sign Out</button> 
              :  <button onClick={googleRegesterHandle} className="border px-5 p-2 border-amber-400 rounded">Sign In With Google</button>
            }
           {
              users? <Link to="/"></Link> : ""
            }
            
             
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

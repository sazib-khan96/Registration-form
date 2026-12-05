import React from "react";
import { Link } from "react-router";

const Registration = () => {
  return (
    <div className="w-8/12 mx-auto p-5 ">
      <div className="flex gap-5 items-center justify-between w-3xl mx-auto shadow-2xl rounded-2xl">
        <div className="flex-1">
          <h1 className="text-4xl text-center">Regestration Now!</h1>
        </div>
        <div className="flex-1 py-8 px-5">
          <form className="space-y-2">
            <input type="text" placeholder="Enter Your Name" className="p-3 w-full bg-white rounded-2xl border-0"/>
            <br />
            <input type="email" placeholder="Enter Your Email" className="p-3 w-full bg-white rounded-2xl border-0" />
            <br />
            <input type="password" placeholder="Enter Your Password" className="p-3 w-full bg-white rounded-2xl border-0" />
            <br />
            <input type="submit" value="Regestration" className="bg-amber-500 px-5 py-2 rounded-2xl mt-8 cursor-pointer hover:bg-amber-600 hover:text-white" />
          </form>
          <p className="mt-2">Allready have an account ? Please <Link to="/login" className="text-blue-500 underline">Login</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Registration;

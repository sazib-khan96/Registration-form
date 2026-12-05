import { createUserWithEmailAndPassword } from "firebase/auth";
import React, { useState } from "react";
import { Link } from "react-router";
import { auth } from "../../Firebase/Firebase.init";
import { Eye, EyeOff } from "lucide-react";

const Registration = () => {
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [passwordShow, setPasswordShow] = useState(false);

  const passwordAthentication = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    setSuccess("");

    createUserWithEmailAndPassword(auth, email, password)
      .then((result) => {
        const users = result.user;
        setSuccess("Regestration Successfull");
        e.target.reset();
      })
      .catch((error) => {
        setError(error);
      });
  };
  return (
    <div className="w-8/12 mx-auto p-5 ">
      <div className="flex gap-5 items-center justify-between w-3xl mx-auto shadow-2xl rounded-2xl">
        <div className="flex-1">
          <h1 className="text-4xl text-center">Regestration Now!</h1>
        </div>
        <div className="flex-1 py-8 px-5">
          <p className="text-green-500 mb-2">{success}</p>
          <p>{error}</p>
          <form onSubmit={passwordAthentication} className="space-y-2">
            {/* name field  */}
            <input
              type="text"
              placeholder="Enter Your Name"
              name="name"
              className="p-3 w-full bg-white rounded-2xl border-0"
            />
            <br />
            {/* email field  */}
            <input
              type="email"
              name="email"
              placeholder="Enter Your Email"
              className="p-3 w-full bg-white rounded-2xl border-0"
            />
            <br />
            {/* password field  */}
            <div className="relative">
              <input
                type={passwordShow ? "text" : "password"}
                name="password"
                placeholder="Enter Your Password"
                className="p-3 w-full bg-white rounded-2xl border-0"
              />

              <button className="absolute top-3 right-3"
                type="button"
                onClick={() => {
                  setPasswordShow(!passwordShow);
                }}
              >
                {passwordShow ? <EyeOff /> : <Eye />}
              </button>
            </div>
            <br />
            <input
              type="submit"
              value="Regestration"
              className="bg-amber-500 px-5 py-2 rounded-2xl mt-8 cursor-pointer hover:bg-amber-600 hover:text-white"
            />
          </form>
          <p className="mt-2">
            Allready have an account ? Please{" "}
            <Link to="/login" className="text-blue-500 underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Registration;

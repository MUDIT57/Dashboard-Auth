"use client";
import React, {useState } from "react";
import { signIn } from "next-auth/react";


export default function Login() {
  async function handleSubmit(e:React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    const result = await signIn("credentials", {
      username:username,
      password:password,
      redirect:true,
      callbackUrl:"/"
    });
    console.log(result);
  }

  const [username,setUsername]=useState<string>("");
  const [password,setPassword]=useState<string>("");

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h1 className="font-bold mb-20 text-xl">Enter details to login</h1>
      <div className="flex gap-8 flex-col">
        <div className="flex gap-4 items-center">
          <label>Enter Name</label>
          <input
            className=" border border-gray-400 rounded p-1 rouned-lg focus:outline-blue-400"
            placeholder="Enter Name"
            value={username}
            onChange={(e)=>setUsername(e.target.value)}
          />
        </div>
        <div className="flex gap-4 items-center">
          <label>Enter Password</label>
          <input
            type="password"
            value={password}
            className=" border border-gray-400 rounded p-1 rouned-lg focus:outline-blue-400"
            placeholder="Enter Password"
            onChange={(e)=>setPassword(e.target.value)}
          />
        </div>
      </div>
      <button onClick={(e)=>handleSubmit(e)} className="mt-5 bg-blue-800 text-white p-2 font-bold rounded-lg cursor-pointer">
        SignIn
      </button>
    </div>
  );
}

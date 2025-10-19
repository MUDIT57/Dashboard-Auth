"use client";
import React from "react";
import CreateNewLogin from "./createNewLogin/page";
import Header from "./header/page";
import { useAuth } from "@/hooks/useAuth";
import Dashboard from "./dashboard/page"

export default function Home() {
  const {isLoading,isLoggedIn}=useAuth();
  if(isLoading)
    return <div className="flex">Loading...</div>
  return (
    <div>
      {/* <Header isLoggedIn={isLoggedIn}/> */}
      {/* {!isLoggedIn && <CreateNewLogin/>}
      {isLoggedIn && <Dashboard/>} */}
      <Dashboard/>
    </div>
    
  );
}

"use client";
import { useEffect, useState } from "react";

export default function temp() {

  const [value,setValue]=useState<number>();

  async function fetchData(){
    const response=await fetch("api/demo").then((res)=>res.json()).then((res)=>res.value);
    setValue(response);
  }

  useEffect(()=>{
    fetchData();
    const timer=setInterval(()=>{fetchData();console.log("timer running")},1000);
    return ()=>clearInterval(timer);
  },[])

  return <div>
    {value}
    </div>;
}

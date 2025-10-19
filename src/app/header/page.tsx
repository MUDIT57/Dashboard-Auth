"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { signOut } from "next-auth/react";

export default function Header({isLoggedIn}:{isLoggedIn:boolean}) {
  const route = useRouter();
  return (
    <div className="p-4 bg-blue-600 w-full flex justify-between">
      <span className="text-white font-semibold text-xl">CommentStop</span>
      <button>
        {!isLoggedIn && (
          <button className="cursor-pointer text-md text-gray-700 font-semibold" onClick={() => route.push("/login")}>Login</button>
        )}
        {isLoggedIn && <button className="cursor-pointer text-md text-gray-700 font-semibold" onClick={() => signOut()}>SignOut</button>}
      </button>
    </div>
  );
}

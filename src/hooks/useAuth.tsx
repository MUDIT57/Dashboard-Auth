"use client";
import React from "react";
import { useSession } from "next-auth/react";

export function useAuth() {
  const { status } = useSession();
  const isLoading: boolean = status === "loading";
  const isLoggedIn: boolean = status === "authenticated";
  return { isLoading, isLoggedIn };
}

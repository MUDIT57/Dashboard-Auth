"use client";
import { SessionProvider } from "next-auth/react";
import store from "./store";
import { Provider as ReduxProvider } from "react-redux";

export default function Provider({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <ReduxProvider store={store}>{children}</ReduxProvider>
    </SessionProvider>
  );
}

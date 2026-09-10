"use client";

import { type ReactNode } from "react";
import { AuthProvider } from "./AuthContext";
import { CartProvider } from "./CartContext";
import { ClinicProvider } from "./ClinicContext";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <ClinicProvider>
        <CartProvider>{children}</CartProvider>
      </ClinicProvider>
    </AuthProvider>
  );
}

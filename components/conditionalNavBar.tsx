"use client";

import { usePathname } from "next/navigation";

export default function ConditionalNavbar({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const hideNavbar = [
    "/sign-in", 
    "/sign-up"
  ].includes(pathname);

  if (hideNavbar) {
    return null;
  }

  return <>{children}</>;
}

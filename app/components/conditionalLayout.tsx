"use client";

import { usePathname } from "next/navigation";
import { Navbar } from "@/app/navbar/page";


export default function ConditionalLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  const pathname = usePathname();

  const hideNavbar = pathname === "/admin/login";

  return (
    <>
      {!hideNavbar && <Navbar />}

      {children}

      {/* {!hideNavbar && <Footer />} */}
    </>
  );
}
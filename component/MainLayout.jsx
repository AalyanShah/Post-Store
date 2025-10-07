"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import { UserDataProvider } from "@/context/userData";
import { IsPostProvider } from "@/context/isPost";
import { IsPostContentProvider } from "@/context/userPost";

export default function MainLayout({ children }) {
  const pathname = usePathname();
  const noLayoutRoutes = ["/login", "/signUp"];
  const isLayoutPage = !noLayoutRoutes.includes(pathname);

  return (
    <IsPostContentProvider>
      <IsPostProvider>
        <UserDataProvider>
          {isLayoutPage ? (
            <div className="main-layout">
              <Navbar />
              {children}
            </div>
          ) : (
            <div className="no-layout p-10">{children}</div>
          )}
        </UserDataProvider>
      </IsPostProvider>
    </IsPostContentProvider>
  );
}

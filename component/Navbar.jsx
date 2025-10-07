"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser } from "@fortawesome/free-solid-svg-icons";
import { useIsPost } from "@/context/isPost";
import { useSelector, useDispatch } from "react-redux";
import { setUserData } from "@/redux/slice/userData";

export default function Navbar() {
  const userData = useSelector((state) => state.userData.user);
  const dispatch = useDispatch();

  const handleLogout = () => {
    try {
      if (typeof window !== "undefined") {
        sessionStorage.removeItem("user");
      }
      dispatch(setUserData(null));
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <nav className="flex justify-between py-5 px-10 bg-[#f5f5f5] items-center relative">
      <h3 className="text-5xl font-bold">Post</h3>

      {userData ? (
        <div className="relative group">
          <button
            className="flex items-center gap-1 cursor-pointer focus:outline-none"
          >
            <FontAwesomeIcon
              className="h-10 border rounded-full p-1"
              icon={faUser}
            />
            <span className="ml-2">{userData.name}</span>
          </button>

          <div className="absolute right-0 top-full bg-[#e5e5e5] rounded shadow-lg hidden group-hover:block z-10 w-[150px]">
            <button
              onClick={handleLogout}
              className="w-full px-4 py-2 hover:text-red-500"
            >
              Logout
            </button>
          </div>
        </div>
      ) : (
        <Link
          href="/login"
          className="p-4 border rounded bg-green-900 text-white"
        >
          Login
        </Link>
      )}
    </nav>
  );
}

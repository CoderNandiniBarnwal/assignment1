// Navbar.jsx
import React from "react";
import { FaSearch } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useUserContext } from "../context/UserContext";

function Navbar() {
  const { user, logoutUser } = useUserContext();

  function handleLogout() {
    logoutUser();
  }

  return (
    <>
      <div className="flex items-center justify-between w-full px-4 py-4 bg-white shadow-md">
        <div className="w-[20%] flex justify-start">
          <img src="logo.png" alt="logo" className="w-[140px]" />
        </div>

        {/* Search + User + Role-based Links */}
        <div className="flex items-center w-[80%] justify-end gap-4">
          <button className="hidden md:block">
            <FaSearch className="text-4xl" />
          </button>

          {!user?.role ? (
            <>
              <Link to="/login">
                <h2 className="font-bold text-xl md:text-2xl">Login</h2>
              </Link>
            </>
          ) : (
            <>
              {/* Role-based Dashboard Links */}
              {user.role === "USER" && (
                <Link to="/dashboard">
                  <h2 className="font-bold text-xl md:text-2xl ml-2">
                    User Dashboard
                  </h2>
                </Link>
              )}
              {user.role === "ADMIN" && (
                <Link to="/dashboard">
                  <h2 className="font-bold text-xl md:text-2xl ml-2">
                    Admin Dashboard
                  </h2>
                </Link>
              )}

              {/* Logout Button */}
              <button onClick={handleLogout}>
                <h2 className="font-bold text-xl md:text-2xl ml-2">Logout</h2>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Banner Section */}
      <div className="relative w-full">
        <img
          src="banner.jpg"
          alt="banner"
          className="w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 flex justify-center md:justify-end items-center px-4 md:px-10">
          <div className="w-full md:w-1/2 text-center md:text-right">
            <span className="bg-orange-600 px-3 py-1 text-sm sm:text-base md:text-2xl font-semibold mb-2 inline-block">
              Best Prices
            </span>
            <h1 className="font-extrabold text-3xl sm:text-4xl md:text-6xl leading-snug">
              Incredible Prices on All Your Favorite Items
            </h1>
            <p className="text-sm sm:text-lg md:text-3xl font-bold text-gray-400 mt-2">
              Get more for less on selected brands
            </p>
            <button className="mt-4 md:mt-6 bg-orange-600 px-4 py-2 sm:px-6 sm:py-3 md:px-4 md:py-2 font-bold text-lg sm:text-xl md:text-2xl rounded-2xl">
              Shop Now
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;

import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token"); // remove JWT
    navigate("/"); // redirect to home
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link to={"/"} className="flex items-center space-x-3">
          {/* Logo placeholder */}
          <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-lg select-none">
            A
          </div>
          <span className="text-xl font-bold text-indigo-700 select-none">
            Agents & CSV
          </span>
        </Link>

        <div className="flex items-center space-x-4">
          {localStorage.getItem("token") ? (
            <>
              <Link
                to="/dashboard"
                className="inline-block bg-green-600 text-white px-5 py-2 rounded-lg font-semibold shadow-md hover:bg-green-700 transition"
              >
                Dashboard
              </Link>
              <button
                onClick={handleLogout}
                className="inline-block bg-red-600 text-white px-5 py-2 rounded-lg font-semibold shadow-md hover:bg-red-700 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="inline-block bg-indigo-600 text-white px-5 py-2 rounded-lg font-semibold shadow-md hover:bg-indigo-700 transition"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

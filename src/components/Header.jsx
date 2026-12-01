import React, { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Header = () => {
  const { user, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header className="bg-blue-600 text-white shadow-md">
      <nav className="flex items-center justify-between px-6 py-4">
        <Link to="/" className="text-2xl font-bold tracking-wide">
          TaskFlow
        </Link>

        <div className="flex items-center gap-5">
          {user ? (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 rounded-full bg-blue-700 px-4 py-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white font-bold text-blue-600">
                  {user.username.charAt(0).toUpperCase()}
                </div>

                <span className="font-medium">Welcome, {user.username}</span>
              </div>

              <button
                onClick={handleLogout}
                className="rounded-lg border border-white px-4 py-2 font-medium transition hover:bg-white hover:text-blue-600"
              >
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link to="/login" className="font-medium hover:text-blue-200">
                Login
              </Link>

              <Link
                to="/signup"
                className="rounded-lg bg-white px-4 py-2 font-semibold text-blue-600 transition hover:bg-blue-100"
              >
                Sign Up
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;

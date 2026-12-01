import axios from "axios";
import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Signup = () => {
  const [username, setUserName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [cnfPassword, setcnfPassword] = useState("");

  const { setUser } = useContext(AuthContext);

  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();

    if (username.trim() === "") {
      return alert("please provide your name");
    }

    if (email.trim() === "") {
      return alert("please provide your email");
    }

    if (password.trim() === "") {
      return alert("please provide your password");
    }

    if (password.length < 8) {
      return alert("your password must contain 8 characters");
    }

    if (password !== cnfPassword) {
      return alert("password doesn't match");
    }

    axios
      .get("http://https://taskmanagement-661z.onrender.com//users")
      .then((res) => {
        const existingUser = res.data.find(
          (user) =>
            user.email.toLowerCase() === email.trim().toLowerCase() ||
            user.username.toLowerCase() === username.trim().toLowerCase(),
        );

        if (existingUser) {
          if (existingUser.email.toLowerCase() === email.trim().toLowerCase()) {
            return alert("email already registered");
          }

          if (
            existingUser.username.toLowerCase() ===
            username.trim().toLowerCase()
          ) {
            return alert("username already taken ");
          }
        }

        const newUsers = {
          username: username.trim(),
          password: password,
          email: email.trim(),
        };

        axios
          .post(
            "http://https://taskmanagement-661z.onrender.com//users",
            newUsers,
          )
          .then((res) => {
            console.log(res.data);
            alert("Signup successful!");

            setUserName("");
            setEmail("");
            setPassword("");
            setcnfPassword("");
            setUser(null);
            navigate("/login");
          })
          .catch((err) => {
            console.log(err);
          });
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <form
        className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg flex flex-col gap-4"
        onSubmit={handleSignup}
      >
        <h2 className="text-2xl font-bold text-center text-gray-800">
          Create Account
        </h2>

        <input
          value={username}
          onChange={(e) => setUserName(e.target.value)}
          type="text"
          name="username"
          placeholder="Enter the username"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />

        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          name="email"
          placeholder="Enter your email"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />

        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          name="password"
          placeholder="Enter the password"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />

        <input
          value={cnfPassword}
          onChange={(e) => setcnfPassword(e.target.value)}
          type="password"
          name="cnf-password"
          placeholder="Confirm the password"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />

        <button
          type="submit"
          className="w-full py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
        >
          Signup
        </button>

        <p className="text-sm text-center text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 hover:underline">
            login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Signup;

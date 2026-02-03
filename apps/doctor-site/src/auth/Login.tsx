import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiLock } from "react-icons/fi";
import loginIllustration from "../assets/login.svg"; // import illustration
import api from "../api/axios";
import { useAuthContext } from "../hooks/useAuthContext";
const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { dispatch } = useAuthContext();
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }
    const response = await api.post(
      "/auth/login/doctor",
      { email, password }
    );
    localStorage.setItem("user", JSON.stringify(response.data));
    dispatch({ type: "LOGIN", payload: response.data });
    console.log("Logging in with:", { email, password });
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-white via-blue-50 to-white">
      <div className="bg-white rounded-2xl shadow-lg flex flex-col md:flex-row w-full max-w-4xl">
        {/* Left side illustration */}
        <div className="md:w-1/2 p-8 flex items-center justify-center">
          <img
            src={loginIllustration}
            alt="Login Illustration"
            className="w-80 h-auto"
          />
        </div>

        {/* Right side form */}
        <div className="md:w-1/2 p-8 flex flex-col justify-center">
          <h2 className="text-3xl font-bold mb-4 text-center text-black">
            Welcome <span className="text-blue-600">Back!</span>
          </h2>
          {error && (
            <div className="mb-4 text-red-500 text-sm text-center">{error}</div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block text-gray-700 font-semibold mb-1"
              >
                Email Address
              </label>
              <div className="relative">
                <input
                  type="email"
                  id="email"
                  placeholder="example@gmail.com"
                  className="w-full p-3 pl-10 border border-gray-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-gray-400"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <FiLock className="absolute left-3 top-3.5 text-gray-400" />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label
                htmlFor="password"
                className="block text-gray-700 font-semibold mb-1"
              >
                Enter Password
              </label>
              <div className="relative">
                <input
                  type="password"
                  id="password"
                  placeholder="Your Password"
                  className="w-full p-3 pl-10 border border-gray-300 rounded-xl  bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-gray-400"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <FiLock className="absolute left-3 top-3.5 text-gray-400" />
              </div>
            </div>

            {/* Forgot Password */}
            <div className="text-right">
              <button
                type="button"
                className="text-blue-600 text-sm hover:underline"
                onClick={() => navigate("/forgot-password")}
              >
                Forgot Password?
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-3xl hover:bg-blue-700 transition duration-300"
            >
              Log In
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;

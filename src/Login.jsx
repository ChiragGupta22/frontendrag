import { Link, useNavigate } from "react-router-dom";
import React, { useState } from "react";
import { getMe, loginUser } from "./services/authService";
import { useAuth } from "../src/context/AuthContext";
const Login = () => {
  const { getUser } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await loginUser({
        email: formData.email,
        password: formData.password,
      });

      await getUser();
      alert(res.data.message);

      navigate("/chat");
    } catch (err) {
      alert(err.response?.data?.detail || "Login Failed failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-slate-100 to-purple-100 px-4 py-10">
      <div className="w-full max-w-md bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-6 sm:p-8">
        <div className="flex justify-center">
          <div className="w-20 h-20 rounded-full bg-indigo-600 flex items-center justify-center text-white text-2xl font-bold">
            Login
          </div>
        </div>

        <h1 className="text-3xl font-bold text-center text-slate-800 mt-4">
          Welcome Back
        </h1>

        <p className="text-center text-slate-500 text-sm mt-2 mb-6">
          Login to your account
        </p>

        {/* Form */}
        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email Address"
            className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <input
            type="password"
            placeholder="Password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition"
          >
            Login
          </button>
        </form>

        <p className="text-center text-slate-500 text-sm mt-6">
          Don't have an account?
          <span className="text-indigo-600 font-medium cursor-pointer hover:underline ml-1">
            <Link to="/">Register</Link>
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;

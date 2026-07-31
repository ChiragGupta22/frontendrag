import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "./services/authService";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      return alert("Passwords do not match");
    }

    try {
      const res = await registerUser({
        username: formData.name,
        email: formData.email,
        password: formData.password,
      });

      alert(res.data.message);
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.detail || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-slate-100 to-purple-100 px-4 py-10">
      <div className="w-full max-w-md bg-white/80 backdrop-blur-lg rounded-3xl shadow-xl p-6 sm:p-8">
        <div className="text-center mb-6">
          <div className="w-25 h-25 mx-auto rounded-full bg-indigo-600 flex items-center justify-center text-white text-2xl font-bold">
            Register
          </div>

          <h1 className="text-3xl font-bold text-slate-800 mt-4">Register</h1>

          <p className="text-slate-500 text-sm mt-2">
            Create your account to continue
          </p>
        </div>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Full Name"
            className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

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
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password"
            className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            placeholder="Confirm Password"
            className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition"
          >
            Create Account
          </button>
        </form>

        <p className="text-center text-slate-500 text-sm mt-6">
          Already have an account?
          <span className="text-indigo-600 font-medium cursor-pointer hover:underline ml-1">
            <Link
              to="/Login"
              className="ml-1 text-indigo-600 font-medium hover:underline"
            >
              Login
            </Link>
          </span>
        </p>
      </div>
    </div>
  );
};

export default Register;

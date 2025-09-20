import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    role: "",
  });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  // Validate form fields (stub)
  const validate = () => {
    const newErrors = {};
    if (!form.username.trim()) newErrors.username = "Username is required.";
    if (!form.email.trim()) newErrors.email = "Email is required.";
    if (!form.password.trim()) newErrors.password = "Password is required.";
    if (!form.role.trim())
      newErrors.role = "Role is required (admin or agent).";
    else if (!["admin", "agent"].includes(form.role.toLowerCase()))
      newErrors.role = "Role must be 'admin' or 'agent'.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) {
      console.log(errors);
      return;}
    try {
      console.log("Submitting form:", form);
      console.log("Backend URL:", import.meta.env.VITE_BACKEND_URL);  
      const res = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/auth/signup`, {
        username: form.username,
        email: form.email,
        password: form.password,
        role: form.role,
      });
      localStorage.setItem("token", res.data.token);
      setMessage("Signup successful!");
      console.log("Navigating to /dashboard");
      navigate("/dashboard");
    } catch (err) {
      console.log("Signup error:", err);
      setMessage(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-tr from-purple-700 via-indigo-700 to-blue-700 px-4">
      <div className="w-full max-w-md bg-white bg-opacity-90 backdrop-blur-md rounded-3xl shadow-2xl p-10">
        <h2 className="text-4xl font-extrabold mb-8 text-center text-gradient bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
          Create Account
        </h2>
        <form onSubmit={handleSubmit} className="space-y-7" noValidate>
          <div>
            <label
              htmlFor="username"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Username
            </label>
            <input
              id="username"
              name="username"
              type="text"
              placeholder="Your username"
              value={form.username}
              onChange={handleChange}
              className={`w-full px-5 py-3 border rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-indigo-400 focus:border-indigo-500 transition ${errors.username ? "border-red-500" : "border-gray-300"
                }`}
              aria-invalid={errors.username ? "true" : "false"}
              aria-describedby={errors.username ? "username-error" : undefined}
              autoComplete="username"
            />
            {errors.username && (
              <p
                id="username-error"
                className="mt-1 text-sm text-red-600 font-medium"
                role="alert"
              >
                {errors.username}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={handleChange}
              className={`w-full px-5 py-3 border rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-indigo-400 focus:border-indigo-500 transition ${errors.email ? "border-red-500" : "border-gray-300"
                }`}
              aria-invalid={errors.email ? "true" : "false"}
              aria-describedby={errors.email ? "email-error" : undefined}
              autoComplete="email"
            />
            {errors.email && (
              <p
                id="email-error"
                className="mt-1 text-sm text-red-600 font-medium"
                role="alert"
              >
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              value={form.password}
              onChange={handleChange}
              className={`w-full px-5 py-3 border rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-indigo-400 focus:border-indigo-500 transition ${errors.password ? "border-red-500" : "border-gray-300"
                }`}
              aria-invalid={errors.password ? "true" : "false"}
              aria-describedby={errors.password ? "password-error" : undefined}
              autoComplete="new-password"
            />
            {errors.password && (
              <p
                id="password-error"
                className="mt-1 text-sm text-red-600 font-medium"
                role="alert"
              >
                {errors.password}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="role"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Role
            </label>
            <input
              id="role"
              name="role"
              type="text"
              placeholder="admin or agent"
              value={form.role}
              onChange={handleChange}
              className={`w-full px-5 py-3 border rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-4 focus:ring-indigo-400 focus:border-indigo-500 transition ${errors.role ? "border-red-500" : "border-gray-300"
                }`}
              aria-invalid={errors.role ? "true" : "false"}
              aria-describedby={errors.role ? "role-error" : undefined}
              autoComplete="off"
            />
            {errors.role && (
              <p
                id="role-error"
                className="mt-1 text-sm text-red-600 font-medium"
                role="alert"
              >
                {errors.role}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white py-3 rounded-xl text-lg font-semibold shadow-lg hover:scale-105 transform transition duration-300"
          >
            Signup
          </button>
        </form>
        {message && (
          <p className="mt-8 text-center text-green-600 font-semibold text-lg">
            {message}
          </p>
        )}
      </div>
    </div>
  );
}

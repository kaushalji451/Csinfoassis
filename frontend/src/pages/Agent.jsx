import React, { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext"; 
import { useNavigate } from "react-router-dom";

const AgentsPage = () => {
  const [agents, setAgents] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { user, loading: authLoading } = useAuth(); // from context
  const navigate = useNavigate();

  // Redirect if not logged in
  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/"); // redirect to home if not authenticated
    }
  }, [user, authLoading, navigate]);

  // Fetch all agents
  const fetchAgents = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/agents`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAgents(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch agents");
    }
  };

  useEffect(() => {
    if (user) {
      fetchAgents();
    }
  }, [user]);

  // Handle form input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const token = localStorage.getItem("token");
      await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/agents`, formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setFormData({ name: "", email: "", phone: "", password: "" });
      fetchAgents(); // refresh agents list
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to add agent");
    } finally {
      setLoading(false);
    }
  };

  // Color palette for cards
  const cardColors = [
    "bg-pink-100 text-pink-800",
    "bg-yellow-100 text-yellow-800",
    "bg-green-100 text-green-800",
    "bg-blue-100 text-blue-800",
    "bg-purple-100 text-purple-800",
    "bg-indigo-100 text-indigo-800",
    "bg-teal-100 text-teal-800",
    "bg-orange-100 text-orange-800",
  ];

  if (authLoading) {
    return <p className="text-center mt-10">Checking authentication...</p>;
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl text-center font-extrabold mb-8 text-gray-900">
        Agents Management
      </h1>

      {/* Add Agent Form */}
      <form
        onSubmit={handleSubmit}
        className="mb-10 bg-white rounded-2xl shadow-lg p-8 max-w-md mx-auto"
        noValidate
      >
        <h2 className="text-2xl font-semibold mb-6 text-gray-800">
          Add New Agent
        </h2>
        {error && (
          <p className="text-red-600 mb-4 font-medium text-center">{error}</p>
        )}
        <div className="space-y-5">
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full border border-pink-400 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-500 transition"
            disabled={loading}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full border border-yellow-400 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-yellow-500 transition"
            disabled={loading}
          />
          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full border border-green-400 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-500 transition"
            disabled={loading}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full border border-blue-400 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-500 transition"
            disabled={loading}
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className={`mt-6 w-full rounded-xl py-3 font-semibold text-white shadow-lg transition-transform duration-200 ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-pink-600 hover:bg-pink-700 active:scale-95"
          }`}
        >
          {loading ? "Adding..." : "Add Agent"}
        </button>
      </form>

      {/* Agents Grid */}
      <section>
        {agents.length === 0 ? (
          <p className="text-center text-gray-500">No agents found.</p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {agents.map((agent, idx) => {
              const colorClass = cardColors[idx % cardColors.length];
              return (
                <div
                  key={agent._id}
                  className={`${colorClass} rounded-2xl shadow-md p-6 flex flex-col justify-between hover:shadow-xl transition-shadow duration-300`}
                >
                  <div>
                    <h3 className="text-xl font-semibold mb-2 truncate">
                      {agent.name}
                    </h3>
                    <p className="mb-1 truncate" title={agent.email}>
                      <span className="font-medium">Email:</span> {agent.email}
                    </p>
                    <p className="mb-1 truncate" title={agent.phone}>
                      <span className="font-medium">Phone:</span> {agent.phone}
                    </p>
                  </div>
                  <p className="mt-4 text-sm opacity-75">
                    Created:{" "}
                    {new Date(agent.createdAt).toLocaleString(undefined, {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};

export default AgentsPage;

import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const CSVUploadPage = () => {
  const [file, setFile] = useState(null);
  const [agents, setAgents] = useState([]);
  const [tasks, setTasks] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [dragActive, setDragActive] = useState(false);

  const token = localStorage.getItem("token");
  const fileInputRef = useRef(null);


  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  // Redirect if not logged in
  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/");
    }
  }, [user, authLoading, navigate]);

  // Fetch agents on mount
  const fetchAgents = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/agents`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAgents(res.data);
      // Fetch tasks for all agents
      res.data.forEach((agent) => fetchTasks(agent._id));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchAgents();
  }, []);

  // Fetch tasks for a single agent
  const fetchTasks = async (agentId) => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_BACKEND_URL}/api/tasks/${agentId}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setTasks((prev) => ({ ...prev, [agentId]: res.data }));
    } catch (err) {
      console.error(err);
    }
  };

  // Drag & drop handlers
  const handleDrop = (e) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setDragActive(false);
  };

  // Handle file select via input
  const handleFileSelect = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  // Upload handler
  const handleUpload = async () => {
    if (!file) return alert("Please select a file!");
    setLoading(true);
    setMessage("");

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/tasks/upload`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setMessage(res.data.message);
      // Refresh tasks for all agents
      agents.forEach((agent) => fetchTasks(agent._id));
    } catch (err) {
      console.error(err);
      setMessage(err.response?.data?.message || "Upload failed");
    } finally {
      setLoading(false);
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8 text-center text-gray-900">Upload CSV / Excel</h1>

      {/* Drag & Drop Upload Card */}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => fileInputRef.current?.click()}
        className={`mb-6 cursor-pointer max-w-xl mx-auto rounded-3xl border-4 border-dashed p-12 flex flex-col items-center justify-center text-center transition-shadow duration-300 shadow-lg ${dragActive
            ? "border-indigo-500 shadow-indigo-400"
            : "border-gray-300 shadow-gray-200 hover:shadow-indigo-300"
          } bg-white`}
        aria-label="File Upload Dropzone"
      >
        <svg
          className="w-16 h-16 mb-4 text-indigo-500"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          viewBox="0 0 24 24"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 15a4 4 0 004 4h10a4 4 0 100-8h-1m-4-4v8m0 0l-3-3m3 3l3-3"
          />
        </svg>
        {file ? (
          <p className="text-lg font-semibold text-gray-700">{file.name}</p>
        ) : (
          <>
            <p className="text-lg font-semibold text-gray-700 mb-2">
              Drag & drop your CSV/XLSX file here
            </p>
            <p className="text-sm text-gray-500">or click to select a file</p>
          </>
        )}
        <input
          type="file"
          accept=".csv, .xlsx, .xls"
          onChange={handleFileSelect}
          ref={fileInputRef}
          className="hidden"
          aria-hidden="true"
        />
      </div>

      {/* Upload Button */}
      <div className="max-w-xl mx-auto mb-10">
        <button
          onClick={handleUpload}
          disabled={loading || !file}
          className={`w-full rounded-xl py-3 font-semibold text-white shadow-lg transition-transform duration-200 ${loading || !file
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-indigo-600 hover:bg-indigo-700 active:scale-95"
            }`}
          aria-busy={loading}
        >
          {loading ? "Uploading..." : "Upload & Distribute"}
        </button>
        {message && (
          <p
            className={`mt-4 text-center font-medium ${message.toLowerCase().includes("failed")
                ? "text-red-600"
                : "text-green-600"
              }`}
            role="alert"
          >
            {message}
          </p>
        )}
      </div>

      {/* Tasks per Agent Grid */}
      <section className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
        {agents.map((agent) => (
          <article
            key={agent._id}
            className="bg-white rounded-3xl shadow-lg p-6 flex flex-col hover:shadow-2xl transition-shadow duration-300"
            tabIndex={0}
            aria-label={`Agent ${agent.name} with email ${agent.email}`}
          >
            <header className="mb-4">
              <h2 className="text-2xl font-semibold text-indigo-700 truncate">
                {agent.name}
              </h2>
              <p className="text-gray-600 truncate">{agent.email}</p>
            </header>

            <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
              {(tasks[agent._id] || []).map((task) => (
                <div
                  key={task._id}
                  className="bg-indigo-50 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow duration-200 cursor-default"
                  tabIndex={-1}
                  aria-label={`Task for ${task.firstName}, phone ${task.phone}`}
                >
                  <p className="font-semibold text-indigo-900 truncate" title={task.firstName}>
                    {task.firstName}
                  </p>
                  <p className="text-indigo-700 text-sm truncate" title={task.phone}>
                    {task.phone}
                  </p>
                  <p
                    className="text-indigo-600 text-sm mt-1 truncate"
                    title={task.notes}
                  >
                    {task.notes || "No notes"}
                  </p>
                </div>
              ))}
              {(!tasks[agent._id] || tasks[agent._id].length === 0) && (
                <p className="text-gray-400 italic col-span-full text-center">
                  No tasks assigned
                </p>
              )}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
};

export default CSVUploadPage;

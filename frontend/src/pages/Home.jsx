import React from "react";
import {Link} from "react-router-dom"

export default function Home() {
  const features = [
    {
      title: "Manage Agents",
      description:
        "Easily add, edit, and organize your agents to keep your team efficient.",
      icon: (
        <svg
          className="w-12 h-12 text-indigo-600"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87M12 12a4 4 0 100-8 4 4 0 000 8z"
          />
        </svg>
      ),
    },
    {
      title: "Upload CSV",
      description:
        "Upload your CSV or Excel files with ease to distribute tasks automatically.",
      icon: (
        <svg
          className="w-12 h-12 text-indigo-600"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M12 12v8m0-8l-4 4m4-4l4 4M12 4v8"
          />
        </svg>
      ),
    },
    {
      title: "Distribute Tasks",
      description:
        "Automatically assign tasks to agents based on your uploaded data.",
      icon: (
        <svg
          className="w-12 h-12 text-indigo-600"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8 17l4 4 4-4m0-10l-4-4-4 4m8 4H4m16 0h-4"
          />
        </svg>
      ),
    },
    {
      title: "Track Progress",
      description:
        "Monitor task completion and agent performance with real-time updates.",
      icon: (
        <svg
          className="w-12 h-12 text-indigo-600"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
          aria-hidden="true"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 17v-6a2 2 0 012-2h2a2 2 0 012 2v6m-6 0h6"
          />
        </svg>
      ),
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">

      {/* Hero Section */}
      <header className="flex-grow flex flex-col justify-center items-center text-center px-6 py-20 max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
          Simplify Your Agent Management & Task Distribution
        </h1>
        <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mb-10">
          Manage your agents, upload CSV files, distribute tasks automatically,
          and track progress — all in one powerful platform.
        </p>
       {localStorage.getItem("token") ?  <Link
          to="/dashboard"
          className="bg-indigo-600 text-white px-8 py-4 rounded-xl text-lg font-semibold shadow-lg hover:bg-indigo-700 transition"
        >
          Dashboard
        </Link> : <Link
          to="/login"
          className="bg-indigo-600 text-white px-8 py-4 rounded-xl text-lg font-semibold shadow-lg hover:bg-indigo-700 transition"
        >
          Login
        </Link>}
      </header>

      {/* Features Section */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Features
          </h2>
          <div className="grid gap-10 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
            {features.map(({ title, description, icon }) => (
              <div
                key={title}
                className="bg-indigo-50 rounded-3xl p-8 flex flex-col items-center text-center shadow-md hover:shadow-xl transition-shadow duration-300"
              >
                <div className="mb-6">{icon}</div>
                <h3 className="text-xl font-semibold text-indigo-900 mb-3">
                  {title}
                </h3>
                <p className="text-indigo-800 text-sm">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-indigo-700 text-indigo-100 py-6 mt-auto">
        <div className="container mx-auto px-6 text-center text-sm select-none">
          &copy; {new Date().getFullYear()} Agents & CSV Task Distribution. All
          rights reserved.
        </div>
      </footer>
    </div>
  );
}

import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [agents, setAgents] = useState([]);
  const [tasks, setTasks] = useState({});
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  // Fetch logged-in user
  useEffect(() => {
    if (!token) return navigate("/login");

    axios
      .get(`${import.meta.env.VITE_BACKEND_URL}/api/protected/me`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setUser(res.data.user))
      .catch(() => navigate("/login"));
  }, [navigate, token]);

  // Fetch all agents + their tasks
  const fetchAgents = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/agents`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAgents(res.data);

      // Fetch tasks for each agent
      res.data.forEach((agent) => fetchTasks(agent._id));
    } catch (err) {
      console.error(err);
      setError("Failed to fetch agents");
    }
  };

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

  useEffect(() => {
    if (token) fetchAgents();
  }, [token]);

  return (
    <div className="bg-gray-50 p-6">
      {/* Header */}
      <div className="bg-white shadow rounded-lg p-6 mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Dashboard</h2>
        {user ? (
          <p className="mt-2 text-gray-600">
            Welcome, <span className="font-semibold">{user.email}</span> (
            {user.role})
          </p>
        ) : (
          <p className="text-gray-500">Loading user info...</p>
        )}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-4 mb-6">
        <button
          onClick={() => navigate("/agents")}
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg shadow hover:bg-indigo-700 transition"
        >
          Add Agent
        </button>
        <button
          onClick={() => navigate("/upload")}
          className="bg-green-600 text-white px-6 py-3 rounded-lg shadow hover:bg-green-700 transition"
        >
          Upload CSV
        </button>
      </div>

      {/* Agents + Tasks */}
      <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
        {agents.map((agent) => (
          <article
            key={agent._id}
            className="bg-white rounded-3xl shadow-lg p-6 flex flex-col hover:shadow-2xl transition-shadow duration-300"
          >
            <header className="mb-4">
              <h2 className="text-xl font-semibold text-indigo-700 truncate">
                {agent.name}
              </h2>
              <p className="text-gray-600 truncate">{agent.email}</p>
            </header>

            <div className="grid gap-3 grid-cols-1 sm:grid-cols-2">
              {(tasks[agent._id] || []).map((task) => (
                <div
                  key={task._id}
                  className="bg-indigo-50 rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow duration-200 cursor-default"
                >
                  <p
                    className="font-semibold text-indigo-900 truncate"
                    title={task.firstName}
                  >
                    {task.firstName}
                  </p>
                  <p
                    className="text-indigo-700 text-sm truncate"
                    title={task.phone}
                  >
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
      </div>
    </div>
  );
}

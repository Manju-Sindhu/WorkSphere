
import { useState } from "react";
import { ClipboardList, Search, Eye } from "lucide-react";
import "./MyTasks.css";

function MyTasks() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedTask, setSelectedTask] = useState(null);

  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Create Login Page",
      project: "Website Development",
      priority: "High",
      deadline: "10 Jan 2027",
      status: "In Progress",
      description: "Develop a responsive login page with email and password validation.",
    },
    {
      id: 2,
      title: "Design Dashboard",
      project: "Website Development",
      priority: "Medium",
      deadline: "12 Jan 2027",
      status: "Pending",
      description: "Create the dashboard UI with cards, navigation and charts.",
    },
    {
      id: 3,
      title: "API Integration",
      project: "CRM System",
      priority: "High",
      deadline: "15 Jan 2027",
      status: "Completed",
      description: "Connect frontend pages with backend APIs.",
    },
    {
      id: 4,
      title: "Database Testing",
      project: "CRM System",
      priority: "Low",
      deadline: "18 Jan 2027",
      status: "Pending",
      description: "Test database operations and validate stored records.",
    },
  ]);

  const updateStatus = (id, status) => {
    setTasks((previous) =>
      previous.map((task) =>
        task.id === id ? { ...task, status } : task
      )
    );
  };

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.project.toLowerCase().includes(search.toLowerCase());

    const matchesFilter = filter === "All" || task.status === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="employee-tasks">
      <div className="employee-tasks-header">
        <div>
          <h2>My Tasks</h2>
          <p>View and manage your assigned tasks.</p>
        </div>
      </div>

      <div className="employee-task-stats">
        <div><span>Total Tasks</span><h3>{tasks.length}</h3></div>
        <div><span>Pending</span><h3>{tasks.filter(t => t.status === "Pending").length}</h3></div>
        <div><span>In Progress</span><h3>{tasks.filter(t => t.status === "In Progress").length}</h3></div>
        <div><span>Completed</span><h3>{tasks.filter(t => t.status === "Completed").length}</h3></div>
      </div>

      <div className="employee-task-toolbar">
        <div className="employee-task-search">
          <Search size={18} />
          <input
            placeholder="Search tasks or projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option>All</option>
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>
      </div>

      <div className="employee-task-table-wrap">
        <table className="employee-task-table">
          <thead>
            <tr>
              <th>Task</th>
              <th>Project</th>
              <th>Priority</th>
              <th>Deadline</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredTasks.map((task) => (
              <tr key={task.id}>
                <td>
                  <strong>{task.title}</strong>
                </td>
                <td>{task.project}</td>
                <td>
                  <span className={`task-priority ${task.priority.toLowerCase()}`}>
                    {task.priority}
                  </span>
                </td>
                <td>{task.deadline}</td>
                <td>
                  <select
                    className="task-status-select"
                    value={task.status}
                    onChange={(e) => updateStatus(task.id, e.target.value)}
                  >
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>
                </td>
                <td>
                  <button
                    className="task-view-btn"
                    onClick={() => setSelectedTask(task)}
                  >
                    <Eye size={16} /> View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredTasks.length === 0 && (
          <p className="employee-task-empty">No tasks found.</p>
        )}
      </div>

      {selectedTask && (
        <div className="employee-task-modal-overlay" onClick={() => setSelectedTask(null)}>
          <div className="employee-task-modal" onClick={(e) => e.stopPropagation()}>
            <button className="task-modal-close" onClick={() => setSelectedTask(null)}>×</button>
            <div className="task-modal-icon"><ClipboardList size={25} /></div>
            <h3>{selectedTask.title}</h3>
            <p><strong>Project:</strong> {selectedTask.project}</p>
            <p><strong>Priority:</strong> {selectedTask.priority}</p>
            <p><strong>Deadline:</strong> {selectedTask.deadline}</p>
            <p><strong>Description:</strong> {selectedTask.description}</p>
            <label>Update Status</label>
            <select
              value={selectedTask.status}
              onChange={(e) => {
                updateStatus(selectedTask.id, e.target.value);
                setSelectedTask({ ...selectedTask, status: e.target.value });
              }}
            >
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </div>
        </div>
      )}
    </div>
  );
}

export default MyTasks;

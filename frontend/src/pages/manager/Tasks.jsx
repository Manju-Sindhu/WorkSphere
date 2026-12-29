
import React, { useEffect, useMemo, useState } from "react";
import {
  Plus,
  Search,
  ListTodo,
  Clock3,
  CheckCircle2,
  AlertCircle,
  CalendarDays,
  Pencil,
  Trash2,
  X,
  Flag,
  FolderKanban,
} from "lucide-react";
import "./Tasks.css";

const initialTasks = [
  {
    id: 1,
    title: "Design Login Page",
    project: "WorkSphere Platform",
    assignee: "Rahul Sharma",
    priority: "High",
    status: "In Progress",
    dueDate: "2027-01-05",
    description: "Create a responsive login and registration interface.",
  },
  {
    id: 2,
    title: "Develop Dashboard API",
    project: "WorkSphere Platform",
    assignee: "Priya Verma",
    priority: "High",
    status: "To Do",
    dueDate: "2027-01-08",
    description: "Build APIs for dashboard statistics.",
  },
  {
    id: 3,
    title: "Attendance UI Design",
    project: "AI Attendance System",
    assignee: "Aman Kumar",
    priority: "Medium",
    status: "Completed",
    dueDate: "2027-01-02",
    description: "Design the attendance overview screen.",
  },
  {
    id: 4,
    title: "Employee Profile Module",
    project: "Employee Portal",
    assignee: "Neha Singh",
    priority: "Low",
    status: "In Progress",
    dueDate: "2027-01-12",
    description: "Develop employee profile and details page.",
  },
  {
    id: 5,
    title: "Prepare Analytics Report",
    project: "Analytics Dashboard",
    assignee: "Rohit Mehta",
    priority: "Medium",
    status: "To Do",
    dueDate: "2027-01-15",
    description: "Prepare project performance analytics.",
  },
];

const emptyForm = {
  title: "",
  project: "WorkSphere Platform",
  assignee: "",
  priority: "Medium",
  status: "To Do",
  dueDate: "",
  description: "",
};

function Tasks() {
  // Load tasks from LocalStorage
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem("worksphere_tasks");
      return savedTasks ? JSON.parse(savedTasks) : initialTasks;
    } catch (error) {
      console.error("Error loading tasks:", error);
      return initialTasks;
    }
  });

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  // Save tasks whenever tasks change
  useEffect(() => {
    localStorage.setItem("worksphere_tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Search and filters
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        task.title.toLowerCase().includes(searchText) ||
        task.project.toLowerCase().includes(searchText) ||
        task.assignee.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All" || task.status === statusFilter;

      const matchesPriority =
        priorityFilter === "All" || task.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [tasks, search, statusFilter, priorityFilter]);

  // Dashboard counts
  const todoCount = tasks.filter(
    (task) => task.status === "To Do"
  ).length;

  const progressCount = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const completedCount = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  // Open create modal
  const openCreateModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  // Open edit modal
  const openEditModal = (task) => {
    setEditingId(task.id);
    setForm({ ...task });
    setShowModal(true);
  };

  // Create or update task
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.assignee.trim()) {
      alert("Please enter task title and employee name.");
      return;
    }

    if (editingId !== null) {
      setTasks((current) =>
        current.map((task) =>
          task.id === editingId
            ? { ...form, id: editingId }
            : task
        )
      );
    } else {
      setTasks((current) => [
        { ...form, id: Date.now() },
        ...current,
      ]);
    }

    setShowModal(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  // Delete task
  const deleteTask = (id) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      setTasks((current) =>
        current.filter((task) => task.id !== id)
      );
    }
  };

  // Update task status
  const updateStatus = (id, status) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, status } : task
      )
    );
  };

  // Format date
  const formatDate = (date) => {
    if (!date) return "No deadline";

    return new Date(date + "T00:00:00").toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  return (
    <div className="tasks-page">

      {/* Page Header */}
      <div className="tasks-page-header">
        <div>
          <div className="tasks-breadcrumb">
            <FolderKanban size={15} />
            <span>Workspace</span>
            <span>/</span>
            <strong>Tasks</strong>
          </div>

          <h1>Tasks Management</h1>
          <p>Create, assign and track your team's daily tasks.</p>
        </div>

        <button
          className="task-create-btn"
          onClick={openCreateModal}
        >
          <Plus size={18} />
          Create New Task
        </button>
      </div>

      {/* Statistics */}
      <div className="task-stats-grid">

        <div className="task-stat-card">
          <div className="task-stat-icon task-total-icon">
            <ListTodo size={22} />
          </div>
          <div>
            <span>Total Tasks</span>
            <h2>{tasks.length}</h2>
          </div>
        </div>

        <div className="task-stat-card">
          <div className="task-stat-icon task-todo-icon">
            <Clock3 size={22} />
          </div>
          <div>
            <span>To Do</span>
            <h2>{todoCount}</h2>
          </div>
        </div>

        <div className="task-stat-card">
          <div className="task-stat-icon task-progress-icon">
            <AlertCircle size={22} />
          </div>
          <div>
            <span>In Progress</span>
            <h2>{progressCount}</h2>
          </div>
        </div>

        <div className="task-stat-card">
          <div className="task-stat-icon task-completed-icon">
            <CheckCircle2 size={22} />
          </div>
          <div>
            <span>Completed</span>
            <h2>{completedCount}</h2>
          </div>
        </div>

      </div>

      {/* Tasks Content */}
      <div className="tasks-content-card">

        <div className="tasks-content-heading">
          <div>
            <h2>All Tasks</h2>
            <p>Manage and monitor tasks assigned to your team.</p>
          </div>

          <span className="tasks-total-label">
            {filteredTasks.length} Tasks
          </span>
        </div>

        {/* Search and Filters */}
        <div className="tasks-toolbar">

          <div className="tasks-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search task, project or employee..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by status"
          >
            <option value="All">All Status</option>
            <option value="To Do">To Do</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            aria-label="Filter by priority"
          >
            <option value="All">All Priorities</option>
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>

        </div>

        {/* Tasks Table */}
        <div className="tasks-table-wrapper">
          <table className="tasks-table">

            <thead>
              <tr>
                <th>Task Name</th>
                <th>Project</th>
                <th>Assigned To</th>
                <th>Priority</th>
                <th>Due Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredTasks.map((task) => (
                <tr key={task.id}>

                  <td>
                    <div className="task-name-cell">
                      <strong>{task.title}</strong>
                      <span>{task.description}</span>
                    </div>
                  </td>

                  <td>
                    <div className="task-project-cell">
                      <FolderKanban size={15} />
                      {task.project}
                    </div>
                  </td>

                  <td>
                    <div className="task-assignee">
                      <div className="task-avatar">
                        {task.assignee.charAt(0).toUpperCase()}
                      </div>
                      <span>{task.assignee}</span>
                    </div>
                  </td>

                  <td>
                    <span
                      className={`task-priority priority-${task.priority.toLowerCase()}`}
                    >
                      <Flag size={12} />
                      {task.priority}
                    </span>
                  </td>

                  <td>
                    <div className="task-date">
                      <CalendarDays size={14} />
                      {formatDate(task.dueDate)}
                    </div>
                  </td>

                  <td>
                    <select
                      className={`task-status-select status-${task.status
                        .toLowerCase()
                        .replaceAll(" ", "-")}`}
                      value={task.status}
                      onChange={(e) =>
                        updateStatus(task.id, e.target.value)
                      }
                      aria-label={`Change status for ${task.title}`}
                    >
                      <option value="To Do">To Do</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </td>

                  <td>
                    <div className="task-action-buttons">

                      <button
                        title="Edit task"
                        onClick={() => openEditModal(task)}
                      >
                        <Pencil size={15} />
                      </button>

                      <button
                        title="Delete task"
                        className="task-delete-action"
                        onClick={() => deleteTask(task.id)}
                      >
                        <Trash2 size={15} />
                      </button>

                    </div>
                  </td>

                </tr>
              ))}

              {filteredTasks.length === 0 && (
                <tr>
                  <td colSpan="7">
                    <div className="tasks-empty-state">
                      <ListTodo size={35} />
                      <h3>No tasks found</h3>
                      <p>
                        Try changing your filters or create a new task.
                      </p>
                    </div>
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>

      </div>

      {/* Create / Edit Modal */}
      {showModal && (
        <div
          className="task-modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setShowModal(false);
            }
          }}
        >

          <div className="task-modal">

            <div className="task-modal-header">
              <div>
                <span>TASK MANAGEMENT</span>

                <h2>
                  {editingId !== null
                    ? "Edit Task"
                    : "Create New Task"}
                </h2>

                <p>
                  Enter task details and assign it to an employee.
                </p>
              </div>

              <button
                type="button"
                className="task-modal-close"
                onClick={() => setShowModal(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <label>Task Title *</label>

              <input
                type="text"
                placeholder="Enter task title"
                value={form.title}
                onChange={(e) =>
                  setForm({ ...form, title: e.target.value })
                }
                required
              />

              <label>Description</label>

              <textarea
                placeholder="Describe the task..."
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />

              <label>Select Project</label>

              <select
                value={form.project}
                onChange={(e) =>
                  setForm({ ...form, project: e.target.value })
                }
              >
                <option>WorkSphere Platform</option>
                <option>AI Attendance System</option>
                <option>Employee Portal</option>
                <option>Analytics Dashboard</option>
              </select>

              <label>Assign Employee *</label>

              <input
                type="text"
                placeholder="Enter employee name"
                value={form.assignee}
                onChange={(e) =>
                  setForm({ ...form, assignee: e.target.value })
                }
                required
              />

              <div className="task-modal-row">

                <div>
                  <label>Priority</label>

                  <select
                    value={form.priority}
                    onChange={(e) =>
                      setForm({ ...form, priority: e.target.value })
                    }
                  >
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                </div>

                <div>
                  <label>Status</label>

                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm({ ...form, status: e.target.value })
                    }
                  >
                    <option>To Do</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>
                </div>

              </div>

              <label>Due Date</label>

              <input
                type="date"
                value={form.dueDate}
                onChange={(e) =>
                  setForm({ ...form, dueDate: e.target.value })
                }
              />

              <div className="task-modal-actions">

                <button
                  type="button"
                  className="task-cancel-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="task-create-btn"
                >
                  <Plus size={17} />
                  {editingId !== null
                    ? "Save Changes"
                    : "Create Task"}
                </button>

              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default Tasks;

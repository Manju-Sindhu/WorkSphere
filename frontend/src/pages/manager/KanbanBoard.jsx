
import React, { useEffect, useState } from "react";
import {
  Plus,
  Search,
  CalendarDays,
  UserRound,
  FolderKanban,
  GripVertical,
  ListTodo,
  Clock3,
  CheckCircle2,
} from "lucide-react";
import "./KanbanBoard.css";

const STORAGE_KEY = "worksphere_tasks";

const demoTasks = [
  {
    id: 101,
    title: "Design Login Page",
    description: "Create responsive login and registration UI.",
    project: "WorkSphere Platform",
    assignee: "Rahul Sharma",
    priority: "High",
    status: "To Do",
    dueDate: "2027-01-05",
  },
  {
    id: 102,
    title: "Develop Dashboard API",
    description: "Build dashboard statistics APIs.",
    project: "WorkSphere Platform",
    assignee: "Priya Verma",
    priority: "Medium",
    status: "In Progress",
    dueDate: "2027-01-08",
  },
  {
    id: 103,
    title: "Attendance UI Design",
    description: "Design the attendance overview screen.",
    project: "AI Attendance System",
    assignee: "Aman Kumar",
    priority: "Low",
    status: "Completed",
    dueDate: "2027-01-02",
  },
];

const columns = [
  { title: "To Do", color: "todo", icon: ListTodo },
  { title: "In Progress", color: "progress", icon: Clock3 },
  { title: "Completed", color: "completed", icon: CheckCircle2 },
];

function KanbanBoard() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : demoTasks;
    } catch {
      return demoTasks;
    }
  });

  const [search, setSearch] = useState("");
  const [draggedTask, setDraggedTask] = useState(null);
  const [dragOverColumn, setDragOverColumn] = useState("");

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const moveTask = (taskId, newStatus) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
    setDraggedTask(null);
    setDragOverColumn("");
  };

  const handleDragStart = (e, task) => {
    setDraggedTask(task.id);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", String(task.id));
  };

  const handleDrop = (e, status) => {
    e.preventDefault();
    const taskId = Number(e.dataTransfer.getData("text/plain"));
    if (taskId) moveTask(taskId, status);
  };

  const visibleTasks = tasks.filter((task) => {
    const searchText = search.toLowerCase();
    return (
      task.title.toLowerCase().includes(searchText) ||
      task.project.toLowerCase().includes(searchText) ||
      task.assignee.toLowerCase().includes(searchText)
    );
  });

  const formatDate = (date) => {
    if (!date) return "No deadline";
    return new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
    });
  };

  return (
    <div className="kanban-page">
      <div className="kanban-header">
        <div>
          <div className="kanban-breadcrumb">
            <FolderKanban size={15} />
            <span>Workspace</span>
            <span>/</span>
            <strong>Kanban Board</strong>
          </div>
          <h1>Kanban Board</h1>
          <p>Organize tasks and track your team's workflow.</p>
        </div>

        <div className="kanban-total">
          <ListTodo size={17} />
          {tasks.length} Total Tasks
        </div>
      </div>

      <div className="kanban-summary">
        {columns.map((column) => {
          const Icon = column.icon;
          const count = tasks.filter(
            (task) => task.status === column.title
          ).length;

          return (
            <div className="kanban-summary-card" key={column.title}>
              <div className={`kanban-summary-icon ${column.color}`}>
                <Icon size={21} />
              </div>
              <div>
                <span>{column.title}</span>
                <h2>{count}</h2>
              </div>
            </div>
          );
        })}
      </div>

      <div className="kanban-toolbar">
        <div className="kanban-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search tasks, projects or employees..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <span className="kanban-hint">
          <GripVertical size={16} />
          Drag cards between columns to update status
        </span>
      </div>

      <div className="kanban-columns">
        {columns.map((column) => {
          const Icon = column.icon;
          const columnTasks = visibleTasks.filter(
            (task) => task.status === column.title
          );

          return (
            <section
              className={`kanban-column ${
                dragOverColumn === column.title ? "column-drag-over" : ""
              }`}
              key={column.title}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOverColumn(column.title);
              }}
              onDragLeave={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) {
                  setDragOverColumn("");
                }
              }}
              onDrop={(e) => handleDrop(e, column.title)}
            >
              <div className="kanban-column-header">
                <div className="kanban-column-title">
                  <span className={`kanban-column-dot ${column.color}`} />
                  <Icon size={18} />
                  <h3>{column.title}</h3>
                  <span className="kanban-count">{columnTasks.length}</span>
                </div>
              </div>

              <div className="kanban-card-list">
                {columnTasks.map((task) => (
                  <article
                    key={task.id}
                    className={`kanban-task-card ${
                      draggedTask === task.id ? "is-dragging" : ""
                    }`}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task)}
                    onDragEnd={() => {
                      setDraggedTask(null);
                      setDragOverColumn("");
                    }}
                  >
                    <div className="kanban-task-top">
                      <span
                        className={`kanban-priority priority-${task.priority.toLowerCase()}`}
                      >
                        {task.priority} Priority
                      </span>
                      <GripVertical size={17} className="kanban-grip" />
                    </div>

                    <h4>{task.title}</h4>
                    <p className="kanban-task-description">
                      {task.description || "No description provided."}
                    </p>

                    <div className="kanban-project">
                      <FolderKanban size={14} />
                      {task.project}
                    </div>

                    <div className="kanban-card-footer">
                      <div className="kanban-assignee">
                        <span className="kanban-avatar">
                          {(task.assignee || "U").charAt(0).toUpperCase()}
                        </span>
                        <span>{task.assignee || "Unassigned"}</span>
                      </div>
                      <div className="kanban-due-date">
                        <CalendarDays size={14} />
                        {formatDate(task.dueDate)}
                      </div>
                    </div>

                    <div className="kanban-mobile-status">
                      <label>Move task:</label>
                      <select
                        value={task.status}
                        onChange={(e) =>
                          moveTask(task.id, e.target.value)
                        }
                      >
                        <option>To Do</option>
                        <option>In Progress</option>
                        <option>Completed</option>
                      </select>
                    </div>
                  </article>
                ))}

                {columnTasks.length === 0 && (
                  <div className="kanban-empty">
                    <Icon size={25} />
                    <p>No tasks here</p>
                    <span>Drag a task into this column.</span>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}

export default KanbanBoard;

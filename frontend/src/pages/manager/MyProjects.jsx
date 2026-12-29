
import React, { useMemo, useState } from "react";
import {
  Plus,
  Search,
  FolderKanban,
  CalendarDays,
  Users,
  Pencil,
  Trash2,
  X,
  ArrowUpRight,
  BriefcaseBusiness,
} from "lucide-react";
import "./MyProjects.css";

const initialProjects = [
  {
    id: 1,
    name: "WorkSphere Platform",
    description: "A complete project and task management platform for teams.",
    deadline: "2027-01-25",
    members: 12,
    status: "In Progress",
    progress: 75,
    color: "purple",
  },
  {
    id: 2,
    name: "AI Attendance System",
    description: "Smart attendance, break tracking and employee monitoring.",
    deadline: "2027-02-10",
    members: 8,
    status: "In Progress",
    progress: 55,
    color: "blue",
  },
  {
    id: 3,
    name: "Employee Portal",
    description: "A central portal for employee profiles and daily activities.",
    deadline: "2027-01-15",
    members: 6,
    status: "Completed",
    progress: 100,
    color: "green",
  },
  {
    id: 4,
    name: "Analytics Dashboard",
    description: "Visual reports and insights for business performance.",
    deadline: "2027-03-05",
    members: 5,
    status: "Planning",
    progress: 20,
    color: "orange",
  },
];

const emptyForm = {
  name: "",
  description: "",
  deadline: "",
  members: 1,
  status: "Planning",
  progress: 0,
  color: "purple",
};

function MyProjects() {
  const [projects, setProjects] = useState(initialProjects);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        project.name.toLowerCase().includes(search.toLowerCase()) ||
        project.description.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" || project.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [projects, search, filter]);

  const completedCount = projects.filter(
    (project) => project.status === "Completed"
  ).length;

  const activeCount = projects.filter(
    (project) => project.status === "In Progress"
  ).length;

  const openCreateModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (project) => {
    setEditingId(project.id);
    setForm({ ...project });
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim()) {
      alert("Please enter project name.");
      return;
    }

    if (editingId) {
      setProjects((current) =>
        current.map((project) =>
          project.id === editingId ? { ...form, id: editingId } : project
        )
      );
    } else {
      setProjects((current) => [
        { ...form, id: Date.now() },
        ...current,
      ]);
    }

    setShowModal(false);
    setForm(emptyForm);
    setEditingId(null);
  };

  const deleteProject = (id) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      setProjects((current) =>
        current.filter((project) => project.id !== id)
      );
    }
  };

  return (
    <div className="my-projects-page">
      <div className="projects-topbar">
        <div>
          <div className="projects-breadcrumb">
            <BriefcaseBusiness size={15} />
            <span>Workspace</span>
            <span>/</span>
            <strong>My Projects</strong>
          </div>
          <h1>My Projects</h1>
          <p>Manage your projects, track progress and keep your team on track.</p>
        </div>

        <button className="create-project-btn" onClick={openCreateModal}>
          <Plus size={19} />
          Create Project
        </button>
      </div>

      <div className="project-stats">
        <div className="project-stat-card">
          <div className="stat-icon purple-bg">
            <FolderKanban size={21} />
          </div>
          <div>
            <span>Total Projects</span>
            <h2>{projects.length}</h2>
          </div>
          <div className="stat-decoration purple-decoration" />
        </div>

        <div className="project-stat-card">
          <div className="stat-icon blue-bg">
            <ArrowUpRight size={21} />
          </div>
          <div>
            <span>In Progress</span>
            <h2>{activeCount}</h2>
          </div>
          <div className="stat-decoration blue-decoration" />
        </div>

        <div className="project-stat-card">
          <div className="stat-icon green-bg">
            <FolderKanban size={21} />
          </div>
          <div>
            <span>Completed</span>
            <h2>{completedCount}</h2>
          </div>
          <div className="stat-decoration green-decoration" />
        </div>

        <div className="project-stat-card">
          <div className="stat-icon orange-bg">
            <Users size={21} />
          </div>
          <div>
            <span>Team Members</span>
            <h2>
              {projects.reduce(
                (total, project) => total + Number(project.members || 0),
                0
              )}
            </h2>
          </div>
          <div className="stat-decoration orange-decoration" />
        </div>
      </div>

      <div className="projects-section">
        <div className="projects-section-heading">
          <div>
            <h2>All Projects</h2>
            <p>Here is what's happening with your projects.</p>
          </div>
          <span className="project-count">
            {filteredProjects.length} Projects
          </span>
        </div>

        <div className="projects-toolbar">
          <div className="project-search-box">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="project-filters">
            {["All", "Planning", "In Progress", "Completed"].map((item) => (
              <button
                key={item}
                className={filter === item ? "filter-btn active" : "filter-btn"}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div className="modern-project-card" key={project.id}>
              <div className="project-card-top">
                <div className={`project-folder-icon ${project.color}`}>
                  <FolderKanban size={22} />
                </div>

                <div className="project-card-actions">
                  <button
                    title="Edit project"
                    onClick={() => openEditModal(project)}
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    title="Delete project"
                    className="delete-action"
                    onClick={() => deleteProject(project.id)}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              <div className="project-card-title-row">
                <h3>{project.name}</h3>
                <span
                  className={`project-status ${
                    project.status === "Completed"
                      ? "status-completed"
                      : project.status === "In Progress"
                      ? "status-progress"
                      : "status-planning"
                  }`}
                >
                  {project.status}
                </span>
              </div>

              <p className="project-description">{project.description}</p>

              <div className="project-progress-heading">
                <span>Project Progress</span>
                <strong>{project.progress}%</strong>
              </div>

              <div className="modern-progress-track">
                <div
                  className={`modern-progress-fill ${project.color}`}
                  style={{
                    width: `${Math.min(
                      100,
                      Math.max(0, Number(project.progress) || 0)
                    )}%`,
                  }}
                />
              </div>

              <div className="project-card-footer">
                <div>
                  <Users size={16} />
                  <span>{project.members} Members</span>
                </div>
                <div>
                  <CalendarDays size={16} />
                  <span>
                    {project.deadline
                      ? new Date(project.deadline + "T00:00:00").toLocaleDateString(
                          "en-IN",
                          { day: "2-digit", month: "short", year: "numeric" }
                        )
                      : "No deadline"}
                  </span>
                </div>
              </div>
            </div>
          ))}

          {filteredProjects.length === 0 && (
            <div className="projects-empty">
              <FolderKanban size={38} />
              <h3>No projects found</h3>
              <p>Try another search or create a new project.</p>
              <button className="create-project-btn" onClick={openCreateModal}>
                <Plus size={17} />
                Create Project
              </button>
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <div
          className="project-modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setShowModal(false);
          }}
        >
          <div className="project-modal">
            <div className="project-modal-header">
              <div>
                <span className="modal-eyebrow">PROJECT MANAGEMENT</span>
                <h2>{editingId ? "Edit Project" : "Create New Project"}</h2>
                <p>Fill in the details below to manage your project.</p>
              </div>
              <button
                className="modal-close-btn"
                onClick={() => setShowModal(false)}
                type="button"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Project Name *</label>
              <input
                type="text"
                placeholder="e.g. WorkSphere Platform"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                required
              />

              <label>Description</label>
              <textarea
                placeholder="Write a short project description..."
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />

              <div className="modal-form-row">
                <div>
                  <label>Deadline</label>
                  <input
                    type="date"
                    value={form.deadline}
                    onChange={(e) =>
                      setForm({ ...form, deadline: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label>Team Members</label>
                  <input
                    type="number"
                    min="1"
                    value={form.members}
                    onChange={(e) =>
                      setForm({ ...form, members: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="modal-form-row">
                <div>
                  <label>Status</label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm({ ...form, status: e.target.value })
                    }
                  >
                    <option>Planning</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>
                </div>
                <div>
                  <label>Progress (%)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={form.progress}
                    onChange={(e) =>
                      setForm({ ...form, progress: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="project-modal-actions">
                <button
                  type="button"
                  className="cancel-project-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="create-project-btn">
                  <Plus size={17} />
                  {editingId ? "Save Changes" : "Create Project"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default MyProjects;

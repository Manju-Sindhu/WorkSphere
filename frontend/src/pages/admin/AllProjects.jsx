
import { useState } from "react";
import { FolderKanban, Search, Plus } from "lucide-react";
import "./AllProjects.css";

function AllProjects() {
  const [search, setSearch] = useState("");

  const projects = [
    { id: 1, name: "Website Development", manager: "Rahul", team: 5, progress: 75, status: "In Progress" },
    { id: 2, name: "Mobile Application", manager: "Amit", team: 4, progress: 45, status: "In Progress" },
    { id: 3, name: "CRM System", manager: "Priya", team: 6, progress: 100, status: "Completed" },
    { id: 4, name: "E-Commerce Platform", manager: "Rohit", team: 3, progress: 20, status: "Pending" },
  ];

  const filteredProjects = projects.filter((project) =>
    `${project.name} ${project.manager}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h2>All Projects</h2>
          <p>View and monitor all organization projects.</p>
        </div>
        <button className="admin-primary-btn">
          <Plus size={18} /> Add Project
        </button>
      </div>

      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <FolderKanban />
          <span>Total Projects</span>
          <h3>24</h3>
        </div>
        <div className="admin-stat-card">
          <FolderKanban />
          <span>In Progress</span>
          <h3>12</h3>
        </div>
        <div className="admin-stat-card">
          <FolderKanban />
          <span>Completed</span>
          <h3>8</h3>
        </div>
        <div className="admin-stat-card">
          <FolderKanban />
          <span>Pending</span>
          <h3>4</h3>
        </div>
      </div>

      <div className="admin-toolbar">
        <div className="admin-search">
          <Search size={18} />
          <input
            placeholder="Search project or manager..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Project</th>
              <th>Manager</th>
              <th>Team Size</th>
              <th>Progress</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredProjects.map((project) => (
              <tr key={project.id}>
                <td><strong>{project.name}</strong></td>
                <td>{project.manager}</td>
                <td>{project.team} Members</td>
                <td>
                  <div className="admin-progress">
                    <div style={{ width: `${project.progress}%` }} />
                  </div>
                  <small>{project.progress}%</small>
                </td>
                <td>
                  <span className={`admin-status ${project.status.toLowerCase().replace(" ", "-")}`}>
                    {project.status}
                  </span>
                </td>
              </tr>
            ))}
            {filteredProjects.length === 0 && (
              <tr><td colSpan="5">No projects found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AllProjects;

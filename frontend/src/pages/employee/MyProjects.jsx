
import { useState } from "react";
import { FolderKanban, Search } from "lucide-react";
import "./MyProjects.css";

function MyProjects() {
  const [search, setSearch] = useState("");

  const projects = [
    {
      id: 1,
      name: "Website Development",
      manager: "Rahul",
      deadline: "15 Jan 2027",
      progress: 75,
      status: "In Progress",
    },
    {
      id: 2,
      name: "Mobile Application",
      manager: "Amit",
      deadline: "25 Jan 2027",
      progress: 40,
      status: "In Progress",
    },
    {
      id: 3,
      name: "CRM System",
      manager: "Priya",
      deadline: "05 Jan 2027",
      progress: 100,
      status: "Completed",
    },
  ];

  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="employee-projects">
      <div className="employee-project-header">
        <div>
          <h2>My Projects</h2>
          <p>View projects assigned to you.</p>
        </div>
      </div>

      <div className="employee-project-stats">
        <div>
          <span>Total Projects</span>
          <h3>3</h3>
        </div>
        <div>
          <span>In Progress</span>
          <h3>2</h3>
        </div>
        <div>
          <span>Completed</span>
          <h3>1</h3>
        </div>
      </div>

      <div className="employee-project-search">
        <Search size={18} />
        <input
          placeholder="Search your projects..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="employee-project-grid">
        {filteredProjects.map((project) => (
          <div className="employee-project-card" key={project.id}>
            <div className="employee-project-icon">
              <FolderKanban size={23} />
            </div>

            <h3>{project.name}</h3>

            <p>Manager: {project.manager}</p>
            <p>Deadline: {project.deadline}</p>

            <div className="employee-project-progress">
              <div className="employee-progress-heading">
                <span>Progress</span>
                <strong>{project.progress}%</strong>
              </div>

              <div className="employee-progress-bar">
                <div
                  style={{ width: `${project.progress}%` }}
                />
              </div>
            </div>

            <span
              className={`employee-project-status ${
                project.status === "Completed"
                  ? "completed"
                  : "in-progress"
              }`}
            >
              {project.status}
            </span>
          </div>
        ))}

        {filteredProjects.length === 0 && (
          <p>No projects found.</p>
        )}
      </div>
    </div>
  );
}

export default MyProjects;

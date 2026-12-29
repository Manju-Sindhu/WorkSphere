
import { useState } from "react";
import { UserRoundCheck, Search } from "lucide-react";
import "./ProjectAssignments.css";

function ProjectAssignments() {
  const [search, setSearch] = useState("");

  const assignments = [
    { id: 1, project: "Website Development", manager: "Rahul", employee: "Aman", role: "Frontend Developer", status: "Active" },
    { id: 2, project: "Website Development", manager: "Rahul", employee: "Priya", role: "Backend Developer", status: "Active" },
    { id: 3, project: "Mobile Application", manager: "Amit", employee: "Rohit", role: "UI Designer", status: "Active" },
    { id: 4, project: "CRM System", manager: "Priya", employee: "Neha", role: "Tester", status: "Completed" },
  ];

  const filtered = assignments.filter((item) =>
    `${item.project} ${item.manager} ${item.employee}`
      .toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h2>Project Assignments</h2>
          <p>Monitor project managers and assigned employees.</p>
        </div>
      </div>

      <div className="assignment-summary">
        <div><span>Total Assignments</span><h3>32</h3></div>
        <div><span>Active Assignments</span><h3>25</h3></div>
        <div><span>Completed</span><h3>7</h3></div>
      </div>

      <div className="assignment-search">
        <Search size={18} />
        <input
          placeholder="Search project, manager or employee..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Project</th>
              <th>Manager</th>
              <th>Employee</th>
              <th>Responsibility</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id}>
                <td><strong>{item.project}</strong></td>
                <td>{item.manager}</td>
                <td>{item.employee}</td>
                <td>{item.role}</td>
                <td>
                  <span className={`assignment-status ${item.status.toLowerCase()}`}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan="5">No assignments found.</td></tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="assignment-note">
        <UserRoundCheck size={20} />
        <p>Project assignment management will be connected to the backend later.</p>
      </div>
    </div>
  );
}

export default ProjectAssignments;

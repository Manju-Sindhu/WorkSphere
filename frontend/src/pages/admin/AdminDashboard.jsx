
import React from "react";
import {
  Users, FolderKanban, UserCheck, ShieldCheck,
  ChartNoAxesCombined, UserPlus, Plus, ArrowUpRight,
  MoreHorizontal, Search, BriefcaseBusiness,
  Clock3, CircleCheck, CircleAlert, Settings2
} from "lucide-react";
import "./AdminDashboard.css";

function AdminDashboard() {
  const stats = [
    { title: "Total Users", value: "15,000", detail: "Across organization", icon: Users, color: "blue" },
    { title: "Active Projects", value: "128", detail: "18 completed this month", icon: FolderKanban, color: "purple" },
    { title: "Total Managers", value: "85", detail: "Across all departments", icon: BriefcaseBusiness, color: "orange" },
    { title: "Active Employees", value: "14,250", detail: "95% active workforce", icon: UserCheck, color: "green" }
  ];

  const projects = [
    { name: "WorkSphere Platform", manager: "Rahul Sharma", members: 24, status: "In Progress", progress: 75 },
    { name: "AI Attendance System", manager: "Priya Singh", members: 18, status: "In Progress", progress: 60 },
    { name: "Employee Portal", manager: "Amit Kumar", members: 12, status: "Completed", progress: 100 },
    { name: "Analytics Dashboard", manager: "Neha Verma", members: 16, status: "Planning", progress: 25 }
  ];

  const activities = [
    { title: "New manager added", user: "Rahul Sharma", time: "10 minutes ago", icon: UserPlus },
    { title: "Project assigned", user: "AI Attendance System", time: "35 minutes ago", icon: FolderKanban },
    { title: "Role permissions updated", user: "Admin", time: "1 hour ago", icon: ShieldCheck },
    { title: "Employee account activated", user: "Priya Mehta", time: "2 hours ago", icon: UserCheck }
  ];

  return (
    <div className="admin-page">

      {/* Header */}
      <header className="admin-header">
        <div>
          <span className="admin-eyebrow">ORGANIZATION CONTROL CENTER</span>
          <h1>Admin Overview</h1>
          <p>Manage your entire organization from one place.</p>
        </div>

        <div className="admin-header-actions">
          <button className="admin-secondary-btn">
            <ChartNoAxesCombined size={17} />
            Reports
          </button>
          <button className="admin-primary-btn"
            onClick={() => alert("Connect Add User form here.")}>
            <Plus size={18} />
            Add New User
          </button>
        </div>
      </header>

      {/* Stats */}
      <section className="admin-stats">
        {stats.map((item, index) => {
          const Icon = item.icon;
          return (
            <article className="admin-stat-card" key={index}>
              <div className="admin-stat-top">
                <div className={`admin-stat-icon ${item.color}`}>
                  <Icon size={22} />
                </div>
                <MoreHorizontal size={21} color="#94a3b8" />
              </div>
              <p>{item.title}</p>
              <h2>{item.value}</h2>
              <span>{item.detail}</span>
            </article>
          );
        })}
      </section>

      {/* Management modules */}
      <section className="admin-section">
        <div className="admin-section-heading">
          <div>
            <h2>Organization Management</h2>
            <p>Manage all major operations and resources.</p>
          </div>
        </div>

        <div className="management-grid">
          <article className="management-card">
            <div className="management-icon blue">
              <FolderKanban size={23} />
            </div>
            <h3>Projects Management</h3>
            <p>View, create, edit and manage all organization projects.</p>
            <div className="management-footer">
              <span>128 Projects</span>
              <ArrowUpRight size={18} />
            </div>
          </article>

          <article className="management-card">
            <div className="management-icon green">
              <Users size={23} />
            </div>
            <h3>User Management</h3>
            <p>Add managers and employees, update profiles and manage accounts.</p>
            <div className="management-footer">
              <span>15,000 Users</span>
              <ArrowUpRight size={18} />
            </div>
          </article>

          <article className="management-card">
            <div className="management-icon orange">
              <BriefcaseBusiness size={23} />
            </div>
            <h3>Project Assignment</h3>
            <p>Assign projects to managers, employees and teams.</p>
            <div className="management-footer">
              <span>85 Managers</span>
              <ArrowUpRight size={18} />
            </div>
          </article>

          <article className="management-card">
            <div className="management-icon purple">
              <ShieldCheck size={23} />
            </div>
            <h3>Roles & Permissions</h3>
            <p>Control access levels and permissions for every user role.</p>
            <div className="management-footer">
              <span>3 Main Roles</span>
              <ArrowUpRight size={18} />
            </div>
          </article>

          <article className="management-card">
            <div className="management-icon pink">
              <ChartNoAxesCombined size={23} />
            </div>
            <h3>Reports & Analytics</h3>
            <p>Analyze project performance and workforce reports.</p>
            <div className="management-footer">
              <span>View Analytics</span>
              <ArrowUpRight size={18} />
            </div>
          </article>

          <article className="management-card">
            <div className="management-icon gray">
              <Settings2 size={23} />
            </div>
            <h3>Account Control</h3>
            <p>Review user accounts and manage activation status.</p>
            <div className="management-footer">
              <span>Account Settings</span>
              <ArrowUpRight size={18} />
            </div>
          </article>
        </div>
      </section>

      {/* Projects table */}
      <section className="admin-section admin-table-section">
        <div className="admin-section-heading">
          <div>
            <h2>All Projects</h2>
            <p>Overview of organization projects and progress.</p>
          </div>
          <button className="admin-secondary-btn"
            onClick={() => alert("Connect All Projects page here.")}>
            View All <ArrowUpRight size={16} />
          </button>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-project-table">
            <thead>
              <tr>
                <th>PROJECT NAME</th>
                <th>PROJECT MANAGER</th>
                <th>MEMBERS</th>
                <th>PROGRESS</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project, index) => (
                <tr key={index}>
                  <td><strong>{project.name}</strong></td>
                  <td>{project.manager}</td>
                  <td>{project.members} Members</td>
                  <td>
                    <div className="project-progress">
                      <div>
                        <span style={{width: `${project.progress}%`}} />
                      </div>
                      <small>{project.progress}%</small>
                    </div>
                  </td>
                  <td>
                    <span className={`project-status ${project.status.toLowerCase().replace(" ", "-")}`}>
                      {project.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Bottom section */}
      <section className="admin-bottom-grid">
        <div className="admin-bottom-card">
          <div className="admin-section-heading">
            <div>
              <h2>Recent Activities</h2>
              <p>Latest organization updates.</p>
            </div>
            <Clock3 size={19} color="#64748b" />
          </div>

          {activities.map((item, index) => {
            const Icon = item.icon;
            return (
              <div className="admin-activity" key={index}>
                <div className="activity-icon">
                  <Icon size={18} />
                </div>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.user}</p>
                </div>
                <small>{item.time}</small>
              </div>
            );
          })}
        </div>

        <div className="admin-bottom-card">
          <h2>Role Distribution</h2>
          <p className="role-description">Organization access overview.</p>

          <div className="role-item">
            <div><span>Admin</span><strong>5</strong></div>
            <div className="role-progress"><span style={{width: "12%"}} /></div>
          </div>

          <div className="role-item">
            <div><span>Managers</span><strong>85</strong></div>
            <div className="role-progress purple"><span style={{width: "35%"}} /></div>
          </div>

          <div className="role-item">
            <div><span>Employees</span><strong>14,910</strong></div>
            <div className="role-progress green"><span style={{width: "90%"}} /></div>
          </div>

          <div className="admin-security-note">
            <ShieldCheck size={20} />
            <span>Role-based access control enabled</span>
          </div>
        </div>
      </section>

    </div>
  );
}

export default AdminDashboard;

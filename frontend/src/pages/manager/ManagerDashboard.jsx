
import {
  FolderKanban,
  Users,
  ClipboardList,
  CheckCircle2,
  Clock,
  AlertCircle,
  Plus,
  ArrowUpRight,
  CalendarDays,
  CircleUserRound,
  Activity
} from "lucide-react";

import "./ManagerDashboard.css";

const stats = [
  {
    title: "My Projects",
    value: "12",
    detail: "3 projects in progress",
    icon: FolderKanban,
    color: "blue"
  },
  {
    title: "Team Members",
    value: "48",
    detail: "Across all projects",
    icon: Users,
    color: "purple"
  },
  {
    title: "Total Tasks",
    value: "186",
    detail: "24 tasks pending",
    icon: ClipboardList,
    color: "orange"
  },
  {
    title: "Completed Tasks",
    value: "142",
    detail: "76% completion rate",
    icon: CheckCircle2,
    color: "green"
  }
];

const projects = [
  {
    name: "WorkSphere Platform",
    team: "12 Members",
    progress: 75,
    deadline: "30 Dec 2026",
    status: "In Progress"
  },
  {
    name: "AI Attendance System",
    team: "8 Members",
    progress: 90,
    deadline: "02 Jan 2027",
    status: "In Progress"
  },
  {
    name: "Employee Portal",
    team: "10 Members",
    progress: 45,
    deadline: "10 Jan 2027",
    status: "In Progress"
  },
  {
    name: "Analytics Dashboard",
    team: "6 Members",
    progress: 100,
    deadline: "20 Dec 2026",
    status: "Completed"
  }
];

const tasks = [
  {
    title: "Create Login API",
    employee: "Rahul Sharma",
    priority: "High",
    deadline: "30 Dec 2026",
    status: "In Progress"
  },
  {
    title: "Design Dashboard UI",
    employee: "Priya Singh",
    priority: "Medium",
    deadline: "31 Dec 2026",
    status: "Pending"
  },
  {
    title: "Database Integration",
    employee: "Amit Kumar",
    priority: "High",
    deadline: "02 Jan 2027",
    status: "In Review"
  }
];

function ManagerDashboard() {
  return (
    <div className="manager-dashboard">

      <div className="manager-header">
        <div>
          <span className="manager-eyebrow">
            TEAM CONTROL CENTER
          </span>
          <h1>Manager Dashboard</h1>
          <p>Manage your projects, team and daily tasks.</p>
        </div>

        <button
          className="manager-create-btn"
          onClick={() => alert("Connect Create Project form here")}
        >
          <Plus size={18} />
          Create Project
        </button>
      </div>

      <div className="manager-stats">
        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <div className="manager-stat-card" key={index}>
              <div className={`manager-stat-icon ${item.color}`}>
                <Icon size={23} />
              </div>

              <h3>{item.title}</h3>
              <h2>{item.value}</h2>
              <p>{item.detail}</p>
            </div>
          );
        })}
      </div>

      <div className="manager-section">
        <div className="manager-section-heading">
          <div>
            <h2>My Projects</h2>
            <p>Monitor your assigned projects.</p>
          </div>

          <button onClick={() => alert("Connect projects page here")}>
            View All <ArrowUpRight size={16} />
          </button>
        </div>

        <div className="manager-project-grid">
          {projects.map((project, index) => (
            <div className="manager-project-card" key={index}>
              <div className="manager-project-top">
                <div className="manager-project-icon">
                  <FolderKanban size={21} />
                </div>

                <span className={`manager-status ${
                  project.status === "Completed" ? "completed" : ""
                }`}>
                  {project.status}
                </span>
              </div>

              <h3>{project.name}</h3>

              <div className="manager-project-meta">
                <span><Users size={15} /> {project.team}</span>
                <span><CalendarDays size={15} /> {project.deadline}</span>
              </div>

              <div className="manager-progress-heading">
                <span>Project Progress</span>
                <strong>{project.progress}%</strong>
              </div>

              <div className="manager-progress-track">
                <div
                  className="manager-progress-fill"
                  style={{ width: `${project.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="manager-bottom-grid">

        <div className="manager-panel">
          <div className="manager-section-heading">
            <div>
              <h2>Recent Tasks</h2>
              <p>Track your team's work.</p>
            </div>
          </div>

          <div className="manager-task-list">
            {tasks.map((task, index) => (
              <div className="manager-task-row" key={index}>
                <div className="manager-task-info">
                  <h4>{task.title}</h4>
                  <p><CircleUserRound size={14} /> {task.employee}</p>
                  <p><CalendarDays size={14} /> {task.deadline}</p>
                </div>

                <div className="manager-task-labels">
                  <span className={`priority ${task.priority.toLowerCase()}`}>
                    {task.priority}
                  </span>
                  <span className="task-status">{task.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="manager-panel">
          <div className="manager-section-heading">
            <div>
              <h2>Team Overview</h2>
              <p>Your team's current workload.</p>
            </div>
          </div>

          <div className="manager-team-item">
            <div className="manager-team-icon blue">
              <Activity size={20} />
            </div>
            <div>
              <h4>Active Employees</h4>
              <p>Currently working</p>
            </div>
            <strong>38</strong>
          </div>

          <div className="manager-team-item">
            <div className="manager-team-icon orange">
              <Clock size={20} />
            </div>
            <div>
              <h4>Pending Tasks</h4>
              <p>Waiting for completion</p>
            </div>
            <strong>24</strong>
          </div>

          <div className="manager-team-item">
            <div className="manager-team-icon green">
              <CheckCircle2 size={20} />
            </div>
            <div>
              <h4>Work Submitted</h4>
              <p>Ready for review</p>
            </div>
            <strong>12</strong>
          </div>

          <div className="manager-team-item">
            <div className="manager-team-icon red">
              <AlertCircle size={20} />
            </div>
            <div>
              <h4>Overdue Tasks</h4>
              <p>Deadline has passed</p>
            </div>
            <strong>5</strong>
          </div>
        </div>

      </div>
    </div>
  );
}

export default ManagerDashboard;

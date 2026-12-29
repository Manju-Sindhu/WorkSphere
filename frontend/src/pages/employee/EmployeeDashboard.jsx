
import {
  FolderKanban,
  ClipboardList,
  Clock,
  CheckCircle,
  CalendarDays,
  ArrowRight,
} from "lucide-react";
import "./EmployeeDashboard.css";

function EmployeeDashboard() {
  const employee = JSON.parse(
    sessionStorage.getItem("worksphere_user") || "{}"
  );

  const stats = [
    { title: "My Projects", value: 3, icon: FolderKanban, color: "blue" },
    { title: "Total Tasks", value: 8, icon: ClipboardList, color: "purple" },
    { title: "In Progress", value: 3, icon: Clock, color: "orange" },
    { title: "Completed", value: 5, icon: CheckCircle, color: "green" },
  ];

  const tasks = [
    { id: 1, title: "Create Login Page", project: "Website Development", deadline: "10 Jan 2027", priority: "High", status: "In Progress" },
    { id: 2, title: "Design Dashboard", project: "Website Development", deadline: "12 Jan 2027", priority: "Medium", status: "Pending" },
    { id: 3, title: "API Integration", project: "CRM System", deadline: "15 Jan 2027", priority: "High", status: "Completed" },
  ];

  const projects = [
    { id: 1, name: "Website Development", manager: "Rahul", progress: 75 },
    { id: 2, name: "CRM System", manager: "Priya", progress: 50 },
    { id: 3, name: "Mobile Application", manager: "Amit", progress: 30 },
  ];

  return (
    <div className="employee-dashboard">
      <div className="employee-welcome">
        <div>
          <h2>Welcome back, {employee.name || "Employee"}!</h2>
          <p>Here is your work overview for today.</p>
        </div>
        <div className="employee-date">
          <CalendarDays size={18} />
          {new Date().toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </div>
      </div>

      <div className="employee-dashboard-stats">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div className="employee-stat-card" key={stat.title}>
              <div className={`employee-stat-icon ${stat.color}`}>
                <Icon size={23} />
              </div>
              <div>
                <p>{stat.title}</p>
                <h3>{stat.value}</h3>
              </div>
            </div>
          );
        })}
      </div>

      <div className="employee-dashboard-grid">
        <section className="employee-dashboard-panel employee-project-panel">
          <div className="employee-panel-heading">
            <div>
              <h3>My Projects</h3>
              <p>Progress of your assigned projects</p>
            </div>
            <span>3 Projects</span>
          </div>

          {projects.map((project) => (
            <div className="employee-dashboard-project" key={project.id}>
              <div className="employee-project-info">
                <div>
                  <h4>{project.name}</h4>
                  <p>Manager: {project.manager}</p>
                </div>
                <strong>{project.progress}%</strong>
              </div>
              <div className="employee-dashboard-progress">
                <div style={{ width: `${project.progress}%` }} />
              </div>
            </div>
          ))}
        </section>

        <section className="employee-dashboard-panel employee-task-panel">
          <div className="employee-panel-heading">
            <div>
              <h3>Recent Tasks</h3>
              <p>Your latest assigned work</p>
            </div>
            <ClipboardList size={21} />
          </div>

          {tasks.map((task) => (
            <div className="employee-dashboard-task" key={task.id}>
              <div>
                <h4>{task.title}</h4>
                <p>{task.project}</p>
                <small>Due: {task.deadline}</small>
              </div>
              <span className={`employee-dashboard-task-status ${task.status.toLowerCase().replace(" ", "-")}`}>
                {task.status}
              </span>
            </div>
          ))}
        </section>
      </div>

      <section className="employee-dashboard-panel employee-quick-panel">
        <div>
          <h3>Stay on track!</h3>
          <p>Update your tasks and submit your daily progress report regularly.</p>
        </div>
        <ArrowRight size={25} />
      </section>
    </div>
  );
}

export default EmployeeDashboard;

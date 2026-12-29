
import React, { useMemo, useState } from "react";
import {
  BarChart3,
  ClipboardList,
  Users,
  FolderKanban,
  CheckCircle2,
  Clock3,
  AlertCircle,
  Download,
  TrendingUp,
  FileCheck,
} from "lucide-react";
import "./Reports.css";

const readStorage = (key, fallback = []) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
};

function Reports() {
  const [dateRange, setDateRange] = useState("all");

  const tasks = readStorage("worksphere_tasks", []);
  const employees = readStorage("worksphere_employees", []);
  const reviews = readStorage("worksphere_reviews", []);

  const filteredTasks = useMemo(() => {
    if (dateRange === "all") return tasks;

    const days = Number(dateRange);
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);

    return tasks.filter((task) => {
      const date = new Date(task.dueDate);
      return !task.dueDate || date >= cutoff;
    });
  }, [tasks, dateRange]);

  const totalTasks = filteredTasks.length;
  const completed = filteredTasks.filter(
    (task) => task.status === "Completed"
  ).length;
  const inProgress = filteredTasks.filter(
    (task) => task.status === "In Progress"
  ).length;
  const todo = filteredTasks.filter(
    (task) => task.status === "To Do"
  ).length;

  const completionRate = totalTasks
    ? Math.round((completed / totalTasks) * 100)
    : 0;

  const projectNames = [
    ...new Set(filteredTasks.map((task) => task.project).filter(Boolean)),
  ];

  const projectStats = projectNames.map((project) => {
    const projectTasks = filteredTasks.filter(
      (task) => task.project === project
    );

    const done = projectTasks.filter(
      (task) => task.status === "Completed"
    ).length;

    return {
      name: project,
      total: projectTasks.length,
      completed: done,
      progress: projectTasks.length
        ? Math.round((done / projectTasks.length) * 100)
        : 0,
    };
  });

  const employeeStats = employees.map((employee) => {
    const assignedTasks = filteredTasks.filter(
      (task) => task.assignee === employee.name
    );

    const done = assignedTasks.filter(
      (task) => task.status === "Completed"
    ).length;

    return {
      name: employee.name,
      department: employee.department || "Not assigned",
      total: assignedTasks.length,
      completed: done,
    };
  });

  const pendingReviews = reviews.filter(
    (review) => review.status === "Pending"
  ).length;

  const approvedReviews = reviews.filter(
    (review) => review.status === "Approved"
  ).length;

  const rejectedReviews = reviews.filter(
    (review) => review.status === "Rejected"
  ).length;

  const handleExport = () => {
    const headers = [
      "Task",
      "Project",
      "Assignee",
      "Priority",
      "Status",
      "Due Date",
    ];

    const rows = filteredTasks.map((task) => [
      task.title,
      task.project,
      task.assignee,
      task.priority,
      task.status,
      task.dueDate,
    ]);

    const csvContent = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value || "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "worksphere-task-report.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="reports-page">
      <div className="reports-header">
        <div>
          <span className="reports-eyebrow">WORKSPACE INSIGHTS</span>
          <h1>Reports & Analytics</h1>
          <p>Track team productivity and project performance.</p>
        </div>

        <div className="reports-actions">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
          >
            <option value="all">All Tasks</option>
            <option value="7">Last 7 Days</option>
            <option value="30">Last 30 Days</option>
            <option value="90">Last 90 Days</option>
          </select>

          <button className="export-btn" onClick={handleExport}>
            <Download size={17} />
            Export CSV
          </button>
        </div>
      </div>

      <div className="reports-stats">
        <div className="report-stat-card">
          <div className="report-stat-icon purple">
            <ClipboardList size={22} />
          </div>
          <div>
            <span>Total Tasks</span>
            <h2>{totalTasks}</h2>
            <small>Tasks in selected range</small>
          </div>
        </div>

        <div className="report-stat-card">
          <div className="report-stat-icon green">
            <CheckCircle2 size={22} />
          </div>
          <div>
            <span>Completed</span>
            <h2>{completed}</h2>
            <small>{completionRate}% completion rate</small>
          </div>
        </div>

        <div className="report-stat-card">
          <div className="report-stat-icon orange">
            <Clock3 size={22} />
          </div>
          <div>
            <span>In Progress</span>
            <h2>{inProgress}</h2>
            <small>Currently being worked on</small>
          </div>
        </div>

        <div className="report-stat-card">
          <div className="report-stat-icon blue">
            <Users size={22} />
          </div>
          <div>
            <span>Team Members</span>
            <h2>{employees.length}</h2>
            <small>Registered team members</small>
          </div>
        </div>
      </div>

      <div className="reports-main-grid">
        <section className="report-panel">
          <div className="panel-heading">
            <div>
              <h3>Task Status Overview</h3>
              <p>Distribution of tasks by status</p>
            </div>
            <BarChart3 size={21} />
          </div>

          <div className="task-chart">
            <div className="chart-center">
              <strong>{totalTasks}</strong>
              <span>Total Tasks</span>
            </div>

            <div className="chart-legend">
              <div>
                <span className="legend-dot completed-dot"></span>
                Completed
                <strong>{completed}</strong>
              </div>
              <div>
                <span className="legend-dot progress-dot"></span>
                In Progress
                <strong>{inProgress}</strong>
              </div>
              <div>
                <span className="legend-dot todo-dot"></span>
                To Do
                <strong>{todo}</strong>
              </div>
            </div>
          </div>

          <div className="status-bars">
            <div className="status-bar-row">
              <div><span>Completed</span><strong>{completed}</strong></div>
              <div className="status-track">
                <div
                  className="status-fill completed-fill"
                  style={{ width: `${totalTasks ? (completed / totalTasks) * 100 : 0}%` }}
                />
              </div>
            </div>

            <div className="status-bar-row">
              <div><span>In Progress</span><strong>{inProgress}</strong></div>
              <div className="status-track">
                <div
                  className="status-fill progress-fill"
                  style={{ width: `${totalTasks ? (inProgress / totalTasks) * 100 : 0}%` }}
                />
              </div>
            </div>

            <div className="status-bar-row">
              <div><span>To Do</span><strong>{todo}</strong></div>
              <div className="status-track">
                <div
                  className="status-fill todo-fill"
                  style={{ width: `${totalTasks ? (todo / totalTasks) * 100 : 0}%` }}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="report-panel">
          <div className="panel-heading">
            <div>
              <h3>Project Performance</h3>
              <p>Completion progress by project</p>
            </div>
            <FolderKanban size={21} />
          </div>

          <div className="project-performance-list">
            {projectStats.length ? (
              projectStats.map((project) => (
                <div className="project-performance" key={project.name}>
                  <div className="project-performance-top">
                    <strong>{project.name}</strong>
                    <span>{project.progress}%</span>
                  </div>
                  <div className="status-track">
                    <div
                      className="status-fill project-fill"
                      style={{ width: `${project.progress}%` }}
                    />
                  </div>
                  <small>
                    {project.completed} of {project.total} tasks completed
                  </small>
                </div>
              ))
            ) : (
              <div className="report-empty">
                No project task data available.
              </div>
            )}
          </div>
        </section>
      </div>

      <div className="reports-main-grid">
        <section className="report-panel">
          <div className="panel-heading">
            <div>
              <h3>Employee Workload</h3>
              <p>Tasks assigned to each team member</p>
            </div>
            <Users size={21} />
          </div>

          <div className="employee-report-list">
            {employeeStats.length ? (
              employeeStats.map((employee) => (
                <div className="employee-report-row" key={employee.name}>
                  <div className="employee-avatar">
                    {employee.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="employee-report-info">
                    <strong>{employee.name}</strong>
                    <span>{employee.department}</span>
                  </div>
                  <div className="employee-task-count">
                    <strong>{employee.completed}/{employee.total}</strong>
                    <span>Completed</span>
                  </div>
                </div>
              ))
            ) : (
              <div className="report-empty">
                No employee records found.
              </div>
            )}
          </div>
        </section>

        <section className="report-panel">
          <div className="panel-heading">
            <div>
              <h3>Work Review Summary</h3>
              <p>Employee submission review status</p>
            </div>
            <FileCheck size={21} />
          </div>

          <div className="review-summary">
            <div className="review-summary-item">
              <div className="review-summary-icon pending">
                <Clock3 size={19} />
              </div>
              <div><span>Pending Reviews</span><strong>{pendingReviews}</strong></div>
            </div>

            <div className="review-summary-item">
              <div className="review-summary-icon approved">
                <CheckCircle2 size={19} />
              </div>
              <div><span>Approved Reviews</span><strong>{approvedReviews}</strong></div>
            </div>

            <div className="review-summary-item">
              <div className="review-summary-icon rejected">
                <AlertCircle size={19} />
              </div>
              <div><span>Rejected Reviews</span><strong>{rejectedReviews}</strong></div>
            </div>
          </div>

          <div className="insight-note">
            <TrendingUp size={19} />
            <p>
              Your team has completed {completionRate}% of the tasks in this
              report. Keep tracking progress to improve productivity.
            </p>
          </div>
        </section>
      </div>

      <div className="reports-footer">
        <span>WorkSphere Analytics</span>
        <span>Data is based on tasks, employees and reviews saved in this browser.</span>
      </div>
    </div>
  );
}

export default Reports;

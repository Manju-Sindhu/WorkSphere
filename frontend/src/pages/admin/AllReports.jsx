
import { useState } from "react";
import {
  BarChart3,
  Users,
  FolderKanban,
  CheckCircle2,
  Download,
} from "lucide-react";
import "./AllReports.css";

function AllReports() {
  const [reportType, setReportType] = useState("all");

  const reports = [
    { id: 1, project: "Website Development", manager: "Rahul", tasks: 20, completed: 15, progress: 75 },
    { id: 2, project: "Mobile Application", manager: "Amit", tasks: 18, completed: 9, progress: 50 },
    { id: 3, project: "CRM System", manager: "Priya", tasks: 25, completed: 25, progress: 100 },
    { id: 4, project: "E-Commerce Platform", manager: "Rohit", tasks: 15, completed: 3, progress: 20 },
  ];

  const filteredReports = reports.filter((report) => {
    if (reportType === "completed") return report.progress === 100;
    if (reportType === "progress") return report.progress > 0 && report.progress < 100;
    return true;
  });

  const downloadCSV = () => {
    const headings = ["Project", "Manager", "Total Tasks", "Completed Tasks", "Progress"];
    const rows = filteredReports.map((r) => [
      r.project, r.manager, r.tasks, r.completed, `${r.progress}%`
    ]);

    const csv = [headings, ...rows]
      .map((row) => row.map((value) => `"${value}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "worksphere-reports.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h2>Organization Reports</h2>
          <p>Overview of projects and task performance.</p>
        </div>
        <button className="admin-primary-btn" onClick={downloadCSV}>
          <Download size={18} /> Export CSV
        </button>
      </div>

      <div className="report-stats">
        <div className="report-card">
          <FolderKanban />
          <span>Total Projects</span>
          <h3>24</h3>
        </div>
        <div className="report-card">
          <Users />
          <span>Total Employees</span>
          <h3>86</h3>
        </div>
        <div className="report-card">
          <CheckCircle2 />
          <span>Completed Tasks</span>
          <h3>156</h3>
        </div>
        <div className="report-card">
          <BarChart3 />
          <span>Overall Progress</span>
          <h3>72%</h3>
        </div>
      </div>

      <div className="report-filter">
        <label htmlFor="reportType">Filter Reports</label>
        <select
          id="reportType"
          value={reportType}
          onChange={(e) => setReportType(e.target.value)}
        >
          <option value="all">All Projects</option>
          <option value="progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Project</th>
              <th>Manager</th>
              <th>Total Tasks</th>
              <th>Completed</th>
              <th>Progress</th>
            </tr>
          </thead>
          <tbody>
            {filteredReports.map((report) => (
              <tr key={report.id}>
                <td><strong>{report.project}</strong></td>
                <td>{report.manager}</td>
                <td>{report.tasks}</td>
                <td>{report.completed}</td>
                <td>
                  <div className="admin-progress">
                    <div style={{ width: `${report.progress}%` }} />
                  </div>
                  <small>{report.progress}%</small>
                </td>
              </tr>
            ))}
            {filteredReports.length === 0 && (
              <tr><td colSpan="5">No reports found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AllReports;

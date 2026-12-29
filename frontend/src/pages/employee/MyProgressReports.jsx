
import { useState } from "react";
import { FileText, Send, CheckCircle } from "lucide-react";
import "./MyProgressReports.css";

function MyProgressReports() {
  const [reports, setReports] = useState([
    {
      id: 1,
      project: "Website Development",
      date: "28 Dec 2026",
      completed: "Login page UI completed.",
      pending: "Backend API integration pending.",
      hours: 6,
      status: "Submitted",
    },
    {
      id: 2,
      project: "CRM System",
      date: "27 Dec 2026",
      completed: "Database testing completed.",
      pending: "No pending work.",
      hours: 5,
      status: "Submitted",
    },
  ]);

  const [form, setForm] = useState({
    project: "Website Development",
    completed: "",
    pending: "",
    hours: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.completed.trim() || !form.hours) {
      alert("Please fill completed work and working hours.");
      return;
    }

    const newReport = {
      id: Date.now(),
      ...form,
      date: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      status: "Submitted",
    };

    setReports((previous) => [newReport, ...previous]);

    setForm({
      project: "Website Development",
      completed: "",
      pending: "",
      hours: "",
    });

    alert("Progress report submitted successfully!");
  };

  return (
    <div className="employee-reports">
      <div className="employee-reports-header">
        <div>
          <h2>My Progress Reports</h2>
          <p>Submit your daily work progress and track previous reports.</p>
        </div>
      </div>

      <div className="employee-report-stats">
        <div>
          <FileText size={22} />
          <span>Total Reports</span>
          <h3>{reports.length}</h3>
        </div>
        <div>
          <CheckCircle size={22} />
          <span>Submitted Reports</span>
          <h3>{reports.filter(r => r.status === "Submitted").length}</h3>
        </div>
      </div>

      <div className="employee-report-form-card">
        <h3>Submit Daily Progress</h3>
        <p>Tell your manager what you worked on today.</p>

        <form onSubmit={handleSubmit}>
          <div className="employee-report-field">
            <label>Project</label>
            <select
              value={form.project}
              onChange={(e) => setForm({ ...form, project: e.target.value })}
            >
              <option>Website Development</option>
              <option>CRM System</option>
              <option>Mobile Application</option>
            </select>
          </div>

          <div className="employee-report-field">
            <label>Completed Work *</label>
            <textarea
              rows="4"
              placeholder="Describe the work you completed..."
              value={form.completed}
              onChange={(e) => setForm({ ...form, completed: e.target.value })}
              required
            />
          </div>

          <div className="employee-report-field">
            <label>Pending Work</label>
            <textarea
              rows="3"
              placeholder="Describe remaining work..."
              value={form.pending}
              onChange={(e) => setForm({ ...form, pending: e.target.value })}
            />
          </div>

          <div className="employee-report-field">
            <label>Working Hours *</label>
            <input
              type="number"
              min="1"
              max="24"
              placeholder="Enter hours"
              value={form.hours}
              onChange={(e) => setForm({ ...form, hours: e.target.value })}
              required
            />
          </div>

          <button type="submit" className="employee-report-submit">
            <Send size={17} /> Submit Report
          </button>
        </form>
      </div>

      <div className="employee-report-history">
        <h3>Report History</h3>

        {reports.map((report) => (
          <div className="employee-report-item" key={report.id}>
            <div className="employee-report-item-top">
              <div>
                <h4>{report.project}</h4>
                <span>{report.date}</span>
              </div>
              <span className="employee-report-status">{report.status}</span>
            </div>

            <p><strong>Completed:</strong> {report.completed}</p>
            <p><strong>Pending:</strong> {report.pending || "Not specified"}</p>
            <span className="employee-report-hours">
              Working Hours: {report.hours} hours
            </span>
          </div>
        ))}

        {reports.length === 0 && <p>No reports submitted yet.</p>}
      </div>
    </div>
  );
}

export default MyProgressReports;

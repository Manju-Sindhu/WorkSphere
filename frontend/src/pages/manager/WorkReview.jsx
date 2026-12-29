
import React, { useEffect, useMemo, useState } from "react";
import {
  ClipboardCheck,
  Search,
  CheckCircle2,
  Clock3,
  XCircle,
  Eye,
  X,
  MessageSquare,
  CalendarDays,
  UserRound,
  FolderKanban,
  FileText,
} from "lucide-react";
import "./WorkReview.css";

const initialReviews = [
  {
    id: 1,
    employee: "Rahul Sharma",
    email: "rahul@gmail.com",
    project: "WorkSphere Platform",
    title: "Login Page Development",
    description: "Completed responsive login and registration pages with form validation.",
    submittedDate: "2026-12-27",
    status: "Pending",
    feedback: "",
  },
  {
    id: 2,
    employee: "Priya Verma",
    email: "priya@gmail.com",
    project: "WorkSphere Platform",
    title: "Dashboard API Development",
    description: "Developed dashboard APIs and connected the statistics endpoints.",
    submittedDate: "2026-12-26",
    status: "Approved",
    feedback: "Good work. API structure is clear.",
  },
  {
    id: 3,
    employee: "Aman Kumar",
    email: "aman@gmail.com",
    project: "AI Attendance System",
    title: "Attendance UI Design",
    description: "Created attendance dashboard UI and responsive components.",
    submittedDate: "2026-12-25",
    status: "Rejected",
    feedback: "Please improve mobile responsiveness.",
  },
  {
    id: 4,
    employee: "Neha Singh",
    email: "neha@gmail.com",
    project: "Employee Portal",
    title: "Employee Profile Module",
    description: "Completed employee profile page with personal information section.",
    submittedDate: "2026-12-28",
    status: "Pending",
    feedback: "",
  },
];

function WorkReview() {
  const [reviews, setReviews] = useState(() => {
    try {
      const saved = localStorage.getItem("worksphere_reviews");
      return saved ? JSON.parse(saved) : initialReviews;
    } catch {
      return initialReviews;
    }
  });

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedReview, setSelectedReview] = useState(null);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    localStorage.setItem("worksphere_reviews", JSON.stringify(reviews));
  }, [reviews]);

  const pendingCount = reviews.filter(
    (item) => item.status === "Pending"
  ).length;

  const approvedCount = reviews.filter(
    (item) => item.status === "Approved"
  ).length;

  const rejectedCount = reviews.filter(
    (item) => item.status === "Rejected"
  ).length;

  const filteredReviews = useMemo(() => {
    return reviews.filter((item) => {
      const text = search.toLowerCase();

      const matchesSearch =
        item.employee.toLowerCase().includes(text) ||
        item.title.toLowerCase().includes(text) ||
        item.project.toLowerCase().includes(text);

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [reviews, search, statusFilter]);

  const openReview = (item) => {
    setSelectedReview(item);
    setFeedback(item.feedback || "");
  };

  const updateReview = (status) => {
    if (!selectedReview) return;

    if (status === "Rejected" && !feedback.trim()) {
      alert("Please enter feedback before rejecting the work.");
      return;
    }

    setReviews((current) =>
      current.map((item) =>
        item.id === selectedReview.id
          ? {
              ...item,
              status,
              feedback: feedback.trim(),
              reviewedDate: new Date().toISOString().slice(0, 10),
            }
          : item
      )
    );

    setSelectedReview(null);
    setFeedback("");
  };

  const formatDate = (date) => {
    if (!date) return "Not available";

    return new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="work-review-page">

      {/* Header */}
      <div className="review-page-header">
        <div>
          <div className="review-breadcrumb">
            <ClipboardCheck size={15} />
            <span>Workspace</span>
            <span>/</span>
            <strong>Work Review</strong>
          </div>

          <h1>Work Review & Approval</h1>
          <p>Review employee submissions and provide feedback.</p>
        </div>
      </div>

      {/* Statistics */}
      <div className="review-stats-grid">

        <div className="review-stat-card">
          <div className="review-stat-icon review-total">
            <FileText size={22} />
          </div>
          <div>
            <span>Total Submissions</span>
            <h2>{reviews.length}</h2>
          </div>
        </div>

        <div className="review-stat-card">
          <div className="review-stat-icon review-pending">
            <Clock3 size={22} />
          </div>
          <div>
            <span>Pending Review</span>
            <h2>{pendingCount}</h2>
          </div>
        </div>

        <div className="review-stat-card">
          <div className="review-stat-icon review-approved">
            <CheckCircle2 size={22} />
          </div>
          <div>
            <span>Approved</span>
            <h2>{approvedCount}</h2>
          </div>
        </div>

        <div className="review-stat-card">
          <div className="review-stat-icon review-rejected">
            <XCircle size={22} />
          </div>
          <div>
            <span>Rejected</span>
            <h2>{rejectedCount}</h2>
          </div>
        </div>

      </div>

      {/* Review Content */}
      <div className="review-content-card">

        <div className="review-content-heading">
          <div>
            <h2>Employee Submissions</h2>
            <p>Check submitted work and manage approval status.</p>
          </div>

          <span className="review-count-label">
            {filteredReviews.length} Submissions
          </span>
        </div>

        {/* Filters */}
        <div className="review-toolbar">

          <div className="review-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search employee, project or task..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Submissions</option>
            <option value="Pending">Pending</option>
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>

        </div>

        {/* Table */}
        <div className="review-table-wrapper">
          <table className="review-table">

            <thead>
              <tr>
                <th>Employee</th>
                <th>Submitted Work</th>
                <th>Project</th>
                <th>Submitted Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredReviews.map((item) => (
                <tr key={item.id}>

                  <td>
                    <div className="review-employee">
                      <div className="review-avatar">
                        {item.employee.charAt(0)}
                      </div>
                      <div>
                        <strong>{item.employee}</strong>
                        <span>{item.email}</span>
                      </div>
                    </div>
                  </td>

                  <td>
                    <div className="review-task-name">
                      <strong>{item.title}</strong>
                      <span>{item.description}</span>
                    </div>
                  </td>

                  <td>
                    <div className="review-project">
                      <FolderKanban size={15} />
                      {item.project}
                    </div>
                  </td>

                  <td>
                    <div className="review-date">
                      <CalendarDays size={14} />
                      {formatDate(item.submittedDate)}
                    </div>
                  </td>

                  <td>
                    <span className={`review-status status-${item.status.toLowerCase()}`}>
                      {item.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="review-view-btn"
                      onClick={() => openReview(item)}
                    >
                      <Eye size={15} />
                      Review
                    </button>
                  </td>

                </tr>
              ))}

              {filteredReviews.length === 0 && (
                <tr>
                  <td colSpan="6">
                    <div className="review-empty">
                      <ClipboardCheck size={38} />
                      <h3>No submissions found</h3>
                      <p>Try changing your search or status filter.</p>
                    </div>
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>
      </div>

      {/* Review Modal */}
      {selectedReview && (
        <div
          className="review-modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedReview(null);
            }
          }}
        >
          <div className="review-modal">

            <div className="review-modal-header">
              <div>
                <span>WORK SUBMISSION</span>
                <h2>Review Employee Work</h2>
                <p>Check the details and provide your decision.</p>
              </div>

              <button
                type="button"
                className="review-modal-close"
                onClick={() => setSelectedReview(null)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="review-detail-box">

              <div className="review-detail-row">
                <UserRound size={17} />
                <div>
                  <span>Employee</span>
                  <strong>{selectedReview.employee}</strong>
                </div>
              </div>

              <div className="review-detail-row">
                <FileText size={17} />
                <div>
                  <span>Submitted Work</span>
                  <strong>{selectedReview.title}</strong>
                </div>
              </div>

              <div className="review-detail-row">
                <FolderKanban size={17} />
                <div>
                  <span>Project</span>
                  <strong>{selectedReview.project}</strong>
                </div>
              </div>

              <div className="review-detail-row">
                <CalendarDays size={17} />
                <div>
                  <span>Submission Date</span>
                  <strong>{formatDate(selectedReview.submittedDate)}</strong>
                </div>
              </div>

            </div>

            <div className="review-description-box">
              <h3>Work Description</h3>
              <p>{selectedReview.description}</p>
            </div>

            <div className="review-feedback-field">
              <label>
                <MessageSquare size={15} />
                Manager Feedback
              </label>

              <textarea
                rows="4"
                placeholder="Write your feedback for the employee..."
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
              />
            </div>

            {selectedReview.status !== "Pending" && (
              <p className="review-already-processed">
                Current status: {selectedReview.status}. You can update the decision.
              </p>
            )}

            <div className="review-modal-actions">

              <button
                type="button"
                className="review-cancel-btn"
                onClick={() => setSelectedReview(null)}
              >
                Close
              </button>

              <button
                type="button"
                className="review-reject-btn"
                onClick={() => updateReview("Rejected")}
              >
                <XCircle size={16} />
                Reject
              </button>

              <button
                type="button"
                className="review-approve-btn"
                onClick={() => updateReview("Approved")}
              >
                <CheckCircle2 size={16} />
                Approve
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default WorkReview;

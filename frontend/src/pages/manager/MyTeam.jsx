
import React, { useEffect, useMemo, useState } from "react";
import {
  Users,
  UserPlus,
  Search,
  Pencil,
  Trash2,
  X,
  Mail,
  BriefcaseBusiness,
  FolderKanban,
  CheckCircle2,
  Clock3,
  UserRound,
} from "lucide-react";
import "./MyTeam.css";

const initialEmployees = [
  {
    id: 1,
    name: "Rahul Sharma",
    email: "rahul@gmail.com",
    role: "Frontend Developer",
    department: "Development",
    status: "Active",
    project: "WorkSphere Platform",
  },
  {
    id: 2,
    name: "Priya Verma",
    email: "priya@gmail.com",
    role: "Backend Developer",
    department: "Development",
    status: "Active",
    project: "WorkSphere Platform",
  },
  {
    id: 3,
    name: "Aman Kumar",
    email: "aman@gmail.com",
    role: "UI/UX Designer",
    department: "Design",
    status: "Active",
    project: "AI Attendance System",
  },
  {
    id: 4,
    name: "Neha Singh",
    email: "neha@gmail.com",
    role: "Software Tester",
    department: "Testing",
    status: "Inactive",
    project: "Employee Portal",
  },
  {
    id: 5,
    name: "Rohit Mehta",
    email: "rohit@gmail.com",
    role: "Data Analyst",
    department: "Analytics",
    status: "Active",
    project: "Analytics Dashboard",
  },
];

const emptyForm = {
  name: "",
  email: "",
  role: "",
  department: "Development",
  status: "Active",
  project: "WorkSphere Platform",
};

function MyTeam() {
  const [employees, setEmployees] = useState(() => {
    try {
      const saved = localStorage.getItem("worksphere_employees");
      return saved ? JSON.parse(saved) : initialEmployees;
    } catch {
      return initialEmployees;
    }
  });

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    localStorage.setItem(
      "worksphere_employees",
      JSON.stringify(employees)
    );
  }, [employees]);

  const activeCount = employees.filter(
    (employee) => employee.status === "Active"
  ).length;

  const inactiveCount = employees.filter(
    (employee) => employee.status === "Inactive"
  ).length;

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        employee.name.toLowerCase().includes(searchText) ||
        employee.email.toLowerCase().includes(searchText) ||
        employee.role.toLowerCase().includes(searchText) ||
        employee.department.toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === "All" ||
        employee.status === statusFilter;

      const matchesDepartment =
        departmentFilter === "All" ||
        employee.department === departmentFilter;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesDepartment
      );
    });
  }, [employees, search, statusFilter, departmentFilter]);

  const openCreateModal = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (employee) => {
    setEditingId(employee.id);
    setForm({ ...employee });
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.role.trim()
    ) {
      alert("Please fill all required fields.");
      return;
    }

    const emailExists = employees.some(
      (employee) =>
        employee.email.toLowerCase() ===
          form.email.trim().toLowerCase() &&
        employee.id !== editingId
    );

    if (emailExists) {
      alert("This email is already registered.");
      return;
    }

    if (editingId !== null) {
      setEmployees((current) =>
        current.map((employee) =>
          employee.id === editingId
            ? { ...form, id: editingId }
            : employee
        )
      );
    } else {
      setEmployees((current) => [
        { ...form, id: Date.now() },
        ...current,
      ]);
    }

    setShowModal(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const deleteEmployee = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (confirmed) {
      setEmployees((current) =>
        current.filter((employee) => employee.id !== id)
      );
    }
  };

  const getInitials = (name) => {
    return name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
  };

  return (
    <div className="my-team-page">

      {/* Header */}
      <div className="team-page-header">
        <div>
          <div className="team-breadcrumb">
            <Users size={15} />
            <span>Workspace</span>
            <span>/</span>
            <strong>My Team</strong>
          </div>

          <h1>My Team</h1>
          <p>
            Manage your employees and monitor your team members.
          </p>
        </div>

        <button
          className="team-add-btn"
          onClick={openCreateModal}
        >
          <UserPlus size={18} />
          Add Employee
        </button>
      </div>

      {/* Statistics */}
      <div className="team-stats-grid">

        <div className="team-stat-card">
          <div className="team-stat-icon team-blue">
            <Users size={22} />
          </div>
          <div>
            <span>Total Employees</span>
            <h2>{employees.length}</h2>
          </div>
        </div>

        <div className="team-stat-card">
          <div className="team-stat-icon team-green">
            <CheckCircle2 size={22} />
          </div>
          <div>
            <span>Active Employees</span>
            <h2>{activeCount}</h2>
          </div>
        </div>

        <div className="team-stat-card">
          <div className="team-stat-icon team-orange">
            <Clock3 size={22} />
          </div>
          <div>
            <span>Inactive Employees</span>
            <h2>{inactiveCount}</h2>
          </div>
        </div>

        <div className="team-stat-card">
          <div className="team-stat-icon team-purple">
            <FolderKanban size={22} />
          </div>
          <div>
            <span>Departments</span>
            <h2>
              {new Set(
                employees.map((employee) => employee.department)
              ).size}
            </h2>
          </div>
        </div>

      </div>

      {/* Employee List */}
      <div className="team-content-card">

        <div className="team-content-heading">
          <div>
            <h2>Team Members</h2>
            <p>View and manage all your team employees.</p>
          </div>

          <span className="team-total-label">
            {filteredEmployees.length} Employees
          </span>
        </div>

        {/* Toolbar */}
        <div className="team-toolbar">

          <div className="team-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search name, email, role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={departmentFilter}
            onChange={(e) =>
              setDepartmentFilter(e.target.value)
            }
            aria-label="Filter by department"
          >
            <option value="All">All Departments</option>
            <option value="Development">Development</option>
            <option value="Design">Design</option>
            <option value="Testing">Testing</option>
            <option value="Analytics">Analytics</option>
            <option value="Marketing">Marketing</option>
            <option value="HR">HR</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by status"
          >
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>

        </div>

        {/* Employee Cards */}
        <div className="team-members-grid">

          {filteredEmployees.map((employee) => (
            <div className="team-member-card" key={employee.id}>

              <div className="team-member-top">
                <div className="team-member-avatar">
                  {getInitials(employee.name)}
                </div>

                <span
                  className={`team-status ${
                    employee.status === "Active"
                      ? "employee-active"
                      : "employee-inactive"
                  }`}
                >
                  {employee.status}
                </span>
              </div>

              <div className="team-member-info">
                <h3>{employee.name}</h3>
                <p>{employee.role}</p>
              </div>

              <div className="team-member-details">

                <div>
                  <Mail size={15} />
                  <span>{employee.email}</span>
                </div>

                <div>
                  <BriefcaseBusiness size={15} />
                  <span>{employee.department}</span>
                </div>

                <div>
                  <FolderKanban size={15} />
                  <span>{employee.project}</span>
                </div>

              </div>

              <div className="team-member-actions">

                <button
                  className="team-edit-btn"
                  onClick={() => openEditModal(employee)}
                >
                  <Pencil size={15} />
                  Edit
                </button>

                <button
                  className="team-delete-btn"
                  onClick={() => deleteEmployee(employee.id)}
                  title="Delete employee"
                >
                  <Trash2 size={15} />
                </button>

              </div>

            </div>
          ))}

          {filteredEmployees.length === 0 && (
            <div className="team-empty-state">
              <UserRound size={40} />
              <h3>No employees found</h3>
              <p>
                Try changing your search or filters, or add a new employee.
              </p>
            </div>
          )}

        </div>
      </div>

      {/* Add / Edit Modal */}
      {showModal && (
        <div
          className="team-modal-overlay"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setShowModal(false);
            }
          }}
        >
          <div className="team-modal">

            <div className="team-modal-header">
              <div>
                <span>EMPLOYEE MANAGEMENT</span>
                <h2>
                  {editingId !== null
                    ? "Edit Employee"
                    : "Add New Employee"}
                </h2>
                <p>Enter employee information below.</p>
              </div>

              <button
                type="button"
                className="team-modal-close"
                onClick={() => setShowModal(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>

              <label>Employee Name *</label>
              <input
                type="text"
                placeholder="Enter employee name"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                required
              />

              <label>Email Address *</label>
              <input
                type="email"
                placeholder="Enter email address"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                required
              />

              <label>Job Role *</label>
              <input
                type="text"
                placeholder="Example: Frontend Developer"
                value={form.role}
                onChange={(e) =>
                  setForm({ ...form, role: e.target.value })
                }
                required
              />

              <label>Department</label>
              <select
                value={form.department}
                onChange={(e) =>
                  setForm({
                    ...form,
                    department: e.target.value,
                  })
                }
              >
                <option>Development</option>
                <option>Design</option>
                <option>Testing</option>
                <option>Analytics</option>
                <option>Marketing</option>
                <option>HR</option>
              </select>

              <label>Assigned Project</label>
              <select
                value={form.project}
                onChange={(e) =>
                  setForm({ ...form, project: e.target.value })
                }
              >
                <option>WorkSphere Platform</option>
                <option>AI Attendance System</option>
                <option>Employee Portal</option>
                <option>Analytics Dashboard</option>
                <option>Not Assigned</option>
              </select>

              <label>Employee Status</label>
              <select
                value={form.status}
                onChange={(e) =>
                  setForm({ ...form, status: e.target.value })
                }
              >
                <option>Active</option>
                <option>Inactive</option>
              </select>

              <div className="team-modal-actions">
                <button
                  type="button"
                  className="team-cancel-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="team-submit-btn"
                >
                  <UserPlus size={17} />
                  {editingId !== null
                    ? "Save Changes"
                    : "Add Employee"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

export default MyTeam;

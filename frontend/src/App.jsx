
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from "react-router-dom";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import DashboardLayout from "./layouts/DashboardLayout";

import AdminDashboard from "./pages/admin/AdminDashboard";
import AllUsers from "./pages/admin/AllUsers";
import AddUser from "./pages/admin/AddUser";
import AllProjects from "./pages/admin/AllProjects";
import ProjectAssignments from "./pages/admin/ProjectAssignments";
import RolesPermissions from "./pages/admin/RolesPermissions";
import AllReports from "./pages/admin/AllReports";


import ManagerDashboard from "./pages/manager/ManagerDashboard";
import MyProjects from "./pages/manager/MyProjects";
import Tasks from "./pages/manager/Tasks";
import KanbanBoard from "./pages/manager/KanbanBoard";
import MyTeam from "./pages/manager/MyTeam";
import WorkReview from "./pages/manager/WorkReview";
import Reports from "./pages/manager/Reports";

import EmployeeDashboard from "./pages/employee/EmployeeDashboard";
import EmployeeMyProjects from "./pages/employee/MyProjects";
import MyTasks from "./pages/employee/MyTasks";
import MyProgressReports from "./pages/employee/MyProgressReports";

const getUser = () => {
  try {
    return JSON.parse(sessionStorage.getItem("worksphere_user"));
  } catch {
    return null;
  }
};

function ProtectedRoute({ allowedRoles }) {
  const token = sessionStorage.getItem("worksphere_token");
  const user = getUser();

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    if (user.role === "admin") {
      return <Navigate to="/admin/dashboard" replace />;
    }

    if (user.role === "manager") {
      return <Navigate to="/manager/dashboard" replace />;
    }

    if (user.role === "employee") {
      return <Navigate to="/employee/dashboard" replace />;
    }

    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Admin Routes */}
        <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
          <Route path="/admin" element={<DashboardLayout />}>
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="users" element={<AllUsers />} />
            <Route path="add-user" element={<AddUser />} />
            <Route path="projects" element={<AllProjects />} />
            <Route path="assignments" element={<ProjectAssignments />} />
            <Route path="roles" element={<RolesPermissions />} />
            <Route path="reports" element={<AllReports />} />
          </Route>
        </Route>

        {/* Manager Routes */}
        <Route element={<ProtectedRoute allowedRoles={["manager"]} />}>
          <Route path="/manager" element={<DashboardLayout />}>
            <Route path="dashboard" element={<ManagerDashboard />} />
            <Route path="projects" element={<MyProjects />} />
            <Route path="tasks" element={<Tasks />} />
            <Route path="kanban" element={<KanbanBoard />} />
            <Route path="team" element={<MyTeam />} />
            <Route path="review" element={<WorkReview />} />
            <Route path="reports" element={<Reports />} />
          </Route>
        </Route>

        {/* Employee Routes */}
      <Route element={<ProtectedRoute allowedRoles={["employee"]} />}>
  <Route path="/employee" element={<DashboardLayout />}>
    <Route path="dashboard" element={<EmployeeDashboard />} />
<Route path="projects" element={<EmployeeMyProjects />} />
    <Route path="tasks" element={<MyTasks />} />
    <Route path="reports" element={<MyProgressReports />} />
  </Route>
</Route>

        <Route path="*" element={<h1>404 - Page Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

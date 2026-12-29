
import { NavLink, useNavigate } from "react-router-dom";
import "./Sidebar.css";

import {
  LayoutDashboard,
  FolderKanban,
  Users,
  CheckSquare,
  Columns3,
  ClipboardCheck,
  BarChart3,
  LogOut,
  BriefcaseBusiness,
  UserPlus,
  ShieldCheck,
  UserRoundCheck,
} from "lucide-react";

function Sidebar() {
  const navigate = useNavigate();

  // Logged-in user
  let user = null;

  try {
    user = JSON.parse(sessionStorage.getItem("worksphere_user"));
  } catch {
    user = null;
  }

  const role = user?.role || "employee";

  // Role-wise menu
  const menus = {
    admin: [
      {
        name: "Dashboard",
        path: "/admin/dashboard",
        icon: LayoutDashboard,
      },
      {
        name: "All Users",
        path: "/admin/users",
        icon: Users,
      },
      {
        name: "Add User",
        path: "/admin/add-user",
        icon: UserPlus,
      },
      {
        name: "All Projects",
        path: "/admin/projects",
        icon: FolderKanban,
      },
      {
        name: "Project Assignments",
        path: "/admin/assignments",
        icon: UserRoundCheck,
      },
      {
        name: "Roles & Permissions",
        path: "/admin/roles",
        icon: ShieldCheck,
      },
      {
        name: "All Reports",
        path: "/admin/reports",
        icon: BarChart3,
      },
    ],

    manager: [
      {
        name: "Dashboard",
        path: "/manager/dashboard",
        icon: LayoutDashboard,
      },
      {
        name: "My Projects",
        path: "/manager/projects",
        icon: FolderKanban,
      },
      {
        name: "My Team",
        path: "/manager/team",
        icon: Users,
      },
      {
        name: "Tasks",
        path: "/manager/tasks",
        icon: CheckSquare,
      },
      {
        name: "Kanban Board",
        path: "/manager/kanban",
        icon: Columns3,
      },
      {
        name: "Work Review",
        path: "/manager/review",
        icon: ClipboardCheck,
      },
      {
        name: "Reports",
        path: "/manager/reports",
        icon: BarChart3,
      },
    ],

    employee: [
      {
        name: "Dashboard",
        path: "/employee/dashboard",
        icon: LayoutDashboard,
      },
    ],
  };

  const menuItems = menus[role] || menus.employee;

  const handleLogout = () => {
    const confirmLogout = window.confirm(
      "Are you sure you want to logout?"
    );

    if (confirmLogout) {
      sessionStorage.removeItem("worksphere_token");
      sessionStorage.removeItem("worksphere_user");
      navigate("/login", { replace: true });
    }
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <BriefcaseBusiness size={28} />
        <h2>WorkSphere</h2>
      </div>

      <div className="sidebar-role">
        <span>{role.toUpperCase()} PANEL</span>
      </div>

      <div className="sidebar-menu">
        <p className="menu-title">MAIN MENU</p>

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              to={item.path}
              key={item.name}
              end
              className={({ isActive }) =>
                isActive ? "menu-link active" : "menu-link"
              }
            >
              <Icon size={20} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </div>

      <div className="sidebar-bottom">
        <button
          className="logout-button"
          onClick={handleLogout}
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;

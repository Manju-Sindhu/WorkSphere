
import { useState } from "react";
import { ShieldCheck } from "lucide-react";
import "./RolesPermissions.css";

function RolesPermissions() {
  const [selectedRole, setSelectedRole] = useState("manager");

  const permissions = [
    { name: "View Dashboard", admin: true, manager: true, employee: true },
    { name: "View Projects", admin: true, manager: true, employee: true },
    { name: "Create Project", admin: true, manager: true, employee: false },
    { name: "Delete Project", admin: true, manager: true, employee: false },
    { name: "Create Tasks", admin: true, manager: true, employee: false },
    { name: "Assign Tasks", admin: true, manager: true, employee: false },
    { name: "Update Task Status", admin: true, manager: true, employee: true },
    { name: "Manage Users", admin: true, manager: false, employee: false },
    { name: "Manage Roles", admin: true, manager: false, employee: false },
    { name: "View All Reports", admin: true, manager: false, employee: false },
    { name: "View Own Task Reports", admin: true, manager: true, employee: true },
  ];

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h2>Roles & Permissions</h2>
          <p>View organization roles and their access permissions.</p>
        </div>
      </div>

      <div className="roles-info">
        <ShieldCheck size={25} />
        <div>
          <strong>Access Control</strong>
          <p>Review permissions for Admin, Manager and Employee roles.</p>
        </div>
      </div>

      <div className="role-selector">
        {["admin", "manager", "employee"].map((role) => (
          <button
            key={role}
            className={selectedRole === role ? "selected" : ""}
            onClick={() => setSelectedRole(role)}
          >
            {role.charAt(0).toUpperCase() + role.slice(1)}
          </button>
        ))}
      </div>

      <div className="admin-table-wrapper">
        <table className="admin-table permissions-table">
          <thead>
            <tr>
              <th>Permission</th>
              <th>Admin</th>
              <th>Manager</th>
              <th>Employee</th>
            </tr>
          </thead>
          <tbody>
            {permissions.map((permission) => (
              <tr key={permission.name}>
                <td><strong>{permission.name}</strong></td>
                {["admin", "manager", "employee"].map((role) => (
                  <td key={role}>
                    {permission[role] ? (
                      <span className="permission-yes">Allowed</span>
                    ) : (
                      <span className="permission-no">Denied</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="selected-role-info">
        Selected role: <strong>{selectedRole.toUpperCase()}</strong>
        <p>This page currently displays the permission matrix. Saving permission changes will be implemented with backend integration.</p>
      </div>
    </div>
  );
}

export default RolesPermissions;


import { useEffect, useState } from "react";
import { apiRequest } from "../../services/api";
import "./AllUsers.css";

function AllUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await apiRequest("/admin/users");
      setUsers(data.users || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="all-users-page">
      <div className="all-users-header">
        <div>
          <h2>All Users</h2>
          <p>Manage all managers and employees in your organization.</p>
        </div>

        <button className="refresh-btn" onClick={fetchUsers}>
          Refresh Users
        </button>
      </div>

      {loading && <div className="users-loading">Loading users...</div>}

      {error && <div className="users-error">{error}</div>}

      {!loading && !error && (
        <div className="users-table-container">
          <table className="users-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>
                    <span className="user-role">{user.role}</span>
                  </td>
                  <td>
                    <span className={`user-status ${user.status}`}>
                      {user.status}
                    </span>
                  </td>
                </tr>
              ))}

              {users.length === 0 && (
                <tr>
                  <td colSpan="5" className="no-users">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AllUsers;

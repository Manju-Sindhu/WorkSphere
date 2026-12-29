
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, BriefcaseBusiness } from "lucide-react";
import "./Login.css";
import { Link } from "react-router-dom";
import { apiRequest } from "../../services/api";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();


const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const data = await apiRequest("/auth/login", {
      method: "POST",
      body: JSON.stringify({
        email: email.trim(),
        password,
      }),
    });

    sessionStorage.setItem("worksphere_token", data.token);

    sessionStorage.setItem(
      "worksphere_user",
      JSON.stringify(data.user)
    );

    alert(`Welcome ${data.user.name}! Login successful.`);

    // Role-based dashboard navigation
    if (data.user.role === "admin") {
      navigate("/admin/dashboard");
    } else if (data.user.role === "manager") {
      navigate("/manager/dashboard");
    } else if (data.user.role === "employee") {
      navigate("/employee/dashboard");
    } else {
      alert("Invalid user role.");
    }

  } catch (error) {
    alert(error.message);
  }
};


  return (
    <div className="login-container">
      <div className="login-card">

        <div className="brand">
          <div className="brand-icon">
            <BriefcaseBusiness size={30} />
          </div>

          <h1>WorkSphere</h1>
          <p>Manage work. Achieve more.</p>
        </div>

        <div className="login-heading">
          <h2>Welcome Back!</h2>
          <p>Please login to your account</p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>

            <div className="password-field">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button
                type="button"
                className="eye-button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>
          </div>

          <button type="submit" className="login-button">
            Sign In
          </button>
          <p className="login-footer">
  Don't have an account? <Link to="/register">Create Account</Link>
</p>

        </form>

        <p className="login-footer">
          © 2026 WorkSphere. All rights reserved.
        </p>

      </div>
    </div>
  );
}

export default Login;

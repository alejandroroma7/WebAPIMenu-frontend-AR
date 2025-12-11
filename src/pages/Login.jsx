import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axiosApi";
import { AuthContext } from "../auth/AuthContext";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post("/Authentication/Login", {
        username,
        password,
      });

      const token = res.data.token;
      const payload = JSON.parse(atob(token.split(".")[1]));
      const role = payload["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];
      login(token, role);
      navigate("/menu");
    } catch (err) {
      alert(err?.response?.data?.message || "Login error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Username"
          />
        </div>
        <div>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
          />
        </div>
        <div>
          <button className="loginButton" type="submit" disabled={loading}>
            {loading ? "Entering..." : "Login"}
          </button>
        </div>
        <div>
          <p>
            {" "}
            Don't have an account?{" "}
            <Link to="/register" style={{ color: "blue" }}>
              Create account
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}

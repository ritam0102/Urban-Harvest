import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { login } from "../store/slices/authSlice";
import "../styles/login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { error, isAuthenticated } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleLogin = async (event) => {
    event.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      dispatch(login({ email, password }));
      setIsLoading(false);
    }, 500);
  };

  if (isAuthenticated) {
    return null;
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <span className="brand-mark">UH</span>
          <h1>Urban Harvest</h1>
          <p>Operations dashboard for local produce delivery</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          <div className="form-group">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              placeholder="admin@urbanharvest.com"
              value={email}
              onChange={event => setEmail(event.target.value)}
              autoComplete="email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <div className="password-input-group">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={event => setPassword(event.target.value)}
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <div className="form-group checkbox">
            <input id="remember" type="checkbox" defaultChecked />
            <label htmlFor="remember">Remember me</label>
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="login-btn" disabled={isLoading}>
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div className="demo-credentials">
          <p className="demo-text">Demo credentials</p>
          <p>Email: <code>admin@urbanharvest.com</code></p>
          <p>Password: <code>admin123</code></p>
        </div>
      </div>

      <aside className="login-status-panel" aria-label="Today's store status">
        <p className="section-eyebrow">Today's route board</p>
        <h2>Fresh inventory, packed orders, and delivery alerts in one place.</h2>
        <div className="route-summary">
          <div>
            <span>4</span>
            <p>open deliveries</p>
          </div>
          <div>
            <span>3</span>
            <p>low-stock items</p>
          </div>
          <div>
            <span>97%</span>
            <p>on-time pack rate</p>
          </div>
        </div>
      </aside>
    </div>
  );
};

export default Login;

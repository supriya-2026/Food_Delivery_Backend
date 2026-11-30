
import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import { User, Mail, Lock } from "lucide-react";

function Auth() {
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");
    setLoading(true);

    try {
      const endpoint = isLogin
        ? "http://localhost:5000/api/customers/login"
        : "http://localhost:5000/api/customers/register";

      const payload = isLogin
        ? { email, password }
        : { name, email, password };

      const response = await axios.post(endpoint, payload);

      const data = response.data;

      // Backend response mein token ka path check karein
      const token =
        data.token ||
        data.data?.token ||
        data.accessToken;

      const customer =
        data.customer ||
        data.user ||
        data.data?.customer ||
        data.data?.user;

      if (isLogin) {
        if (!token) {
          setError("Login successful, but JWT token was not received.");
          return;
        }

        localStorage.setItem("token", token);

        if (customer) {
          localStorage.setItem(
            "customer",
            JSON.stringify(customer)
          );
        }

        setMessage("Login successful!");

        navigate("/");
      } else {
        setMessage("Registration successful! Please login.");

        setIsLogin(true);
        setName("");
        setEmail("");
        setPassword("");
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <Link to="/" className="auth-logo">
          Speedy <span>Eats</span>
        </Link>

        <h1>{isLogin ? "Welcome Back!" : "Create Account"}</h1>

        <p className="auth-subtitle">
          {isLogin
            ? "Login to order your favourite food."
            : "Register to start ordering delicious food."}
        </p>

        <div className="auth-tabs">
          <button
            type="button"
            className={isLogin ? "active" : ""}
            onClick={() => {
              setIsLogin(true);
              setError("");
              setMessage("");
            }}
          >
            Login
          </button>

          <button
            type="button"
            className={!isLogin ? "active" : ""}
            onClick={() => {
              setIsLogin(false);
              setError("");
              setMessage("");
            }}
          >
            Register
          </button>
        </div>

        {message && (
          <div className="auth-success">{message}</div>
        )}

        {error && (
          <div className="auth-error">{error}</div>
        )}

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="auth-input-group">
              <User size={18} />

              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}

          <div className="auth-input-group">
            <Mail size={18} />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="auth-input-group">
            <Lock size={18} />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={6}
              required
            />
          </div>

          <button
            type="submit"
            className="auth-submit-btn"
            disabled={loading}
          >
            {loading
              ? "Please wait..."
              : isLogin
              ? "Login"
              : "Create Account"}
          </button>
        </form>

        <p className="auth-bottom-text">
          {isLogin
            ? "Don't have an account?"
            : "Already have an account?"}

          <button
            type="button"
            onClick={() => {
              setIsLogin(!isLogin);
              setError("");
              setMessage("");
            }}
          >
            {isLogin ? " Register" : " Login"}
          </button>
        </p>
      </div>
    </div>
  );
}

export default Auth;

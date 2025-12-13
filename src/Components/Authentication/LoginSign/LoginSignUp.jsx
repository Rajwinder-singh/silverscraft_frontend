import React, { useState } from "react";
import "./LoginSignUp.css";
import { Link, useNavigate } from "react-router-dom";
import axios from "../../../config/api";
import toast from "react-hot-toast";

const LoginSignUp = () => {
  const [activeTab, setActiveTab] = useState("tabButton1");

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const [signupUsername, setSignupUsername] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupPhone, setSignupPhone] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // SUCCESS POPUP STATES
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  const navigate = useNavigate();

  // VALIDATION HELPERS
  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);
  const validatePhone = (phone) => /^[0-9]{10}$/.test(phone);
  const validatePassword = (password) => password.length >= 6;

  // ----------------------------------------
  // LOGIN HANDLER
  // ----------------------------------------
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!validateEmail(loginEmail)) return setError("Enter a valid email.");
    if (!loginPassword.trim()) return setError("Password is required.");

    setLoading(true);

    try {
      const response = await axios.post("/auth/login", {
        email: loginEmail,
        password: loginPassword,
      });

      localStorage.setItem("token", response.data.token);

      // Show popup instead of navigate immediately
      setSuccessMessage("Login Successful!");
      setShowSuccessPopup(true);

      setTimeout(() => navigate("/dashboard"), 2000);

    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed");
    }

    setLoading(false);
  };

  // ----------------------------------------
  // SIGNUP HANDLER
  // ----------------------------------------
  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    if (!signupUsername.trim()) return setError("Username is required.");
    if (!validateEmail(signupEmail)) return setError("Enter a valid email.");
    if (!validatePassword(signupPassword))
      return setError("Password must be at least 6 characters.");
    if (!validatePhone(signupPhone))
      return setError("Phone number must be exactly 10 digits.");

    setLoading(true);

    try {
      const response = await axios.post("/auth/signup", {
        name: signupUsername,
        email: signupEmail,
        password: signupPassword,
        phone_number: signupPhone,
      });

      // Show success popup
      setSuccessMessage("Signup Successful!");
      setShowSuccessPopup(true);

      setTimeout(() => navigate("/dashboard"), 2000);

    } catch (err) {
      toast.error(err.response?.data?.message || "Signup failed");
    }

    setLoading(false);
  };

  return (
    <>
      <div className="loginSignUpSection">
        <div className="loginSignUpContainer">
          <div className="loginSignUpTabs">
            <p
              onClick={() => setActiveTab("tabButton1")}
              className={activeTab === "tabButton1" ? "active" : ""}
            >
              Login
            </p>
            <p
              onClick={() => setActiveTab("tabButton2")}
              className={activeTab === "tabButton2" ? "active" : ""}
            >
              Register
            </p>
          </div>

          <div className="loginSignUpTabsContent">

            {/* ---------------- LOGIN ---------------- */}
            {activeTab === "tabButton1" && (
              <div className="loginSignUpTabsContentLogin">
                <form onSubmit={handleLogin}>
                  <input
                    type="email"
                    placeholder="Email address *"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                  />

                  <input
                    type="password"
                    placeholder="Password *"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                  />

                  {error && <p className="error">{error}</p>}

                  <button type="submit" disabled={loading}>
                    {loading ? "Logging in..." : "Log In"}
                  </button>
                </form>

                <div className="loginSignUpTabsContentLoginText">
                  <p>
                    No account yet?{" "}
                    <span onClick={() => setActiveTab("tabButton2")}>
                      Create Account
                    </span>
                  </p>
                </div>
              </div>
            )}

            {/* ---------------- REGISTER ---------------- */}
            {activeTab === "tabButton2" && (
              <div className="loginSignUpTabsContentRegister">
                <form onSubmit={handleSignup}>
                  <input
                    type="text"
                    placeholder="Username *"
                    required
                    value={signupUsername}
                    onChange={(e) => setSignupUsername(e.target.value)}
                  />

                  <input
                    type="email"
                    placeholder="Email address *"
                    required
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                  />

                  <input
                    type="password"
                    placeholder="Password *"
                    required
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                  />

                  <input
                    type="text"
                    placeholder="Phone (10 digits) *"
                    required
                    value={signupPhone}
                    onChange={(e) => setSignupPhone(e.target.value)}
                  />

                  {error && <p className="error">{error}</p>}

                  <p>
                    Your personal data will be used to support your experience
                    throughout this website...{" "}
                    <Link
                      to="/terms"
                      style={{ textDecoration: "none", color: "#c32929" }}
                    >
                      privacy policy
                    </Link>
                  </p>

                  <button type="submit" disabled={loading}>
                    {loading ? "Creating account..." : "Register"}
                  </button>
                </form>
              </div>
            )}

          </div>
        </div>
      </div>

      {/* --------------------------------------------------
          FULL PAGE SUCCESS POPUP
      -------------------------------------------------- */}
      {showSuccessPopup && (
        <div className="popup-overlay">
          <div className="popup-box">
            <h2>{successMessage}</h2>
            <p>You are being redirected...</p>

            <button onClick={() => setShowSuccessPopup(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default LoginSignUp;

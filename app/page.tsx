"use client";

import { useState } from "react";

export default function Page() {
  const [step, setStep] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handle = async (fn: () => Promise<void>) => {
    try {
      setLoading(true);
      await fn();
    } catch (e) {
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const login = async () => {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    alert(await res.text());
  };

  const sendOtp = async () => {
    await fetch("/api/auth/send-otp", {
      method: "POST",
      body: JSON.stringify({ email }),
    });
    setStep("otp");
  };

  const verifyOtp = async () => {
    await fetch("/api/auth/verify-otp", {
      method: "POST",
      body: JSON.stringify({ email, otp }),
    });
    setStep("reset");
  };

  const resetPassword = async () => {
    await fetch("/api/auth/reset-password", {
      method: "POST",
      body: JSON.stringify({ email, password: newPassword }),
    });
    setStep("login");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>
          {step === "login" && "Welcome Back"}
          {step === "forgot" && "Forgot Password"}
          {step === "otp" && "Verify OTP"}
          {step === "reset" && "Reset Password"}
        </h2>

        {/* LOGIN */}
        {step === "login" && (
          <>
            <input
              style={styles.input}
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              style={styles.input}
              placeholder="Password"
              type="password"
              onChange={(e) => setPassword(e.target.value)}
            />

            <button style={styles.button} onClick={() => handle(login)}>
              {loading ? "Logging in..." : "Login"}
            </button>

            <p style={styles.link} onClick={() => setStep("forgot")}>
              Forgot Password?
            </p>
          </>
        )}

        {/* FORGOT */}
        {step === "forgot" && (
          <>
            <input
              style={styles.input}
              placeholder="Enter your email"
              onChange={(e) => setEmail(e.target.value)}
            />
            <button style={styles.button} onClick={() => handle(sendOtp)}>
              {loading ? "Sending..." : "Send OTP"}
            </button>
            <p style={styles.link} onClick={() => setStep("login")}>
              Back to Login
            </p>
          </>
        )}

        {/* OTP */}
        {step === "otp" && (
          <>
            <input
              style={styles.input}
              placeholder="Enter OTP"
              onChange={(e) => setOtp(e.target.value)}
            />
            <button style={styles.button} onClick={() => handle(verifyOtp)}>
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
          </>
        )}

        {/* RESET */}
        {step === "reset" && (
          <>
            <input
              style={styles.input}
              placeholder="New Password"
              type="password"
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <button style={styles.button} onClick={() => handle(resetPassword)}>
              {loading ? "Updating..." : "Update Password"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

const styles: any = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #0f172a, #1e293b)",
  },
  card: {
    background: "#ffffff",
    padding: "30px",
    borderRadius: "16px",
    width: "350px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
    textAlign: "center",
  },
  title: {
    marginBottom: "20px",
    color: "#1e293b",
  },
  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "12px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    outline: "none",
    fontSize: "14px",
  },
  button: {
    width: "100%",
    padding: "12px",
    background: "#6366f1",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "0.3s",
  },
  link: {
    marginTop: "10px",
    fontSize: "12px",
    color: "#6366f1",
    cursor: "pointer",
  },
};
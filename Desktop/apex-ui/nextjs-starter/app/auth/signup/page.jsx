"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const DARK = {
    bg: "#0e0e10",
    surface: "#16161a",
    surface2: "#1e1e24",
    border: "rgba(255,255,255,0.07)",
    text: "#f0ede8",
    muted: "#7a7885",
    gold: "#f5a623",
    gold2: "#e8813a",
    green: "#3ecf8e",
    red: "#ff5a5a",
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      setError("Passwords don't match");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    setLoading(true);

    try {
      const { data, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });

      if (authError) throw authError;

      setSuccess("Check your email to confirm your account!");
      setTimeout(() => router.push("/auth/login"), 3000);
    } catch (err) {
      setError(err.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: DARK.bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <div style={{ width: "100%", maxWidth: 400, padding: 32 }}>
        {/* Logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 32,
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 40,
              height: 40,
              background: `linear-gradient(135deg,${DARK.gold2},${DARK.gold})`,
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 20,
              fontWeight: 800,
              color: "#0e0e10",
            }}
          >
            A
          </div>
          <span
            style={{
              fontWeight: 800,
              fontSize: "1.5rem",
              letterSpacing: ".08em",
              color: DARK.text,
            }}
          >
            APEX
          </span>
        </div>

        {/* Form */}
        <div
          style={{
            background: DARK.surface,
            border: `1px solid ${DARK.border}`,
            borderRadius: 16,
            padding: 32,
          }}
        >
          <h1
            style={{
              fontSize: "1.5rem",
              fontWeight: 800,
              marginBottom: 8,
              color: DARK.text,
            }}
          >
            Get Started
          </h1>
          <p style={{ color: DARK.muted, marginBottom: 24, fontSize: ".9rem" }}>
            Create your APEX dashboard account
          </p>

          <form onSubmit={handleSignup}>
            <div style={{ marginBottom: 16 }}>
              <label
                style={{
                  display: "block",
                  fontSize: ".85rem",
                  fontWeight: 600,
                  marginBottom: 8,
                  color: DARK.text,
                }}
              >
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                style={{
                  width: "100%",
                  padding: "10px 14px",
                  borderRadius: 8,
                  border: `1px solid ${DARK.border}`,
                  background: DARK.surface2,
                  color: DARK.text,
                  fontSize: ".9rem",
                  outline: "none",
                }}
              />
            </div>

            <div style={{ marginBottom: 16 }}>
              <label
                style={{
                  display: "block",
                  fontSize: ".85rem",
                  fontWeight: 600,
                  marginBottom: 8,
                  color: DARK.text,
                }}
              >
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                style={{
                  width: "100%",
                  padding: "10px 14px",
                  borderRadius: 8,
                  border: `1px solid ${DARK.border}`,
                  background: DARK.surface2,
                  color: DARK.text,
                  fontSize: ".9rem",
                  outline: "none",
                }}
              />
              <p
                style={{ fontSize: ".75rem", color: DARK.muted, marginTop: 6 }}
              >
                Min. 8 characters
              </p>
            </div>

            <div style={{ marginBottom: 24 }}>
              <label
                style={{
                  display: "block",
                  fontSize: ".85rem",
                  fontWeight: 600,
                  marginBottom: 8,
                  color: DARK.text,
                }}
              >
                Confirm Password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                style={{
                  width: "100%",
                  padding: "10px 14px",
                  borderRadius: 8,
                  border: `1px solid ${DARK.border}`,
                  background: DARK.surface2,
                  color: DARK.text,
                  fontSize: ".9rem",
                  outline: "none",
                }}
              />
            </div>

            {error && (
              <div
                style={{
                  background: `${DARK.red}22`,
                  color: DARK.red,
                  border: `1px solid ${DARK.red}44`,
                  borderRadius: 8,
                  padding: 12,
                  marginBottom: 16,
                  fontSize: ".85rem",
                }}
              >
                {error}
              </div>
            )}

            {success && (
              <div
                style={{
                  background: `${DARK.green}22`,
                  color: DARK.green,
                  border: `1px solid ${DARK.green}44`,
                  borderRadius: 8,
                  padding: 12,
                  marginBottom: 16,
                  fontSize: ".85rem",
                }}
              >
                {success}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                padding: "12px 16px",
                borderRadius: 8,
                border: "none",
                background: `linear-gradient(135deg, ${DARK.gold2}, ${DARK.gold})`,
                color: "#0e0e10",
                fontWeight: 700,
                fontSize: ".9rem",
                cursor: loading ? "not-allowed" : "pointer",
                opacity: loading ? 0.6 : 1,
              }}
            >
              {loading ? "Creating account..." : "Sign Up"}
            </button>
          </form>

          <div
            style={{
              marginTop: 24,
              textAlign: "center",
              fontSize: ".85rem",
              color: DARK.muted,
            }}
          >
            Already have an account?{" "}
            <Link
              href="/auth/login"
              style={{
                color: DARK.gold,
                textDecoration: "none",
                fontWeight: 600,
              }}
            >
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

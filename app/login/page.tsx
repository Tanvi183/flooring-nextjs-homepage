"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "./login.module.css";
import { useAuth } from "@/contexts/AuthContext";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const res = await login(email, password);
    setSubmitting(false);

    if (res.success && res.user) {
      if (res.user.role === "admin") {
        router.push("/admin");
      } else {
        router.push("/dashboard");
      }
    } else {
      setError(res.error || "Invalid email or password");
    }
  };

  const handleQuickLogin = (demoEmail: string, demoPass: string) => {
    setEmail(demoEmail);
    setPassword(demoPass);
    setError(null);
  };

  return (
    <div className={styles.loginPage}>
      <div className={styles.loginCard}>
        {/* Top Header */}
        <div className={styles.brandRow}>
          <Link href="/" className={styles.brand}>
            <span className={styles.brandMark}>F.</span>
            <span>FORMFLOOR</span>
          </Link>
          <Link href="/" className={styles.backHome}>
            ← Back to Store
          </Link>
        </div>

        <h1 className={styles.title}>Sign In</h1>
        <p className={styles.subtitle}>
          Access your personalized dashboard or studio control center.
        </p>

        {error && <div className={styles.errorAlert}>{error}</div>}

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGroup}>
            <label className={styles.label}>Email Address</label>
            <input
              type="email"
              required
              className={styles.input}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. name@example.com"
            />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Password</label>
            <input
              type="password"
              required
              className={styles.input}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className={styles.submitBtn}
            disabled={submitting}
          >
            {submitting ? "Signing In..." : "Continue →"}
          </button>
        </form>

        {/* Quick Demo Switcher */}
        <div className={styles.demoBox}>
          <span className={styles.demoLabel}>1-Click Quick Demo Accounts</span>
          <div className={styles.demoGrid}>
            <button
              type="button"
              className={styles.demoBtn}
              onClick={() => handleQuickLogin("admin@formfloor.com", "admin123")}
            >
              <span className={styles.demoRole}>👑 Admin Control</span>
              <span className={styles.demoCreds}>admin@formfloor.com</span>
            </button>
            <button
              type="button"
              className={styles.demoBtn}
              onClick={() => handleQuickLogin("customer@example.com", "customer123")}
            >
              <span className={styles.demoRole}>👤 Customer Portal</span>
              <span className={styles.demoCreds}>customer@example.com</span>
            </button>
          </div>
        </div>

        <div className={styles.footerLinks}>
          Don&apos;t have an account yet?{" "}
          <Link href="/register">Create customer account</Link>
        </div>
      </div>
    </div>
  );
}


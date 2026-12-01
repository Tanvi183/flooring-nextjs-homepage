"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "./dashboard.module.css";
import { useAuth } from "@/contexts/AuthContext";

export default function UserDashboard() {
  const router = useRouter();
  const { user, isAuthenticated, isAdmin, loading, logout } = useAuth();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      router.push("/login");
    }
  }, [loading, isAuthenticated, router]);

  if (loading) {
    return (
      <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "#f5f4ef" }}>
        <p style={{ color: "#6a6f65", fontStyle: "italic" }}>Loading your customer dashboard...</p>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const handleLogout = async () => {
    await logout();
    router.push("/login");
  };

  return (
    <div className={styles.dashboardPage}>
      {/* Top Navbar */}
      <nav className={styles.navBar}>
        <Link href="/" className={styles.brand}>
          <span className={styles.brandMark}>F.</span>
          <span>FORMFLOOR</span>
        </Link>
        <div className={styles.navRight}>
          <Link href="/" className={styles.navLink}>
            ← Back to Storefront
          </Link>
          <button type="button" onClick={handleLogout} className={styles.logoutBtn}>
            Sign Out
          </button>
        </div>
      </nav>

      <div className={styles.container}>
        {/* Welcome Card */}
        <div className={styles.welcomeCard}>
          <div>
            <h1 className={styles.welcomeTitle}>Welcome back, {user.name}</h1>
            <p className={styles.welcomeDesc}>
              Manage your requested wood/SPC samples, saved floor estimates, and personal account info.
            </p>
          </div>
          {isAdmin && (
            <Link href="/admin" className={styles.adminBadgeLink}>
              <span>👑 Open Store Admin Dashboard</span>
              <span>→</span>
            </Link>
          )}
        </div>

        {/* Dashboard 2-column Grid */}
        <div className={styles.dashboardGrid}>
          {/* Card 1: Sample Order Status */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h2 className={styles.cardTitle}>My Sample Orders</h2>
              <span className={styles.cardBadge}>2 Requests</span>
            </div>
            <div className={styles.itemList}>
              <div className={styles.itemRow}>
                <div className={styles.itemLeft}>
                  <span className={styles.itemMain}>Nordic Oak SPC Herringbone</span>
                  <span className={styles.itemSub}>Ordered on 10 Nov 2026 • Ref #SM-8291</span>
                </div>
                <span className={`${styles.statusPill} ${styles.statusShipped}`}>Delivered</span>
              </div>
              <div className={styles.itemRow}>
                <div className={styles.itemLeft}>
                  <span className={styles.itemMain}>Smoked Ash SPC Classic Plank</span>
                  <span className={styles.itemSub}>Ordered on 12 Nov 2026 • Ref #SM-8314</span>
                </div>
                <span className={`${styles.statusPill} ${styles.statusProcessing}`}>In Transit</span>
              </div>
            </div>
          </div>

          {/* Card 2: Saved Floor Calculator Measurements */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h2 className={styles.cardTitle}>Saved Room Estimates</h2>
              <span className={styles.cardBadge}>Floor Calculator</span>
            </div>
            <div className={styles.itemList}>
              <div className={styles.itemRow}>
                <div className={styles.itemLeft}>
                  <span className={styles.itemMain}>Living Room & Dining</span>
                  <span className={styles.itemSub}>240 sq.ft. (+10% wastage) = 13 Boxes Needed</span>
                </div>
                <Link href="/#calculator" className={styles.navLink} style={{ fontSize: "11px", fontWeight: 700 }}>
                  Recalculate ↗
                </Link>
              </div>
              <div className={styles.itemRow}>
                <div className={styles.itemLeft}>
                  <span className={styles.itemMain}>Master Bedroom</span>
                  <span className={styles.itemSub}>180 sq.ft. (+10% wastage) = 10 Boxes Needed</span>
                </div>
                <Link href="/#calculator" className={styles.navLink} style={{ fontSize: "11px", fontWeight: 700 }}>
                  Recalculate ↗
                </Link>
              </div>
            </div>
          </div>

          {/* Card 3: Wishlist & Favorites */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h2 className={styles.cardTitle}>Saved Finishes</h2>
              <span className={styles.cardBadge}>Wishlist</span>
            </div>
            <div className={styles.itemList}>
              <div className={styles.itemRow}>
                <div className={styles.itemLeft}>
                  <span className={styles.itemMain}>Natural Walnut Plank</span>
                  <span className={styles.itemSub}>Natural Finish • Wooden Flooring</span>
                </div>
                <Link href="/#products" className={styles.navLink} style={{ fontSize: "11px", fontWeight: 700 }}>
                  View Finish ↗
                </Link>
              </div>
              <div className={styles.itemRow}>
                <div className={styles.itemLeft}>
                  <span className={styles.itemMain}>Stone Beige PVC Tile</span>
                  <span className={styles.itemSub}>Commercial Grade • Easy Care</span>
                </div>
                <Link href="/#products" className={styles.navLink} style={{ fontSize: "11px", fontWeight: 700 }}>
                  View Finish ↗
                </Link>
              </div>
            </div>
          </div>

          {/* Card 4: Account Details */}
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <h2 className={styles.cardTitle}>Account Details</h2>
              <span className={styles.cardBadge}>{user.role.toUpperCase()}</span>
            </div>
            <div className={styles.infoGrid}>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Name</span>
                <span className={styles.infoValue}>{user.name}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Email</span>
                <span className={styles.infoValue}>{user.email}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Phone</span>
                <span className={styles.infoValue}>{user.phone || "Not set"}</span>
              </div>
              <div className={styles.infoItem}>
                <span className={styles.infoLabel}>Member Since</span>
                <span className={styles.infoValue}>November 2026</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Banner */}
        <div className={styles.actionBanner}>
          <div className={styles.actionBannerText}>
            <h3>Need Expert Advice on Your Flooring Project?</h3>
            <p>Our flooring specialists can bring physical sample swatches directly to your doorstep.</p>
          </div>
          <a href="tel:01815-407521" className={styles.actionBannerBtn}>
            Call Us (01815-407521)
          </a>
        </div>
      </div>
    </div>
  );
}


"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./Header.module.css";
import { useAuth } from "@/contexts/AuthContext";

const categories = [
  "All",
  "SPC Flooring",
  "Wooden Flooring",
  "PVC Flooring",
  "Decking Floor",
  "Vinyl Floor Mat",
];

export default function Header() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedCat, setSelectedCat] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = "#products";
    }
  };

  return (
    <header className={styles.headerWrapper}>
      {/* ---------- MAIN TOP BAR ---------- */}
      <div className={styles.topBar}>
        {/* Brand */}
        <a className={styles.brand} href="#">
          <span className={styles.brandMark}>F.</span>
          <span>
            FORM<span className={styles.brandLight}>FLOOR</span>
            <small className={styles.brandSub}>FLOORING STUDIO</small>
          </span>
        </a>

        {/* Search Bar (Center) */}
        <div className={styles.searchContainer}>
          <form className={styles.searchBar} onSubmit={handleSearch}>
            <div className={styles.categorySelect}>
              <button
                type="button"
                className={styles.categoryBtn}
                onClick={() => setDropdownOpen(!dropdownOpen)}
                aria-expanded={dropdownOpen}
              >
                <span>{selectedCat}</span>
                <span className={`${styles.caret} ${dropdownOpen ? styles.caretOpen : ""}`}>
                  ▼
                </span>
              </button>

              {dropdownOpen && (
                <ul className={styles.dropdownMenu}>
                  {categories.map((cat) => (
                    <li
                      key={cat}
                      className={`${styles.dropdownItem} ${
                        selectedCat === cat ? styles.dropdownItemActive : ""
                      }`}
                      onClick={() => {
                        setSelectedCat(cat);
                        setDropdownOpen(false);
                      }}
                    >
                      {cat}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <input
              type="text"
              className={styles.searchInput}
              placeholder="Search here..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />

            <button type="submit" className={styles.searchSubmit} aria-label="Search">
              <svg
                className={styles.searchIcon}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="7" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>
          </form>
        </div>

        {/* Action Items (Right) */}
        <div className={styles.actionsGroup}>
          {/* Call Us */}
          <a className={styles.actionItem} href="tel:01815-407521">
            <div className={styles.iconWrapper}>
              <svg
                className={styles.actionSvg}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </div>
            <div className={styles.actionTexts}>
              <span className={styles.actionTitle}>Call Us</span>
              <span className={styles.actionSub}>01815-407521</span>
            </div>
          </a>

          {/* Wishlist */}
          <a className={styles.actionItem} href="#products">
            <div className={styles.iconWrapper}>
              <svg
                className={styles.actionSvg}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              <span className={styles.badgeCount}>0</span>
            </div>
            <div className={styles.actionTexts}>
              <span className={styles.actionTitle}>Wishlist</span>
              <span className={styles.actionSub}>Edit Your Wishlist</span>
            </div>
          </a>

          {/* Account Button (Dynamic Auth State) */}
          <Link
            className={styles.actionItem}
            href={!isAuthenticated ? "/login" : isAdmin ? "/admin" : "/dashboard"}
          >
            <div className={styles.iconWrapper}>
              <svg
                className={styles.actionSvg}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>
            <div className={styles.actionTexts}>
              <span className={styles.actionTitle}>
                {!isAuthenticated
                  ? "Account"
                  : isAdmin
                  ? "Admin Studio 👑"
                  : "My Account 👤"}
              </span>
              <span className={styles.actionSub}>
                {!isAuthenticated
                  ? "Login / Register"
                  : user?.name
                  ? `${user.name.split(" ")[0]} (Portal)`
                  : "Dashboard"}
              </span>
            </div>
          </Link>

          {/* Mobile menu toggle */}
          <button
            className={styles.mobileToggle}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
          >
            ☰
          </button>
        </div>
      </div>

      {/* ---------- SUB-NAVIGATION BAR (With Flooring Categories) ---------- */}
      <nav className={styles.subNavBar}>
        <div className={styles.navLinks}>
          <a href="#collections" className={styles.categoryItem}>
            <span className={styles.categoryDot} />
            SPC Flooring
          </a>
          <a href="#collections" className={styles.categoryItem}>
            <span className={styles.categoryDot} />
            Wooden Flooring
          </a>
          <a href="#collections" className={styles.categoryItem}>
            <span className={styles.categoryDot} />
            PVC Flooring
          </a>
          <a href="#collections" className={styles.categoryItem}>
            <span className={styles.categoryDot} />
            Decking Floor
          </a>
          <a href="#collections" className={styles.categoryItem}>
            <span className={styles.categoryDot} />
            Vinyl Floor Mat
          </a>
          <span className={styles.catDivider} aria-hidden="true" />
          <a href="#collections">All Collections</a>
          <a href="#sale" style={{ color: "#7d2427", fontWeight: 700 }}>
            Sale Offers %
          </a>
          <a href="#real-homes">Real Homes</a>
          <a href="#compare">Compare Materials</a>
          <a href="#inspiration">Inspiration</a>
          <a href="#trade">Trade & Projects</a>
        </div>
        <a className={styles.navCta} href="#calculator">
          <svg className={styles.navCtaIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <rect x="4" y="2" width="16" height="20" rx="2" strokeWidth="2" />
            <line x1="8" y1="6" x2="16" y2="6" strokeWidth="2" />
            <line x1="8" y1="10" x2="16" y2="10" strokeWidth="2" />
            <line x1="8" y1="14" x2="16" y2="14" strokeWidth="2" />
            <line x1="8" y1="18" x2="16" y2="18" strokeWidth="2" />
          </svg>
          <span>Floor Calculator</span>
          <span className={styles.navCtaArrow}>↗</span>
        </a>
      </nav>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className={styles.mobileDrawer}>
          <div className={styles.mobileCategoryGroup}>
            <span className={styles.mobileGroupLabel}>FLOORING CATEGORIES</span>
            <div className={styles.mobileNavLinks}>
              <a href="#collections" onClick={() => setMenuOpen(false)}>SPC Flooring</a>
              <a href="#collections" onClick={() => setMenuOpen(false)}>Wooden Flooring</a>
              <a href="#collections" onClick={() => setMenuOpen(false)}>PVC Flooring</a>
              <a href="#collections" onClick={() => setMenuOpen(false)}>Decking Floor</a>
              <a href="#collections" onClick={() => setMenuOpen(false)}>Vinyl Floor Mat</a>
            </div>
          </div>
          <div className={styles.mobileCategoryGroup}>
            <span className={styles.mobileGroupLabel}>EXPLORE & SUPPORT</span>
            <div className={styles.mobileNavLinks}>
              <a href="#collections" onClick={() => setMenuOpen(false)}>All Collections</a>
              <a href="#sale" onClick={() => setMenuOpen(false)} style={{ color: "#7d2427", fontWeight: 700 }}>
                Sale Offers %
              </a>
              <a href="#real-homes" onClick={() => setMenuOpen(false)}>Real Homes</a>
              <a href="#compare" onClick={() => setMenuOpen(false)}>Compare Materials</a>
              <a href="#inspiration" onClick={() => setMenuOpen(false)}>Inspiration</a>
              <a href="#trade" onClick={() => setMenuOpen(false)}>Trade & Projects</a>
              <a href="#calculator" onClick={() => setMenuOpen(false)} style={{ fontWeight: 600, color: "#30382f" }}>
                Floor Calculator ↗
              </a>
            </div>
          </div>

          <div className={styles.mobileCategoryGroup}>
            <span className={styles.mobileGroupLabel}>ACCOUNT & ACCESS</span>
            <div className={styles.mobileNavLinks}>
              {!isAuthenticated ? (
                <Link href="/login" onClick={() => setMenuOpen(false)}>
                  Sign In / Register →
                </Link>
              ) : (
                <>
                  {isAdmin ? (
                    <Link href="/admin" onClick={() => setMenuOpen(false)} style={{ fontWeight: 700, color: "#7d2427" }}>
                      👑 Open Admin Dashboard
                    </Link>
                  ) : (
                    <Link href="/dashboard" onClick={() => setMenuOpen(false)} style={{ fontWeight: 700 }}>
                      👤 Customer Dashboard ({user?.name?.split(" ")[0]})
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={async () => {
                      await logout();
                      setMenuOpen(false);
                    }}
                    style={{
                      background: "transparent",
                      border: 0,
                      color: "#b3261e",
                      textAlign: "left",
                      fontSize: "12px",
                      cursor: "pointer",
                      padding: "4px 0",
                    }}
                  >
                    Sign Out
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

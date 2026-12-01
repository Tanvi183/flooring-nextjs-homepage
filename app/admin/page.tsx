"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "./admin.module.css";
import { DiscountItem, DiscountSettings } from "@/types/discount";
import initialDiscountData from "@/data/discounts.json";
import { useAuth } from "@/contexts/AuthContext";
import { User } from "@/types/auth";

const IMAGE_PRESETS = [
  {
    name: "Herringbone Parquet",
    url: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Engineered Oak",
    url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Luxury Vinyl Tile",
    url: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Natural Walnut",
    url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Modern Ash Wood",
    url: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85",
  },
  {
    name: "Scandinavian Pine",
    url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85",
  },
];

type AdminTab = "overview" | "discounts" | "catalog" | "inquiries" | "users" | "settings";

interface CatalogItem {
  id: string;
  name: string;
  material: string;
  tone: string;
  price: string;
  image: string;
  label: string;
  inStock: boolean;
}

interface SampleInquiry {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  material: string;
  date: string;
  status: "New" | "Processing" | "Shipped" | "Delivered";
}

const INITIAL_CATALOG: CatalogItem[] = [
  {
    id: "cat-1",
    name: "Nordic Oak SPC",
    material: "SPC Flooring",
    tone: "Light oak",
    price: "৳ 185 / sq.ft.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85",
    label: "Bestseller",
    inStock: true,
  },
  {
    id: "cat-2",
    name: "Natural Walnut Plank",
    material: "Wooden Flooring",
    tone: "Warm brown",
    price: "৳ 240 / sq.ft.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85",
    label: "Natural Finish",
    inStock: true,
  },
  {
    id: "cat-3",
    name: "Stone Beige Commercial",
    material: "PVC Flooring",
    tone: "Neutral beige",
    price: "৳ 145 / sq.ft.",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=900&q=85",
    label: "Easy Care",
    inStock: true,
  },
  {
    id: "cat-4",
    name: "Smoked Ash SPC Classic",
    material: "SPC Flooring",
    tone: "Deep tone",
    price: "৳ 195 / sq.ft.",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85",
    label: "Modern Classic",
    inStock: true,
  },
];

const INITIAL_INQUIRIES: SampleInquiry[] = [
  {
    id: "inq-101",
    customerName: "Tanvir Ahmed",
    email: "customer@example.com",
    phone: "01712-345678",
    material: "Nordic Oak SPC Herringbone",
    date: "12 Nov 2026",
    status: "New",
  },
  {
    id: "inq-102",
    customerName: "Farhana Karim",
    email: "farhana@lifestyle.bd",
    phone: "01819-876543",
    material: "Natural Walnut Plank (Wooden)",
    date: "11 Nov 2026",
    status: "Processing",
  },
  {
    id: "inq-103",
    customerName: "Rahim Chowdhury",
    email: "rahim.arch@design.com",
    phone: "01911-223344",
    material: "Stone Beige PVC Commercial Tile",
    date: "10 Nov 2026",
    status: "Shipped",
  },
];

export default function AdminDashboardPage() {
  const router = useRouter();
  const { user, isAdmin, isAuthenticated, loading: authLoading, logout } = useAuth();

  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [settings, setSettings] = useState<DiscountSettings>(
    initialDiscountData as DiscountSettings
  );
  const [catalog, setCatalog] = useState<CatalogItem[]>(INITIAL_CATALOG);
  const [inquiries, setInquiries] = useState<SampleInquiry[]>(INITIAL_INQUIRIES);
  const [usersList, setUsersList] = useState<User[]>([]);
  const [saving, setSaving] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Settings tab form state
  const [storePhone, setStorePhone] = useState("01815-407521");
  const [storeEmail, setStoreEmail] = useState("hello@example.com");
  const [whatsappActive, setWhatsappActive] = useState(true);

  // Discount Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Omit<DiscountItem, "id">>({
    title: "",
    priceNote: "",
    badge: "",
    image: IMAGE_PRESETS[0].url,
    linkText: "Shop Now",
    linkUrl: "#products",
    isActive: true,
  });

  // Load Discount Settings and Users List
  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch("/api/discounts", { cache: "no-store" });
        if (res.ok) {
          const json = await res.json();
          setSettings(json);
        }
      } catch (err) {}

      try {
        const resUsers = await fetch("/api/admin/users", { cache: "no-store" });
        if (resUsers.ok) {
          const json = await resUsers.json();
          if (json.users) setUsersList(json.users);
        }
      } catch (err) {}
    }

    if (isAdmin) {
      loadData();
    }
  }, [isAdmin]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg(null);
    }, 3500);
  };

  // Save discounts to API
  const handleSaveDiscounts = async (updatedSettings = settings) => {
    setSaving(true);
    try {
      const res = await fetch("/api/discounts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedSettings),
      });
      if (res.ok) {
        showToast("✓ Settings saved successfully!");
        if (typeof window !== "undefined") {
          window.dispatchEvent(
            new CustomEvent("discount-updated", { detail: updatedSettings })
          );
        }
      } else {
        showToast("Error saving changes.");
      }
    } catch {
      showToast("Network error.");
    } finally {
      setSaving(false);
    }
  };

  const handleToggleSection = (checked: boolean) => {
    const next = { ...settings, isEnabled: checked };
    setSettings(next);
    handleSaveDiscounts(next);
  };

  const handleOpenAddDiscount = () => {
    setEditingId(null);
    setFormData({
      title: "",
      priceNote: "From ৳150 per sq.ft.",
      badge: "SAVE 40%",
      image: IMAGE_PRESETS[0].url,
      linkText: "Shop Now",
      linkUrl: "#products",
      isActive: true,
    });
    setIsModalOpen(true);
  };

  const handleOpenEditDiscount = (item: DiscountItem) => {
    setEditingId(item.id);
    setFormData({
      title: item.title,
      priceNote: item.priceNote,
      badge: item.badge || "",
      image: item.image,
      linkText: item.linkText || "Shop Now",
      linkUrl: item.linkUrl || "#products",
      isActive: item.isActive,
    });
    setIsModalOpen(true);
  };

  const handleSaveDiscountProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    let updatedItems: DiscountItem[];
    if (editingId) {
      updatedItems = settings.items.map((item) =>
        item.id === editingId ? { ...formData, id: editingId } : item
      );
    } else {
      const newItem: DiscountItem = {
        ...formData,
        id: `sale-${Date.now()}`,
      };
      updatedItems = [...settings.items, newItem];
    }

    const next = { ...settings, items: updatedItems };
    setSettings(next);
    setIsModalOpen(false);
    handleSaveDiscounts(next);
  };

  const handleDeleteDiscount = (id: string) => {
    if (confirm("Remove this discount product from the promotional section?")) {
      const next = {
        ...settings,
        items: settings.items.filter((item) => item.id !== id),
      };
      setSettings(next);
      handleSaveDiscounts(next);
    }
  };

  const handleToggleDiscountActive = (id: string) => {
    const next = {
      ...settings,
      items: settings.items.map((item) =>
        item.id === id ? { ...item, isActive: !item.isActive } : item
      ),
    };
    setSettings(next);
    handleSaveDiscounts(next);
  };

  // Toggle user role
  const handleToggleUserRole = async (targetUserId: string, currentRole: string) => {
    const newRole = currentRole === "admin" ? "user" : "admin";
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: targetUserId, newRole }),
      });
      const data = await res.json();
      if (data.success && data.users) {
        setUsersList(data.users);
        showToast(`User role updated to ${newRole}`);
      }
    } catch {
      showToast("Failed to update user role");
    }
  };

  // Update Inquiry Status
  const handleUpdateInquiryStatus = (id: string, status: SampleInquiry["status"]) => {
    setInquiries((prev) =>
      prev.map((inq) => (inq.id === id ? { ...inq, status } : inq))
    );
    showToast(`Inquiry ${id} updated to "${status}"`);
  };

  // Toggle catalog stock status
  const handleToggleCatalogStock = (id: string) => {
    setCatalog((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, inStock: !item.inStock } : item
      )
    );
    showToast("Product stock status updated");
  };

  // AUTHORIZATION GATE: If not authenticated or not admin, block access
  if (authLoading) {
    return (
      <div style={{ minHeight: "100vh", display: "grid", placeItems: "center", background: "#f0eee6" }}>
        <p style={{ color: "#6a6f65", fontStyle: "italic" }}>Verifying administrator credentials...</p>
      </div>
    );
  }

  if (!isAuthenticated || !isAdmin) {
    return (
      <div className={styles.adminPage}>
        <nav className={styles.topNav}>
          <div className={styles.brand}>
            <span className={styles.brandBadge}>STORE BACKEND</span>
            <span className={styles.brandTitle}>FORMFLOOR STUDIO CONTROL</span>
          </div>
          <Link href="/" className={styles.backLink}>
            ← Back to Storefront
          </Link>
        </nav>
        <div className={styles.unauthBox}>
          <div className={styles.unauthCard}>
            <div className={styles.unauthIcon}>🔒</div>
            <h1 className={styles.unauthTitle}>Administrator Access Required</h1>
            <p className={styles.unauthDesc}>
              {isAuthenticated
                ? `You are currently signed in as a regular customer (${user?.email}). The Admin Dashboard is restricted exclusively to store administrators.`
                : "You must be logged in as an administrator to access the website management dashboard."}
            </p>
            <div className={styles.unauthActions}>
              <Link href="/login" className={styles.btnPrimary}>
                Sign In as Admin (admin@formfloor.com) →
              </Link>
              {isAuthenticated && (
                <Link href="/dashboard" className={styles.btnSm} style={{ background: "#eae9e2", padding: "10px 18px" }}>
                  Go to Customer Dashboard
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.adminPage}>
      {/* Top Header */}
      <header className={styles.topNav}>
        <div className={styles.brand}>
          <span className={styles.brandBadge}>ADMIN SYSTEM</span>
          <span className={styles.brandTitle}>FORMFLOOR STUDIO CONTROL</span>
        </div>
        <div className={styles.navActions}>
          <div className={styles.adminUserTag}>
            <span className={styles.userDot} />
            <span>Admin: {user?.name || "Admin"}</span>
          </div>
          <Link href="/" className={styles.backLink}>
            View Live Store ↗
          </Link>
          <button
            type="button"
            className={styles.logoutBtn}
            onClick={async () => {
              await logout();
              router.push("/login");
            }}
          >
            Sign Out
          </button>
        </div>
      </header>

      {/* Admin Navigation Tabs */}
      <nav className={styles.tabsBar}>
        <button
          type="button"
          className={`${styles.tabBtn} ${activeTab === "overview" ? styles.tabBtnActive : ""}`}
          onClick={() => setActiveTab("overview")}
        >
          📊 Overview & Metrics
        </button>
        <button
          type="button"
          className={`${styles.tabBtn} ${activeTab === "discounts" ? styles.tabBtnActive : ""}`}
          onClick={() => setActiveTab("discounts")}
        >
          🏷️ Discount & Sales Section ({settings.items.length})
        </button>
        <button
          type="button"
          className={`${styles.tabBtn} ${activeTab === "catalog" ? styles.tabBtnActive : ""}`}
          onClick={() => setActiveTab("catalog")}
        >
          📦 Catalog Products ({catalog.length})
        </button>
        <button
          type="button"
          className={`${styles.tabBtn} ${activeTab === "inquiries" ? styles.tabBtnActive : ""}`}
          onClick={() => setActiveTab("inquiries")}
        >
          📋 Sample Requests ({inquiries.length})
        </button>
        <button
          type="button"
          className={`${styles.tabBtn} ${activeTab === "users" ? styles.tabBtnActive : ""}`}
          onClick={() => setActiveTab("users")}
        >
          👥 User & Role Access ({usersList.length || 2})
        </button>
        <button
          type="button"
          className={`${styles.tabBtn} ${activeTab === "settings" ? styles.tabBtnActive : ""}`}
          onClick={() => setActiveTab("settings")}
        >
          ⚙️ Store Settings
        </button>
      </nav>

      <div className={styles.container}>
        {/* ==================== TAB 1: OVERVIEW ==================== */}
        {activeTab === "overview" && (
          <div>
            <header className={styles.pageHeader}>
              <h1 className={styles.pageTitle}>Store Overview & Activity</h1>
              <p className={styles.pageDesc}>
                Real-time snapshot of website performance, active campaigns, and customer inquiries.
              </p>
            </header>

            <div className={styles.metricsGrid}>
              <div className={styles.metricCard}>
                <div className={styles.metricLabel}>Discount Section Status</div>
                <div className={styles.metricValue}>
                  {settings.isEnabled ? "ACTIVE" : "OFF"}
                </div>
                <div className={styles.metricSub}>
                  {settings.isEnabled ? "🟢 Showing on homepage" : "⚪ Hidden from homepage"}
                </div>
              </div>

              <div className={styles.metricCard}>
                <div className={styles.metricLabel}>Sample Requests</div>
                <div className={styles.metricValue}>{inquiries.length}</div>
                <div className={styles.metricSub}>+2 new today</div>
              </div>

              <div className={styles.metricCard}>
                <div className={styles.metricLabel}>Catalog Finishes</div>
                <div className={styles.metricValue}>{catalog.length}</div>
                <div className={styles.metricSub}>SPC, Wooden & PVC</div>
              </div>

              <div className={styles.metricCard}>
                <div className={styles.metricLabel}>Registered Users</div>
                <div className={styles.metricValue}>{usersList.length || 2}</div>
                <div className={styles.metricSub}>1 Admin • 1 Customer</div>
              </div>
            </div>

            {/* Quick Actions Card */}
            <div className={styles.sectionCard}>
              <h3 className={styles.sectionHeading}>Quick Management Shortcuts</h3>
              <p className={styles.sectionSub}>Quickly jump to the relevant section:</p>
              <div style={{ display: "flex", gap: "12px", marginTop: "16px", flexWrap: "wrap" }}>
                <button
                  type="button"
                  className={styles.btnPrimary}
                  onClick={() => setActiveTab("discounts")}
                >
                  Manage Discounted Products →
                </button>
                <button
                  type="button"
                  className={styles.btnSm}
                  style={{ background: "#eae9e2", padding: "10px 16px" }}
                  onClick={() => setActiveTab("inquiries")}
                >
                  Review Sample Leads →
                </button>
                <button
                  type="button"
                  className={styles.btnSm}
                  style={{ background: "#eae9e2", padding: "10px 16px" }}
                  onClick={() => setActiveTab("catalog")}
                >
                  Edit Product Catalog →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 2: DISCOUNT SECTION ==================== */}
        {activeTab === "discounts" && (
          <div>
            <header className={styles.pageHeader}>
              <h1 className={styles.pageTitle}>Promotional Discount & Sales Section</h1>
              <p className={styles.pageDesc}>
                Turn the discount section on or off, edit promotional headlines, and manage discount products separately from regular catalog inventory.
              </p>
            </header>

            {/* Master Switch */}
            <div className={styles.masterCard}>
              <div className={styles.masterInfo}>
                <div className={styles.masterTitleRow}>
                  <h2 className={styles.masterTitle}>Discount Section Visibility</h2>
                  <span
                    className={`${styles.statusPill} ${
                      settings.isEnabled ? styles.statusPillActive : styles.statusPillInactive
                    }`}
                  >
                    <span className={styles.statusDot} />
                    {settings.isEnabled ? "LIVE ON HOMEPAGE" : "HIDDEN FROM HOMEPAGE"}
                  </span>
                </div>
                <p className={styles.masterDesc}>
                  {settings.isEnabled
                    ? "The promotional discount section is currently active and visible to all visitors on the website."
                    : "The discount section is completely turned off. It will not render or take up space on the homepage."}
                </p>
              </div>

              <label className={styles.switchLabel} title="Toggle Discount Section">
                <input
                  type="checkbox"
                  className={styles.switchInput}
                  checked={settings.isEnabled}
                  onChange={(e) => handleToggleSection(e.target.checked)}
                />
                <span className={styles.switchSlider} />
              </label>
            </div>

            {/* Headline Settings */}
            <section className={styles.sectionCard}>
              <div className={styles.sectionHeader}>
                <div>
                  <h3 className={styles.sectionHeading}>Promotion Campaign Header</h3>
                  <p className={styles.sectionSub}>
                    Customize the promotional headline and &quot;View All&quot; link displayed above the cards.
                  </p>
                </div>
              </div>

              <div className={styles.formRow}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Section Headline</label>
                  <input
                    type="text"
                    className={styles.input}
                    value={settings.headline}
                    onChange={(e) => setSettings({ ...settings, headline: e.target.value })}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>View All Button Text</label>
                  <input
                    type="text"
                    className={styles.input}
                    value={settings.viewAllText}
                    onChange={(e) => setSettings({ ...settings, viewAllText: e.target.value })}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>View All Link Target</label>
                  <input
                    type="text"
                    className={styles.input}
                    value={settings.viewAllLink}
                    onChange={(e) => setSettings({ ...settings, viewAllLink: e.target.value })}
                  />
                </div>
              </div>
            </section>

            {/* Dedicated Discount Products Menu */}
            <section className={styles.sectionCard}>
              <div className={styles.sectionHeader}>
                <div>
                  <h3 className={styles.sectionHeading}>
                    Discount Products Menu ({settings.items.length})
                  </h3>
                  <p className={styles.sectionSub}>
                    These promotional items are managed separately from the standard product catalog.
                  </p>
                </div>
                <button
                  type="button"
                  className={styles.btnPrimary}
                  onClick={handleOpenAddDiscount}
                >
                  <span>+ Add Discount Product</span>
                </button>
              </div>

              <div className={styles.productsList}>
                {settings.items.map((item) => (
                  <div key={item.id} className={styles.productRow}>
                    <img src={item.image} alt={item.title} className={styles.productThumb} />
                    <div className={styles.productMeta}>
                      <div className={styles.productTitle}>
                        <span>{item.title}</span>
                        {item.badge && <span className={styles.itemBadge}>{item.badge}</span>}
                      </div>
                      <p className={styles.productPrice}>{item.priceNote}</p>
                    </div>

                    <div className={styles.productActions}>
                      <button
                        type="button"
                        className={`${styles.btnSm} ${styles.btnEdit}`}
                        onClick={() => handleToggleDiscountActive(item.id)}
                      >
                        {item.isActive ? "Active (Showing)" : "Paused"}
                      </button>
                      <button
                        type="button"
                        className={`${styles.btnSm} ${styles.btnEdit}`}
                        onClick={() => handleOpenEditDiscount(item)}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        className={`${styles.btnSm} ${styles.btnDelete}`}
                        onClick={() => handleDeleteDiscount(item.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Sticky Save Bar */}
            <div className={styles.btnSaveBar}>
              <span className={styles.saveBarText}>
                Status: {settings.isEnabled ? "Section Active" : "Section Hidden"} • {settings.items.length} Discount Items Configured
              </span>
              <button
                type="button"
                className={styles.saveBtn}
                onClick={() => handleSaveDiscounts()}
                disabled={saving}
              >
                {saving ? "Saving..." : "Save All Settings"}
              </button>
            </div>
          </div>
        )}

        {/* ==================== TAB 3: PRODUCT CATALOG ==================== */}
        {activeTab === "catalog" && (
          <div>
            <header className={styles.pageHeader}>
              <h1 className={styles.pageTitle}>Product Catalog Management</h1>
              <p className={styles.pageDesc}>
                Manage regular store flooring finishes (SPC, Wooden, PVC), pricing, and stock availability.
              </p>
            </header>

            <div className={styles.sectionCard}>
              <div className={styles.sectionHeader}>
                <div>
                  <h3 className={styles.sectionHeading}>Current Store Catalog ({catalog.length})</h3>
                  <p className={styles.sectionSub}>Standard catalog inventory displayed in the product showcase.</p>
                </div>
              </div>

              <div className={styles.productsList}>
                {catalog.map((catItem) => (
                  <div key={catItem.id} className={styles.productRow}>
                    <img src={catItem.image} alt={catItem.name} className={styles.productThumb} />
                    <div className={styles.productMeta}>
                      <div className={styles.productTitle}>
                        <span>{catItem.name}</span>
                        <span className={styles.statusPill} style={{ background: "#f0eee6", color: "#333" }}>
                          {catItem.material}
                        </span>
                        <span className={styles.itemBadge} style={{ background: "#30382f" }}>
                          {catItem.label}
                        </span>
                      </div>
                      <p className={styles.productPrice}>
                        {catItem.price} • {catItem.tone}
                      </p>
                    </div>

                    <div className={styles.productActions}>
                      <button
                        type="button"
                        className={`${styles.btnSm} ${styles.btnEdit}`}
                        onClick={() => handleToggleCatalogStock(catItem.id)}
                      >
                        {catItem.inStock ? "🟢 In Stock" : "⚪ Out of Stock"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 4: SAMPLE INQUIRIES ==================== */}
        {activeTab === "inquiries" && (
          <div>
            <header className={styles.pageHeader}>
              <h1 className={styles.pageTitle}>Sample Requests & Leads</h1>
              <p className={styles.pageDesc}>
                Manage customer requests for physical flooring swatches, phone inquiries, and room estimations.
              </p>
            </header>

            <div className={styles.sectionCard}>
              <div className={styles.tableWrapper}>
                <table className={styles.dataTable}>
                  <thead>
                    <tr>
                      <th>Ref ID</th>
                      <th>Customer Name</th>
                      <th>Contact Info</th>
                      <th>Material Requested</th>
                      <th>Date</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inquiries.map((inq) => (
                      <tr key={inq.id}>
                        <td><b>{inq.id}</b></td>
                        <td>{inq.customerName}</td>
                        <td>
                          <div>{inq.phone}</div>
                          <div style={{ fontSize: "11px", color: "#777" }}>{inq.email}</div>
                        </td>
                        <td>{inq.material}</td>
                        <td>{inq.date}</td>
                        <td>
                          <span
                            className={`${styles.statusPill} ${
                              inq.status === "Delivered" || inq.status === "Shipped"
                                ? styles.statusPillActive
                                : styles.statusPillInactive
                            }`}
                          >
                            {inq.status}
                          </span>
                        </td>
                        <td>
                          <select
                            value={inq.status}
                            onChange={(e) =>
                              handleUpdateInquiryStatus(inq.id, e.target.value as any)
                            }
                            className={styles.input}
                            style={{ padding: "4px 8px", fontSize: "11.5px" }}
                          >
                            <option value="New">New</option>
                            <option value="Processing">Processing</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 5: USER & ROLE MANAGEMENT ==================== */}
        {activeTab === "users" && (
          <div>
            <header className={styles.pageHeader}>
              <h1 className={styles.pageTitle}>User & Role Access Management</h1>
              <p className={styles.pageDesc}>
                Manage registered accounts, grant administrator privileges, or inspect customer profiles.
              </p>
            </header>

            <div className={styles.sectionCard}>
              <div className={styles.tableWrapper}>
                <table className={styles.dataTable}>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Role</th>
                      <th>Created</th>
                      <th>Role Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {usersList.map((usr) => (
                      <tr key={usr.id}>
                        <td>
                          <b>{usr.name}</b>
                          {usr.id === user?.id && " (You)"}
                        </td>
                        <td>{usr.email}</td>
                        <td>{usr.phone || "—"}</td>
                        <td>
                          <span
                            className={`${styles.roleBadge} ${
                              usr.role === "admin" ? styles.roleAdmin : styles.roleUser
                            }`}
                          >
                            {usr.role === "admin" ? "👑 Admin" : "👤 Customer"}
                          </span>
                        </td>
                        <td>{usr.createdAt ? new Date(usr.createdAt).toLocaleDateString() : "Nov 2026"}</td>
                        <td>
                          {usr.id !== user?.id ? (
                            <button
                              type="button"
                              className={styles.btnSm}
                              style={{ background: "#eae9e2" }}
                              onClick={() => handleToggleUserRole(usr.id, usr.role)}
                            >
                              {usr.role === "admin" ? "Demote to Customer" : "Promote to Admin"}
                            </button>
                          ) : (
                            <span style={{ fontSize: "11px", color: "#888" }}>Current User</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 6: STORE SETTINGS ==================== */}
        {activeTab === "settings" && (
          <div>
            <header className={styles.pageHeader}>
              <h1 className={styles.pageTitle}>Website & Store Settings</h1>
              <p className={styles.pageDesc}>
                Configure hotline telephone numbers, support channels, and widget options.
              </p>
            </header>

            <div className={styles.sectionCard}>
              <h3 className={styles.sectionHeading}>Contact & Support Channels</h3>
              <div className={styles.formRow} style={{ marginTop: 16 }}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Customer Service Hotline</label>
                  <input
                    type="text"
                    className={styles.input}
                    value={storePhone}
                    onChange={(e) => setStorePhone(e.target.value)}
                  />
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Official Contact Email</label>
                  <input
                    type="email"
                    className={styles.input}
                    value={storeEmail}
                    onChange={(e) => setStoreEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className={styles.masterCard} style={{ marginTop: 20 }}>
                <div className={styles.masterInfo}>
                  <h4 className={styles.masterTitle}>Floating WhatsApp Support Widget</h4>
                  <p className={styles.masterDesc}>
                    Show or hide the interactive WhatsApp help bubble in the bottom-left corner of the website.
                  </p>
                </div>
                <label className={styles.switchLabel}>
                  <input
                    type="checkbox"
                    className={styles.switchInput}
                    checked={whatsappActive}
                    onChange={(e) => {
                      setWhatsappActive(e.target.checked);
                      showToast(e.target.checked ? "WhatsApp widget enabled" : "WhatsApp widget disabled");
                    }}
                  />
                  <span className={styles.switchSlider} />
                </label>
              </div>

              <button
                type="button"
                className={styles.btnPrimary}
                onClick={() => showToast("Store settings saved successfully")}
              >
                Save Store Settings
              </button>
            </div>
          </div>
        )}
      </div>

      {/* MODAL: ADD / EDIT DISCOUNT PRODUCT */}
      {isModalOpen && (
        <div className={styles.modalBackdrop}>
          <div className={styles.modalCard}>
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle}>
                {editingId ? "Edit Discount Product" : "Add Discount Product"}
              </h3>
              <button
                type="button"
                className={styles.closeBtn}
                onClick={() => setIsModalOpen(false)}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveDiscountProduct}>
              <div className={styles.formGroup} style={{ marginBottom: 14 }}>
                <label className={styles.label}>Product / Banner Title</label>
                <input
                  type="text"
                  className={styles.input}
                  required
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  placeholder="e.g. ENGINEERED WOOD FLOORING SALE"
                />
              </div>

              <div className={styles.formRow} style={{ marginBottom: 14 }}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Price / Subtitle Note</label>
                  <input
                    type="text"
                    className={styles.input}
                    value={formData.priceNote}
                    onChange={(e) =>
                      setFormData({ ...formData, priceNote: e.target.value })
                    }
                    placeholder="e.g. From ৳185 per sq.ft. (Save 40%)"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Discount Badge (Optional)</label>
                  <input
                    type="text"
                    className={styles.input}
                    value={formData.badge}
                    onChange={(e) =>
                      setFormData({ ...formData, badge: e.target.value })
                    }
                    placeholder="e.g. UP TO 75% OFF"
                  />
                </div>
              </div>

              {/* Image Presets & Custom URL */}
              <div className={styles.formGroup} style={{ marginBottom: 14 }}>
                <label className={styles.label}>Select Photo Preset or Paste Custom URL</label>
                <div className={styles.presetsRow}>
                  {IMAGE_PRESETS.map((p) => (
                    <div
                      key={p.url}
                      className={`${styles.presetThumb} ${
                        formData.image === p.url ? styles.presetThumbActive : ""
                      }`}
                      onClick={() => setFormData({ ...formData, image: p.url })}
                    >
                      <img src={p.url} alt={p.name} className={styles.presetImg} />
                      <span className={styles.presetLabel}>{p.name}</span>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: 8 }}>
                  <input
                    type="text"
                    className={styles.input}
                    value={formData.image}
                    onChange={(e) =>
                      setFormData({ ...formData, image: e.target.value })
                    }
                    placeholder="Custom Image URL (https://...)"
                  />
                </div>
              </div>

              <div className={styles.formRow} style={{ marginBottom: 14 }}>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Button Text</label>
                  <input
                    type="text"
                    className={styles.input}
                    value={formData.linkText}
                    onChange={(e) =>
                      setFormData({ ...formData, linkText: e.target.value })
                    }
                    placeholder="Shop Now"
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Target Link</label>
                  <input
                    type="text"
                    className={styles.input}
                    value={formData.linkUrl}
                    onChange={(e) =>
                      setFormData({ ...formData, linkUrl: e.target.value })
                    }
                    placeholder="#products"
                  />
                </div>
              </div>

              <div className={styles.modalActions}>
                <button
                  type="button"
                  className={styles.btnCancel}
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className={styles.btnPrimary}>
                  {editingId ? "Save Product Changes" : "Add to Discount Section"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Notification Toast */}
      {toastMsg && <div className={styles.toast}>{toastMsg}</div>}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import styles from "./DiscountSection.module.css";
import { DiscountSettings } from "@/types/discount";
import initialDiscountData from "@/data/discounts.json";

interface DiscountSectionProps {
  initialData?: DiscountSettings;
}

export default function DiscountSection({ initialData }: DiscountSectionProps) {
  const [data, setData] = useState<DiscountSettings>(
    initialData || (initialDiscountData as DiscountSettings)
  );

  // Poll or fetch latest data from the backend API on load so admin changes reflect instantly
  useEffect(() => {
    let isMounted = true;
    async function fetchLatest() {
      try {
        const res = await fetch("/api/discounts", { cache: "no-store" });
        if (res.ok) {
          const json = await res.json();
          if (isMounted && json) {
            setData(json);
          }
        }
      } catch (err) {
        // Fallback to static data if API is temporarily unreachable
      }
    }
    fetchLatest();

    // Listen to custom event if admin panel updates in the same session
    const handleLocalUpdate = (e: CustomEvent<DiscountSettings>) => {
      if (e.detail) {
        setData(e.detail);
      }
    };
    window.addEventListener("discount-updated" as any, handleLocalUpdate);

    return () => {
      isMounted = false;
      window.removeEventListener("discount-updated" as any, handleLocalUpdate);
    };
  }, []);

  // If the admin turned off the discount section, DO NOT SHOW ON WEBSITE
  if (!data.isEnabled) {
    return null;
  }

  // Filter only active discount items
  const activeItems = (data.items || []).filter((item) => item.isActive !== false);

  if (activeItems.length === 0) {
    return null;
  }

  return (
    <section className={styles.discountSection} id="sale" aria-label="Discount Offers">
      {/* Top Header Row (Headline + View All Button) */}
      <div className={styles.headerRow}>
        <h2 className={styles.headline}>{data.headline}</h2>
        {data.viewAllText && (
          <a href={data.viewAllLink || "#products"} className={styles.viewAllBtn}>
            <span>{data.viewAllText}</span>
            <span aria-hidden="true">→</span>
          </a>
        )}
      </div>

      {/* Discount Cards Grid */}
      <div className={styles.grid}>
        {activeItems.map((item) => (
          <a
            key={item.id}
            href={item.linkUrl || "#products"}
            className={styles.card}
          >
            {/* Background image container */}
            <div className={styles.imageContainer}>
              <img
                src={item.image}
                alt={item.title}
                className={styles.cardImage}
                loading="lazy"
              />
            </div>

            {/* Dark gradient overlay for crystal clear text */}
            <div className={styles.overlay} />

            {/* Optional Sale / Discount Badge */}
            {item.badge && <span className={styles.badge}>{item.badge}</span>}

            {/* Bottom Content */}
            <div className={styles.cardContent}>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              {item.priceNote && (
                <p className={styles.priceNote}>{item.priceNote}</p>
              )}
              <span className={styles.shopNow}>
                {item.linkText || "Shop Now"}
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}


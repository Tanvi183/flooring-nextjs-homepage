"use client";

import { useEffect, useState } from "react";
import { materials } from "@/data/flooringData";
import styles from "./Hero.module.css";

const SLIDE_DURATION = 6000;

export default function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  // Auto-advance the material slideshow; restarts whenever the slide changes.
  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(
      () => setActive((i) => (i + 1) % materials.length),
      SLIDE_DURATION
    );
    return () => clearTimeout(timer);
  }, [active, paused]);

  const current = materials[active];

  return (
    <section className={styles.hero}>
      <div className={styles.glow} aria-hidden="true" />

      {/* ---------- LEFT: COPY ---------- */}
      <div className={styles.copy}>
        <span className={styles.badge}>
          <span className={styles.pulse} />
          New 2026 collection — now in showroom
        </span>

        <h1 className={styles.title}>
          <span className={styles.line}>A better foundation</span>
          <span className={styles.line}>
            for <em>everyday life.</em>
          </span>
        </h1>

        <p className={styles.lead}>
          Discover considered flooring in PVC, natural wood and SPC — selected to
          bring comfort, character and confidence to every space.
        </p>

        <ul className={styles.checklist}>
          <li>
            <svg
              className={styles.checkIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
            <span>Explore a wide range of flooring styles, from minimalist to chic</span>
          </li>
          <li>
            <svg
              className={styles.checkIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
            <span>Durable floors designed to suit every lifestyle</span>
          </li>
          <li>
            <svg
              className={styles.checkIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
            <span>Helping you choose the perfect floor for your home</span>
          </li>
        </ul>

        <div className={styles.actions}>
          <a className={styles.primary} href="#collections">
            Explore collections
            <span className={styles.primaryIcon}>↗</span>
          </a>
        </div>
      </div>

      {/* ---------- RIGHT: IMAGE STAGE ---------- */}
      <div
        className={styles.stage}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className={styles.frame}>
          {materials.map((m, i) => (
            <img
              key={m.id}
              src={m.image}
              alt={`${m.name} interior`}
              className={`${styles.slide} ${i === active ? styles.slideActive : ""}`}
            />
          ))}
          <div className={styles.shade} aria-hidden="true" />

          <span className={styles.chip}>
            Design <i>×</i> Durability
          </span>

          {/* Floating info card for the active material */}
          <div className={styles.infoCard} key={current.id}>
            <span className={styles.infoTag}>
              {current.number} / {current.tag}
            </span>
            <h3>{current.name}</h3>
            <p>{current.subtitle}</p>
            <a href="#products">
              Shop {current.name.split(" ")[0]} <b>→</b>
            </a>
          </div>

          {/* Material tabs with progress bars */}
          <div className={styles.tabs} role="tablist" aria-label="Flooring materials">
            {materials.map((m, i) => (
              <button
                key={m.id}
                role="tab"
                aria-selected={i === active}
                className={`${styles.tab} ${i === active ? styles.tabActive : ""}`}
                onClick={() => setActive(i)}
              >
                <span className={styles.tabLabel}>
                  {m.number} <b>{m.name.replace(" Flooring", "")}</b>
                </span>
                <span className={styles.track}>
                  {i === active && (
                    <span
                      key={`${m.id}-${active}`}
                      className={styles.progress}
                      style={{
                        animationDuration: `${SLIDE_DURATION}ms`,
                        animationPlayState: paused ? "paused" : "running",
                      }}
                    />
                  )}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <a className={styles.scroll} href="#collections" aria-label="Scroll to collections">
        <span />
        Scroll
      </a>
    </section>
  );
}

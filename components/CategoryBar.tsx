"use client";

import styles from "./CategoryBar.module.css";

interface CategoryItemData {
  id: string;
  name: string;
  tag: string;
  feature: string;
  image: string;
  href: string;
}

const CATEGORIES: CategoryItemData[] = [
  {
    id: "spc",
    name: "SPC Flooring",
    tag: "Rigid Core",
    feature: "100% Waterproof & Acoustic",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=85",
    href: "#collections",
  },
  {
    id: "wooden",
    name: "Wooden Flooring",
    tag: "Natural Grain",
    feature: "Solid & Engineered Oak",
    image: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=600&q=85",
    href: "#collections",
  },
  {
    id: "pvc",
    name: "PVC Flooring",
    tag: "Resilient Tile",
    feature: "Commercial Heavy Duty",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=600&q=85",
    href: "#collections",
  },
  {
    id: "decking",
    name: "Decking Floor",
    tag: "Outdoor WPC",
    feature: "Terrace & Balcony Teak",
    image: "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=600&q=85",
    href: "#collections",
  },
  {
    id: "vinyl-mat",
    name: "Vinyl Floor Mat",
    tag: "Washable Roll",
    feature: "Designer Runners & Mats",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=85",
    href: "#collections",
  },
];

export default function CategoryBar() {
  return (
    <section className={styles.categorySection} id="material-categories" aria-label="Flooring Categories">
      <div className={styles.ambientGlow} aria-hidden="true" />

      {/* Top Header Row */}
      <div className={styles.sectionHeader}>
        <div className={styles.headerLeft}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowDot} />
            <span>COLLECTIONS DIRECTORY</span>
          </div>
          <h2 className={styles.sectionTitle}>
            Explore By Flooring Category
          </h2>
        </div>
        <a href="#collections" className={styles.headerLink}>
          <span>View All Collections</span>
          <span aria-hidden="true">→</span>
        </a>
      </div>

      {/* 5 Modernized Category Cards */}
      <div className={styles.cardsRow}>
        {CATEGORIES.map((cat) => (
          <a key={cat.id} href={cat.href} className={styles.card}>
            {/* Dual-Ring Illuminated Circle */}
            <div className={styles.circleOuterHalo}>
              <div className={styles.circleInnerFrame}>
                <img
                  src={cat.image}
                  alt={cat.name}
                  className={styles.categoryPhoto}
                  loading="lazy"
                />
                <div className={styles.photoVignette} />
              </div>
            </div>

            {/* Floating Tag */}
            <span className={styles.specTag}>{cat.tag}</span>

            {/* Title & Sub-feature */}
            <h3 className={styles.categoryTitle}>{cat.name}</h3>
            <p className={styles.categoryFeature}>{cat.feature}</p>

            {/* Hover Indicator */}
            <span className={styles.exploreAction}>
              <span>Explore</span>
              <span className={styles.exploreArrow}>↗</span>
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

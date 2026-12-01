"use client";

import { useMemo, useState } from "react";
import { products, rooms } from "@/data/flooringData";

export default function ProductSection() {
  const [room, setRoom] = useState("All spaces");

  const filteredProducts = useMemo(
    () => (room === "All spaces" ? products : products.filter((p) => p.room === room)),
    [room]
  );

  return (
    <section className="section product-section" id="products">
      <div className="section-head product-head">
        <div>
          <div className="eyebrow">02 — THE EDIT</div>
          <h2>Find your <em>floor.</em></h2>
        </div>
        <a className="under-link" href="#contact">
          View all products <span>→</span>
        </a>
      </div>

      <div className="filter-row">
        <div className="filter-label">SHOP BY SPACE</div>
        <div className="filters">
          {rooms.map((r) => (
            <button
              key={r}
              onClick={() => setRoom(r)}
              className={room === r ? "filter active" : "filter"}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="product-grid">
        {filteredProducts.length ? (
          filteredProducts.map((p) => (
            <article className="product-card" key={p.name}>
              <a className="product-image" href="#contact">
                <img src={p.image} alt={`${p.name} flooring inspiration`} />
                <span className="product-label">{p.label}</span>
                <span className="product-arrow">↗</span>
              </a>
              <div className="product-meta">
                <span>{p.material} FLOORING</span>
                <span>{p.tone}</span>
              </div>
              <h3>{p.name}</h3>
              <div className="product-foot">
                <span>{p.price}</span>
                <a href="#contact">
                  Enquire <b>→</b>
                </a>
              </div>
            </article>
          ))
        ) : (
          <p className="empty-state">
            No featured products for this room yet. Explore all spaces instead.
          </p>
        )}
      </div>

      <p className="demo-note">
        Product names and imagery are presentation examples. Final catalogue, specifications and pricing will be added from your product data.
      </p>
    </section>
  );
}


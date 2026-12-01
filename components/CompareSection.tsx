"use client";

import { useState } from "react";

export default function CompareSection() {
  const [compareOpen, setCompareOpen] = useState(false);

  return (
    <section className="compare-section" id="compare">
      <div className="compare-intro">
        <div className="eyebrow">03 — CHOOSE WITH CONFIDENCE</div>
        <h2>
          Not sure which<br />
          <em>floor is right?</em>
        </h2>
        <p>
          Every space has different needs. Start with this simple overview, then speak with our team for product-specific advice.
        </p>
        <button
          className="button button-light"
          onClick={() => setCompareOpen(!compareOpen)}
        >
          {compareOpen ? "Hide comparison" : "Compare materials"} <span>↗</span>
        </button>
      </div>

      <div className="compare-table-wrap">
        <div className="compare-table">
          <div className="compare-row compare-header">
            <span>WHAT MATTERS</span>
            <b>PVC</b>
            <b>WOODEN</b>
            <b>SPC</b>
          </div>
          <div className="compare-row">
            <span>Overall feel</span>
            <span>Versatile</span>
            <span>Natural</span>
            <span>Rigid & stable</span>
          </div>
          <div className="compare-row">
            <span>Water resistance</span>
            <span>Product-dependent</span>
            <span>Finish-dependent</span>
            <span>Often highly resistant</span>
          </div>
          <div className="compare-row">
            <span>Visual character</span>
            <span>Many designs</span>
            <span>Authentic grain</span>
            <span>Wood & stone looks</span>
          </div>
          <div className="compare-row">
            <span>Typical appeal</span>
            <span>Practical value</span>
            <span>Timeless warmth</span>
            <span>Everyday resilience</span>
          </div>
        </div>

        <p className="compare-disclaimer">
          General guidance only. Actual performance varies by product construction, wear layer, finish and installation conditions.
        </p>

        {compareOpen && (
          <div className="compare-extra">
            <b>Need a more exact comparison?</b>
            <p>
              We can compare thickness, wear layer, warranty, installation method, maintenance and price once your product specifications are added.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}


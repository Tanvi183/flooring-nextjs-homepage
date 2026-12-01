"use client";

import { useState } from "react";

export default function CalculatorSection() {
  const [length, setLength] = useState("12");
  const [width, setWidth] = useState("10");
  const [waste, setWaste] = useState(true);

  const area = Math.max(0, Number(length) || 0) * Math.max(0, Number(width) || 0);
  const requiredArea = area * (waste ? 1.1 : 1);

  return (
    <section className="section calculator-section" id="calculator">
      <div className="calculator-copy">
        <div className="eyebrow">04 — PLAN YOUR PROJECT</div>
        <h2>
          Measure once.<br />
          <em>Plan with clarity.</em>
        </h2>
        <p>
          Get a quick estimate of the floor area you may need. We recommend confirming measurements and pack coverage with our team before ordering.
        </p>
      </div>

      <div className="calculator-card">
        <div className="calc-title">
          <span>AREA CALCULATOR</span>
          <span className="calc-icon">↗</span>
        </div>

        <div className="measure-fields">
          <label>
            Room length (ft)
            <input
              type="number"
              min="0"
              value={length}
              onChange={(e) => setLength(e.target.value)}
            />
          </label>
          <label>
            Room width (ft)
            <input
              type="number"
              min="0"
              value={width}
              onChange={(e) => setWidth(e.target.value)}
            />
          </label>
        </div>

        <label className="waste-toggle">
          <input
            type="checkbox"
            checked={waste}
            onChange={(e) => setWaste(e.target.checked)}
          />
          <span>Add 10% for cutting & wastage</span>
        </label>

        <div className="calc-result">
          <span>ESTIMATED FLOORING AREA</span>
          <strong>
            {requiredArea.toFixed(1)} <small>sq. ft.</small>
          </strong>
          <p>
            Room area: {area.toFixed(1)} sq. ft.{" "}
            {waste ? "· Includes 10% allowance" : "· No extra allowance"}
          </p>
        </div>

        <a className="button button-dark calc-button" href="#contact">
          Discuss my project <span>↗</span>
        </a>
      </div>
    </section>
  );
}


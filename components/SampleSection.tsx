export default function SampleSection() {
  return (
    <section className="sample-section" id="consultation">
      <div className="sample-photo">
        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85"
          alt="Flooring showroom and architectural interior"
        />
      </div>
      <div className="sample-copy">
        <div className="eyebrow">05 — MEASUREMENT & CONSULTATION</div>
        <h2>
          Good choices<br />
          start with <em>expert advice.</em>
        </h2>
        <p>
          Every room has unique light, subfloor conditions, and usage requirements. Schedule an on-site assessment or visit our studio to explore finishes, get laser-accurate room estimations, and find the perfect match.
        </p>
        <a className="button button-dark" href="#contact">
          Book Free Consultation <span>↗</span>
        </a>
      </div>
    </section>
  );
}


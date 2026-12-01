import { materials } from "@/data/flooringData";

export default function Collections() {
  return (
    <section className="section collections" id="collections">
      <div className="section-head">
        <div>
          <div className="eyebrow">01 — THE COLLECTIONS</div>
          <h2>
            Three materials.<br />
            <em>Endless possibilities.</em>
          </h2>
        </div>
        <p>
          Start with the feel you want. Explore three distinctive flooring options, each with its own character and practical benefits.
        </p>
      </div>

      <div className="material-grid">
        {materials.map((m) => (
          <a className={`material-card material-${m.id}`} href="#products" key={m.id}>
            <img src={m.image} alt={`${m.name} interior inspiration`} />
            <div className="material-overlay" />
            <div className="material-top">
              <span>{m.number} / MATERIAL</span>
              <span className="circle-arrow">↗</span>
            </div>
            <div className="material-bottom">
              <span className="material-tag">{m.tag}</span>
              <h3>{m.name}</h3>
              <p>{m.subtitle}</p>
              <span className="material-link">
                Explore collection <b>→</b>
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}


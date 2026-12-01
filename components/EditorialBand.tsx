export default function EditorialBand() {
  return (
    <section className="editorial-band" id="inspiration">
      <div className="editorial-image">
        <img
          src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1500&q=85"
          alt="Warm contemporary living room with timber flooring"
        />
      </div>
      <div className="editorial-copy">
        <div className="eyebrow">A FLOOR FOR EVERY FEELING</div>
        <h2>
          Make room for<br />
          <em>your kind of living.</em>
        </h2>
        <p>
          From quiet bedrooms to lively family spaces and high-traffic workplaces, the right floor makes everything feel more considered.
        </p>
        <a className="under-link" href="#products">
          Find your look <span>→</span>
        </a>
        <div className="editorial-index">
          02 <span>/</span> 05
        </div>
      </div>
    </section>
  );
}


import { realHomes } from "@/data/flooringData";

export default function RealHomesSection() {
  return (
    <section className="section real-homes-section" id="real-homes">
      <div className="section-head real-homes-head">
        <div>
          <div className="eyebrow">CUSTOMER PROJECTS & INSPIRATION</div>
          <h2>
            REAL HOMES.<br />
            <em>Styled by you.</em>
          </h2>
        </div>
        <div className="real-homes-header-action">
          <span className="real-homes-social-tag">Tag @formfloor on Instagram</span>
          <a className="button button-dark" href="#products">
            View all real homes <span>↗</span>
          </a>
        </div>
      </div>

      <div className="real-homes-cards">
        {realHomes.map((card) => (
          <article className="real-home-card" key={card.id}>
            {/* MAIN IMAGE */}
            <div className="real-home-main-image">
              <img
                src={card.image}
                alt={`${card.name}'s home with ${card.product.name}`}
                loading="lazy"
              />
              <span className="real-home-room-badge">{card.room}</span>
            </div>

            {/* CONTENT AREA */}
            <div className="real-home-content">
              <div className="real-home-top">
                <div className="real-home-name">{card.name}</div>
                <div className="real-home-rating">
                  <span className="stars" aria-label="5 out of 5 stars">★★★★★</span>
                  <span className="rate-num">{card.rating}</span>
                </div>
              </div>
              <div className="real-home-insta">{card.handle}</div>

              <p className="real-home-desc">{card.review}</p>

              <div className="real-home-product">
                <img
                  className="real-home-prod-img"
                  src={card.product.image}
                  alt={card.product.name}
                  loading="lazy"
                />
                <div className="real-home-prod-info">
                  <span className="real-home-prod-cat">{card.product.category}</span>
                  <div className="real-home-prod-title">{card.product.name}</div>
                  <a href={card.product.link} className="real-home-shop-link">
                    Shop this floor <b>→</b>
                  </a>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}


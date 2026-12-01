import styles from "./WhyChooseUs.module.css";

const FEATURES = [
  {
    id: "price-match",
    title: "Price Match Promise",
    subtitle: "Found it cheaper? We'll match it!",
    icon: (
      <svg className={styles.iconSvg} viewBox="0 0 24 24">
        {/* Heart with small inner check or price tag outline */}
        <path
          d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M9.5 11.5l1.8 1.8 3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "fast-delivery",
    title: "Fast Nationwide Delivery",
    subtitle: "Your flooring delivered quickly and reliably across the country",
    icon: (
      <svg className={styles.iconSvg} viewBox="0 0 24 24">
        {/* Delivery Truck */}
        <rect x="1" y="3" width="15" height="13" rx="1" strokeLinecap="round" strokeLinejoin="round" />
        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="5.5" cy="18.5" r="2.5" />
        <circle cx="18.5" cy="18.5" r="2.5" />
      </svg>
    ),
  },
  {
    id: "expert-installation",
    title: "Expert Installation",
    subtitle: "Flawless fitting by our accredited master flooring specialists",
    icon: (
      <svg className={styles.iconSvg} viewBox="0 0 24 24">
        {/* Precision Craftsman Tool */}
        <path
          d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "rated-excellent",
    title: "Trustpilot Rated Excellent",
    subtitle: "Thousands of happy customers",
    icon: (
      <svg className={styles.iconSvg} viewBox="0 0 24 24">
        {/* Star */}
        <polygon
          points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export default function WhyChooseUs() {
  return (
    <section className={styles.section} id="why-choose-us" aria-label="Why Choose Us">
      {/* Subtle Floral Motif Watermark on Left (as in reference image) */}
      <svg
        className={styles.watermark}
        viewBox="0 0 200 200"
        fill="currentColor"
        aria-hidden="true"
      >
        <g transform="translate(100, 100)">
          {/* 6 radial petals */}
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <path
              key={deg}
              transform={`rotate(${deg})`}
              d="M0,0 C20,-40 60,-55 90,-25 C120,5 95,50 65,55 C35,60 10,25 0,0 Z"
            />
          ))}
          <circle cx="0" cy="0" r="16" fill="#ffffff" />
        </g>
      </svg>

      <div className={styles.container}>
        {/* Centered Header */}
        <div className={styles.header}>
          <span className={styles.eyebrow}>WHY CHOOSE US</span>
          <h2 className={styles.title}>Discover the Magic</h2>
        </div>

        {/* 4 Feature Items */}
        <div className={styles.grid}>
          {FEATURES.map((feat) => (
            <div key={feat.id} className={styles.item}>
              <div className={styles.iconCircle}>{feat.icon}</div>
              <h3 className={styles.itemTitle}>{feat.title}</h3>
              <p className={styles.itemSubtitle}>{feat.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

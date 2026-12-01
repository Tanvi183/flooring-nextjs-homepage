export default function Footer() {
  return (
    <footer id="contact">
      <div className="footer-top">
        <div>
          <a className="brand footer-brand" href="#">
            <span className="brand-mark">F.</span>
            <span>
              FORM<span className="brand-light">FLOOR</span>
              <small>FLOORING STUDIO</small>
            </span>
          </a>
          <p>
            Considered flooring for<br />
            the spaces that matter.
          </p>
        </div>
        <div className="footer-links">
          <div>
            <b>EXPLORE</b>
            <a href="#collections">PVC Flooring</a>
            <a href="#collections">Wooden Flooring</a>
            <a href="#collections">SPC Flooring</a>
            <a href="#real-homes">Real Homes</a>
            <a href="#compare">Compare materials</a>
          </div>
          <div>
            <b>LET&apos;S TALK</b>
            <a href="mailto:hello@example.com">hello@example.com</a>
            <a href="#trade">Trade enquiries</a>
            <a href="#consultation">Book consultation</a>
            <a href="#contact">Contact us</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 FORM FLOOR. BRAND CONCEPT.</span>
        <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
          <a href="/admin" style={{ color: "inherit", opacity: 0.7, fontSize: "11px", textDecoration: "none", letterSpacing: "0.04em" }}>
            Store Admin / Discounts ⚙
          </a>
          <span>MADE FOR BETTER SPACES ↗</span>
        </div>
      </div>
    </footer>
  );
}


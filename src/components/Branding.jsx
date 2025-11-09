import { Link } from "react-router-dom";

export default function Branding() {
  return (
    <section style={styles.section}>
      <Link to="/services" style={styles.back}>← Back</Link>
      <h2 style={styles.quote}>
        “A brand is a voice, and a product is a souvenir.” – Lisa Gansky
      </h2>

      <div style={styles.layout}>
        <img
          src="/assets/Branding.png"
          alt="Branding"
          style={styles.image}
        />

        <div style={styles.text}>
          <p>
            A brand isn’t just what you see – it’s what you remember, what you carry home,
            and what you trust. We shape brands that people remember, return to, and fall in love with.
          </p>

          <h3>V creates:</h3>
          <ul>
            <li>Branding & Communication</li>
            <li>Market Mapping</li>
            <li>Content Management</li>
            <li>Social Media Management</li>
            <li>Rebranding</li>
          </ul>

          <Link to="/contact" style={styles.explore}>
            Explore Now →
          </Link>
        </div>
      </div>
    </section>
  );
}

const styles = {
  section: { padding: "40px 8%", fontFamily: "Poppins, sans-serif" },
  back: { textDecoration: "none", color: "#f26c3f", fontWeight: 600 },
  quote: {
    fontStyle: "italic",
    textAlign: "center",
    margin: "20px 0 40px",
    fontSize: "22px",
  },
  layout: {
    display: "flex",
    flexWrap: "wrap",
    gap: "40px",
    alignItems: "center",
    justifyContent: "center",
  },
  image: { width: "400px", borderRadius: "8px", boxShadow: "0 4px 20px rgba(0,0,0,0.2)" },
  text: { flex: 1, minWidth: "300px", fontSize: "16px", lineHeight: "1.6" },
  explore: {
    display: "inline-block",
    marginTop: "20px",
    color: "#f26c3f",
    fontWeight: 600,
    textDecoration: "none",
  },
};

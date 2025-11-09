import { Link } from "react-router-dom";

export default function ArtCuration() {
  return (
    <section style={styles.section}>
      <Link to="/services" style={styles.back}>← Back</Link>
      <h2 style={styles.quote}>
        “We take art where it belongs, to the people.” – Vernita Verma
      </h2>

      <div style={styles.layout}>
        <img
          src="/assets/Art Curation.jpg"
          alt="Art Curation"
          style={styles.image}
        />

        <div style={styles.text}>
          <p>
            Art isn’t meant to sit on distant walls – it’s meant to breathe, to travel,
            to belong. Through every festival, every performance, and every gathering,
            we help stories find their stage and their people.
          </p>

          <h3>V curates:</h3>
          <ul>
            <li>Art Festivals</li>
            <li>Live Performances</li>
            <li>Community Events</li>
            <li>Cultural Storytelling</li>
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

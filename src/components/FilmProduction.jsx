import { Link } from "react-router-dom";

export default function FilmProduction() {
  return (
    <section style={styles.section}>
      <Link to="/services" style={styles.back}>← Back</Link>
      <h2 style={styles.quote}>
        “Filmmaking is a chance to live many lifetimes.” – Robert Altman
      </h2>

      <div style={styles.layout}>
        <img
          src="/assets/Flim production.jpg"
          alt="Film Production"
          style={styles.image}
        />

        <div style={styles.text}>
          <p>
            Who says films are just an escape? We see them as a way to live many lives –
            to feel, to explore, and to tell stories that stay. And with each film,
            we carry new memories and new reasons to keep creating.
          </p>

          <h3>V crafts:</h3>
          <ul>
            <li>Documentaries</li>
            <li>Corporate Videos</li>
            <li>2D Animation Videos</li>
            <li>3D Animation Videos</li>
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

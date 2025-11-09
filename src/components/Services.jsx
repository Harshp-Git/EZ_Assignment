import { Link } from "react-router-dom";

export default function Services() {
  return (
    <div className="services-container">
      <div className="services-grid">

        <Link to="/services/film-production" className="service-card">
          <img src="/assets/Flim production.jpg" alt="Film Production" className="service-image" />
          <h3 className="service-title">Film Production</h3>
        </Link>

        <Link to="/services/branding" className="service-card">
          <img src="/assets/Branding.png" alt="Branding" className="service-image" />
          <h3 className="service-title">Branding</h3>
        </Link>

        <Link to="/services/art-curation" className="service-card">
          <img src="/assets/Art Curation.jpg" alt="Art Curation" className="service-image" />
          <h3 className="service-title">Art Curation</h3>
        </Link>

      </div>
    </div>
  );
}

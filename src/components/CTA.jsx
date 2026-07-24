import { Link } from "react-router-dom";
function CTA() {
  return (
    <section className="cta">
      <div className="container">
        <h2>Ready to grow your business?</h2>

        <p>Start your free 14-day trial today.</p>

        <Link to="/contact" className="btn">
          Get Started
        </Link>
      </div>
    </section>
  );
}

export default CTA;

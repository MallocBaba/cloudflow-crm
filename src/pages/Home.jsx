import { FaArrowRight } from "react-icons/fa";
import { FaChartLine, FaUsers, FaRobot } from "react-icons/fa";
import { useEffect } from "react";
import { Link } from "react-router-dom";

function Home() {
  useEffect(() => {
    document.title = "CloudFlow CRM | Home";
  }, []);
  return (
    <main>
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-text">
            <h1>Grow Your Business with CloudFlow CRM</h1>

            <p>
              Manage leads, automate workflows and close more deals with our
              modern CRM platform.
            </p>

            <div className="hero-buttons">
              <Link to="/contact" className="btn">
                Get Started <FaArrowRight />
              </Link>
              <button className="btn-outline">Live Demo</button>
            </div>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700"
              alt="CRM Dashboard"
            />
          </div>
        </div>
      </section>
      <section className="features">
        <div className="container">
          <h2>Why Choose CloudFlow CRM?</h2>

          <div className="feature-grid">
            <div className="feature-card">
              <FaUsers className="feature-icon" />
              <h3>Lead Management</h3>
              <p>Organize, track and convert leads efficiently.</p>
            </div>

            <div className="feature-card">
              <FaChartLine className="feature-icon" />
              <h3>Sales Analytics</h3>
              <p>Monitor sales performance with real-time insights.</p>
            </div>

            <div className="feature-card">
              <FaRobot className="feature-icon" />
              <h3>Automation</h3>
              <p>Save time using automated workflows.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="trusted">
        <div className="container">
          <p>Trusted by 5000+ businesses worldwide</p>

          <div className="company-logos">
            <span>Google</span>
            <span>Microsoft</span>
            <span>Amazon</span>
            <span>Adobe</span>
            <span>Spotify</span>
          </div>
        </div>
      </section>

      <section className="testimonials">
        <div className="container">
          <h2>What Our Clients Say</h2>

          <div className="testimonial-grid">
            <div className="testimonial-card">
              <p>
                "CloudFlow CRM increased our sales by 40% in just three months."
              </p>

              <h4>Rahul Sharma</h4>
              <span>CEO, TechNova</span>
            </div>

            <div className="testimonial-card">
              <p>"Easy to use and powerful automation features."</p>

              <h4>Priya Singh</h4>
              <span>Sales Manager</span>
            </div>

            <div className="testimonial-card">
              <p>"Best CRM we've ever used for lead management."</p>

              <h4>Amit Verma</h4>
              <span>Founder, GrowUp</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;

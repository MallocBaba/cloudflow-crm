import { FaPhone, FaEnvelope, FaLocationDot } from "react-icons/fa6";
import { useEffect } from "react";
function Contact() {
  useEffect(() => {
    document.title = "CloudFlow CRM | Contact";
}, []);
  return (
    <main>
      <section className="contact-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p>We'd love to hear from you. Get in touch with our team.</p>
        </div>
      </section>

      <section className="contact-section">
        <div className="container contact-grid">
          <div className="contact-info">
            <h2>Get in Touch</h2>

            <p>
              <FaEnvelope/> hello@cloudflowcrm.com
            </p>

            <p>
              <FaPhone/> +91 98765 43210
            </p>

            <p>
              <FaLocationDot/> Lucknow, Uttar Pradesh, India
            </p>

            <div className="map-placeholder">Google Map</div>
          </div>

          <form className="contact-form">
            <input type="text" placeholder="Your Name" />

            <input type="email" placeholder="Your Email" />

            <input type="text" placeholder="Subject" />

            <textarea rows="6" placeholder="Your Message"></textarea>

            <button className="btn">Send Message</button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Contact;

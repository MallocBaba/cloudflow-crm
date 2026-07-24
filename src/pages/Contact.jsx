import { FaPhone, FaEnvelope, FaLocationDot } from "react-icons/fa6";
import { useEffect, useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    document.title = "CloudFlow CRM | Contact";
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !message) {
      alert("Please fill all required fields.");
      return;
    }

    setSuccess(true);

    setName("");
    setEmail("");
    setCompany("");
    setMessage("");

    // Success message 4 sec baad hide ho jayega
    setTimeout(() => {
      setSuccess(false);
    }, 4000);
  };

  return (
    <main>
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <h1>Contact Us</h1>
          <p>We'd love to hear from you. Get in touch with our team.</p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="container contact-grid">
          {/* Contact Info */}
          <div className="contact-info">
            <h2>Get in Touch</h2>

            <p>
              <FaEnvelope /> hello@cloudflowcrm.com
            </p>

            <p>
              <FaPhone /> +91 98765 43210
            </p>

            <p>
              <FaLocationDot /> Lucknow, Uttar Pradesh, India
            </p>

            <div className="map-placeholder">Google Map</div>
          </div>

          {/* Contact Form */}
          <div>
            {success && (
              <div className="success-message">
                ✅ Thank you! Your message has been sent successfully.
              </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <input
                type="text"
                placeholder="Company Name"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />

              <textarea
                rows="6"
                placeholder="Write your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              ></textarea>

              <button type="submit" className="btn">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contact;

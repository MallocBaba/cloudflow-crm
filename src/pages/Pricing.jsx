import { FaCheckCircle } from "react-icons/fa";
import { useEffect } from "react";
function Pricing() {
  useEffect(() => {
    document.title = "CloudFlow CRM | Pricing";
  }, []);
  return (
    <main>
      <section className="pricing-hero">
        <div className="container">
          <h1>Simple & Transparent Pricing</h1>
          <p>Choose the plan that fits your business.</p>
        </div>
      </section>

      <section className="pricing-section">
        <div className="container">
          <div className="pricing-grid">
            <div className="pricing-card">
              <h3>Starter</h3>
              <h2>$0</h2>
              <p>Perfect for individuals</p>

              <ul>
                <li>
                  <FaCheckCircle /> 100 Leads
                </li>
                <li>
                  <FaCheckCircle /> Basic Reports
                </li>
                <li>
                  <FaCheckCircle /> Email Support
                </li>
              </ul>

              <button className="btn">Get Started</button>
            </div>

            <div className="pricing-card popular">
              <span className="badge">Most Popular</span>

              <h3>Professional</h3>
              <h2>$29/mo</h2>

              <p>Perfect for growing teams</p>

              <ul>
                <li>
                  <FaCheckCircle /> Unlimited Leads
                </li>
                <li>
                  <FaCheckCircle /> Advanced Analytics
                </li>
                <li>
                  <FaCheckCircle /> Automation
                </li>
                <li>
                  <FaCheckCircle /> Priority Support
                </li>
              </ul>

              <button className="btn">Start Free Trial</button>
            </div>

            <div className="pricing-card">
              <h3>Enterprise</h3>
              <h2>Custom</h2>

              <p>For large organizations</p>

              <ul>
                <li>
                  <FaCheckCircle /> Everything in Pro
                </li>
                <li>
                  <FaCheckCircle /> Dedicated Manager
                </li>
                <li>
                  <FaCheckCircle /> API Access
                </li>
                <li>
                  <FaCheckCircle /> 24/7 Support
                </li>
              </ul>

              <button className="btn">Contact Sales</button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Pricing;

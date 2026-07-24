import { useEffect } from "react";
function Product() {
  useEffect(() => {
    document.title = "CloudFlow CRM | Product";
  }, []);
  return (
    <main>

      <section className="product-hero">
        <div className="container">
          <h1>Hello Amish</h1>
          <h1>Everything You Need to Manage Customers</h1>

          <p>
            CloudFlow CRM helps your team track leads,
            automate tasks and grow sales faster.
          </p>

        </div>
      </section>

      <section className="product-features">

        <div className="container">

          <div className="product-grid">

            <div className="product-card">
              <h3>Lead Tracking</h3>
              <p>
                Keep all customer information in one place.
              </p>
            </div>

            <div className="product-card">
              <h3>Sales Dashboard</h3>
              <p>
                Monitor team performance with live reports.
              </p>
            </div>

            <div className="product-card">
              <h3>Email Automation</h3>
              <p>
                Send automated follow-up emails.
              </p>
            </div>

            <div className="product-card">
              <h3>Task Management</h3>
              <p>
                Assign tasks and never miss deadlines.
              </p>
            </div>

            <div className="product-card">
              <h3>Reports</h3>
              <p>
                Download detailed business reports anytime.
              </p>
            </div>

            <div className="product-card">
              <h3>24/7 Support</h3>
              <p>
                Our support team is always available.
              </p>
            </div>

          </div>

        </div>

      </section>

    </main>
  );
}

export default Product;
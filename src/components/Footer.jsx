function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-logo">
          <img
            src="/favicon.png"
            alt="CloudFlow CRM Logo"
            className="logo-img"
          />
          <h2>CloudFlow CRM</h2>
        </div>
        {/* <img src="/favicon.png" alt="CloudFlow CRM Logo" className="logo-img" />
        <h2>CloudFlow CRM</h2> */}

        <p>Helping businesses manage customers smarter.</p>

        <hr />

        <small>
          © 2026 CloudFlow CRM | Built for Digital Heroes Training Task
        </small>
      </div>
    </footer>
  );
}

export default Footer;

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

        <p>Helping businesses manage customers smarter.</p>

        <hr />

        <small>
          © 2026 CloudFlow CRM | Built for{" "}
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
          >
            Digital Heroes
          </a>{" "}
          Training Task
        </small>
      </div>
    </footer>
  );
}

export default Footer;

import "./Footer.css";

const Footer = () => {
  return (
    <>
      <footer className="site-footer">
        <div className="footer-logo-name">
          <span className="logo-icon">&#9749;</span>
          <span className="logo-name">Cafe Italia</span>
        </div>

        <nav className="footer-nav">
          <a href="#">HOME</a>
          <a href="#">MENU</a>
          <a href="#">ABOUT</a>
          <a href="#">CONTACT</a>
        </nav>

        <div className="social-icons">
          <a href="#" aria-label="Instagram">
            <i className="fab fa-instagram"></i>
          </a>
          <a href="#" aria-label="Facebook">
            <i className="fab fa-facebook-f"></i>
          </a>
          <a href="#" aria-label="Google">
            <i className="fab fa-google"></i>
          </a>
        </div>

        <div className="copyright">
          &copy; 2025 Cafe Italia. All Rights Reserved |{" "}
          <span className="powered">Powered by Foodiz</span>
        </div>
      </footer>
    </>
  );
};

export default Footer;

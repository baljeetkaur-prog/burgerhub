import { FaInstagram, FaFacebookF, FaYoutube, FaSnapchatGhost } from "react-icons/fa";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* LEFT */}
        <div className="footer-col footer-left">
          <a href="/" className="burger-logo">BurgerHub</a>
          <p className="footer-desc">
            Indulge in Burger Hub's exquisite flavors: a gastronomic haven where
            culinary delights meet cozy coffee charm.
          </p>
        </div>

        {/* RIGHT */}
        <div className="footer-col footer-right">
          {/* Address */}
          <div className="footer-block">
            <h4 className="footer-title">Address</h4>
            <p>123 Food Street, Gourmet City</p>
            <p>+91 98765 43210</p>
            <p>hello@burgerhub.com</p>
          </div>

          {/* Contact */}
          <div className="footer-block">
            <h4 className="footer-title">Contact Us</h4>
            <p>+91 91234 56789</p>
            <p>+91 99887 66554</p>
            <p>support@burgerhub.com</p>
          </div>

          {/* Working Hours */}
          <div className="footer-block">
            <h4 className="footer-title">Working Hours</h4>
            <p>Monday – Friday: 09:00 – 23:30</p>
            <p>Saturday: 09:00 – 00:30</p>
            <p>Sunday: 11:00 – 23:00</p>
            <p className="footer-note">
              <em>*We are closed on holidays.</em>
            </p>
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} BurgerHub. All rights reserved.</p>

        <div className="footer-socials">
          <FaInstagram />
          <FaFacebookF />
          <FaYoutube />
          <FaSnapchatGhost />
        </div>
      </div>
    </footer>
  );
}

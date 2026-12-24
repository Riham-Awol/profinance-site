import { useState } from "react"
import {
  Mail,
  Phone,
  VoicemailIcon as Fax,
  MapPin,
  ArrowRight,
  Clock,
  Shield,
  Award,
} from "lucide-react"
import { Link } from "react-router-dom"
import { company, serviceNames, slugify } from "../data/company"
import "./Footer.css"


export default function Footer() {
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e) => {
    e.preventDefault()
    e.target.reset()
    setSubscribed(true)
  }

  return (
    <footer className="footer-container">
      {/* Main Footer Content */}
      <div className="footer-main">
        <div className="footer-content">
          {/* About Info */}
          <div className="footer-section">
            <div className="footer-logo">
              <div className="logo-icon">
                <Award size={28} />
              </div>
              <h3 className="footer-title">ProFinance</h3>
            </div>
            <p className="footer-description">
              ProFinance is dedicated to providing top financial services to help you manage your money wisely and
              achieve your financial goals.
            </p>
          </div>

          {/* Services */}
          <div className="footer-section">
            <h3 className="footer-title">Services</h3>
            <ul className="footer-links">
              {serviceNames.map((name) => (
                <li key={name} className="footer-link-item">
                  <Link to={`/services#${slugify(name)}`} className="footer-link">
                    <ArrowRight size={12} />
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Office Address Section */}
          <div className="footer-section">
            <h3 className="footer-title">Office Address</h3>
            <div className="address-section-footer">
              <div className="address-title-footer">
                <MapPin size={14} />
                Our Office
              </div>
              <div className="address-info-footer">
                {company.addressLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
                <p>United States</p>
              </div>
            </div>
            <div className="trust-badges">
              <div className="trust-badge">
                <Shield size={18} />
                <span>Secure & Confidential</span>
              </div>
              <div className="trust-badge">
                <Award size={18} />
                <span>Licensed Professionals</span>
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="footer-section">
            <h3 className="footer-title">Contact Info</h3>
            <div className="footer-contact-info">
              <div className="footer-contact-item">
                <Mail size={14} />
                <span>{company.supportEmail}</span>
              </div>
              <div className="footer-contact-item">
                <Phone size={14} />
                <span>{company.phone}</span>
              </div>
              <div className="footer-contact-item">
                <Fax size={14} />
                <span>+1 (555) 765-4321</span>
              </div>
              <div className="footer-contact-item">
                <Clock size={14} />
                <span>Mon - Fri: 9:00 AM - 6:00 PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="newsletter-section">
        <div className="newsletter-content">
          <div className="newsletter-info">
            <h3>Stay Updated</h3>
            <p>Subscribe to our newsletter for financial tips and updates</p>
          </div>
          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              required
              placeholder="Enter your email address"
              aria-label="Email address for the newsletter"
              className="newsletter-input"
            />
            <button type="submit" className="newsletter-button">
              Subscribe
              <ArrowRight size={14} />
            </button>
          </form>
          <p className="newsletter-status" role="status">
            {subscribed && "Thanks! This is a demo website, so your address was not stored."}
          </p>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <div className="copyright">
            <p>ProFinance ©{new Date().getFullYear()} All rights reserved</p>
            <p>Portfolio demo. ProFinance is a fictional company.</p>
          </div>
          <div className="footer-bottom-links">
            <Link to="/privacyPolicy" className="bottom-link">
              Privacy Policy
            </Link>
            <span className="separator">•</span>
            <Link to="/termsOfService" className="bottom-link">
              Terms of Service
            </Link>
            <span className="separator">•</span>
            <Link to="/faq" className="bottom-link">
              FAQ
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

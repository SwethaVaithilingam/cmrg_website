import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-col footer-col--brand">
          <h3 className="footer-title">Adolescent Mental Health Helpline Project</h3>
          <p className="footer-tag">CMRG / Government-Funded Research Project</p>
          <p className="footer-desc">
            Supporting mental-health awareness, early identification, and referral
            for students of government schools in Tamil Nadu.
          </p>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/assessments">Assessments</Link></li>
            <li><Link to="/how-it-works">How It Works</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Additional</h4>
          <ul>
            <li><Link to="/services#privacy">Privacy</Link></li>
            <li><Link to="/about#disclaimer">Disclaimer</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Institution</h4>
          <ul className="footer-plain">
            <li>Bharathidasan University</li>
            <li>Department of Social Work</li>
            <li>sivagami@bdu.ac.in</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom container">
        <p>© 2026 Bharathidasan University. All rights reserved.</p>
      </div>
    </footer>
  )
}

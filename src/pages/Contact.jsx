import { useState } from 'react'
import { Mail, MapPin, Building2, User } from 'lucide-react'
import SectionTitle from '../components/SectionTitle.jsx'
import '../components/Shared.css'
import './Contact.css'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="section">
      <div className="container">
        <SectionTitle eyebrow="Contact" title="Contact Us" />

        <div className="contact-grid">
          <div className="contact-info">
            <ul className="info-list">
              <li>
                <span className="info-label"><User size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} aria-hidden="true" />Principal Investigator</span>
                <span className="info-value info-value--placeholder">Dr.A.Sivagami</span>
              </li>
              <li>
                <span className="info-label"><Building2 size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} aria-hidden="true" />Department</span>
                <span className="info-value info-value--placeholder">Social Work</span>
              </li>
              <li>
                <span className="info-label">Institution</span>
                <span className="info-value info-value--placeholder">Bharathidasan University</span>
              </li>
              <li>
                <span className="info-label"><Mail size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} aria-hidden="true" />Email</span>
                <span className="info-value info-value--placeholder">sivagami@bdu.ac.in</span>
              </li>
              <li>
                <span className="info-label"><MapPin size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} aria-hidden="true" />Address</span>
                <span className="info-value info-value--placeholder">Bharathidasan University, Tiruchirappalli-620 024</span>
              </li>
            </ul>

            <div className="map-placeholder" style={{ marginTop: 24 }}>
            <iframe
              title="Bharathidasan University Location"
              src="https://www.google.com/maps?q=Bharathidasan%20University,%20Palkalaiperur,%20Tiruchirappalli%20620024&output=embed"
              width="100%"
              height="250"
              style={{
                border: 0,
                borderRadius: '12px',
                display: 'block'
              }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
          </div>

          <div className="contact-form-wrap">
            {submitted ? (
              <div className="card" role="status">
                <h3 style={{ marginBottom: 8 }}>Message received</h3>
                <p style={{ marginBottom: 0, color: 'var(--text-muted)' }}>
                  Thank you for reaching out. This form is not yet connected
                  to a backend, so no message has actually been sent.
                </p>
              </div>
            ) : (
              <form className="card contact-form" onSubmit={handleSubmit}>
                <div className="form-field">
                  <label htmlFor="name">Name</label>
                  <input id="name" name="name" type="text" required autoComplete="name" />
                </div>
                <div className="form-field">
                  <label htmlFor="email">Email</label>
                  <input id="email" name="email" type="email" required autoComplete="email" />
                </div>
                <div className="form-field">
                  <label htmlFor="subject">Subject</label>
                  <input id="subject" name="subject" type="text" required />
                </div>
                <div className="form-field">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows="5" required />
                </div>
                <button type="submit" className="btn btn-primary">Submit</button>
              </form>
            )}

            <p className="contact-urgent-note">
              For urgent mental-health concerns, please use the approved
              emergency or professional support channels rather than this
              contact form.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

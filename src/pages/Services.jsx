import { BookOpen, ScanSearch, Search, Users, Stethoscope, Lock } from 'lucide-react'
import SectionTitle from '../components/SectionTitle.jsx'
import ObjectiveCard from '../components/ObjectiveCard.jsx'
import '../components/Shared.css'

const services = [
  { icon: BookOpen, title: 'Mental Health Awareness', description: 'Educational information to improve students\u2019 understanding of mental health.' },
  { icon: ScanSearch, title: 'Screening Support', description: 'Digital assessment using project-selected questionnaires.' },
  { icon: Search, title: 'Early Identification', description: 'Identification of students who may benefit from additional support.' },
  { icon: Users, title: 'Counselling Referral', description: 'Information about available counsellors and mental-health professionals.' },
  { icon: Stethoscope, title: 'Professional Referral', description: 'High-risk cases can be referred to appropriate qualified professionals according to the project\u2019s established referral procedure.' },
]

export default function Services() {
  return (
    <>
      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Support & Services"
            title="Support & Services"
            lede="The project provides awareness, screening, and referral support. The application itself does not provide emergency psychiatric treatment."
          />
          <div className="grid grid-3">
            {services.map((s) => (
              <ObjectiveCard key={s.title} {...s} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" id="privacy">
        <div className="container" style={{ maxWidth: 880 }}>
          <div className="assessment-header">
            <span className="objective-icon" aria-hidden="true"><Lock size={22} strokeWidth={1.75} /></span>
            <h2 style={{ margin: '16px 0 8px' }}>Privacy & Confidentiality</h2>
          </div>
          <p>
            We recognize that mental-health information is sensitive. The
            project is designed with privacy and confidentiality as
            important considerations. Information collected through the
            application should be handled according to the approved research
            protocol, applicable institutional requirements, and relevant
            ethical and data-protection procedures.
          </p>
          <div className="grid grid-3" style={{ marginTop: 24 }}>
            {[
              'Confidential handling of information',
              'Responsible data management',
              'Research ethics',
              'Secure access',
              'Controlled referral information',
            ].map((item) => (
              <div className="card" key={item} style={{ padding: 18 }}>
                <p style={{ margin: 0, fontWeight: 600, color: 'var(--purple-dark)', fontSize: '0.94rem' }}>{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

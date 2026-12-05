import { Link } from 'react-router-dom'
import RiskGaugeIllustration from './RiskGaugeIllustration.jsx'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy fade-in">
          <div className='project-label'>
           <img src="/assets/tamilnadu_logo_web.png" alt="Government of Tamil Nadu" className="tamil-nadu-logo" />
          <span className="eyebrow">CMRG / Government-Funded Research Project</span>
          </div>
          <h1 className="hero-title">
            Enhancing Mental Health Support to the Students of Government Schools in Tamil Nadu through Adolescents Helpline Services
          </h1>
          <p className="hero-sub">
            This project focuses on developing a mobile-based platform to help
            adolescent students understand their mental well-being, identify
            psychological distress at an early stage, and connect students who
            may require additional professional support.
          </p>
          <div className="btn-row">
            <Link to="/about" className="btn btn-primary">Learn About the Project</Link>
            <Link to="/assessments" className="btn btn-secondary">Explore Assessments</Link>
          </div>
        </div>

        <div className="hero-visual fade-in" aria-hidden="false">
          <RiskGaugeIllustration />
        </div>
      </div>
    </section>
  )
}

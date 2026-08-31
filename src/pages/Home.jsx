import { Link } from 'react-router-dom'
import {
  HeartHandshake, Search, MessageCircleHeart, Gauge, Stethoscope, HelpingHand,
  UserCheck, ClipboardList, ScanSearch, SplitSquareVertical, LifeBuoy,
  CircleCheck, CircleDot, CircleAlert, OctagonAlert, ArrowRight,
} from 'lucide-react'
import Hero from '../components/Hero.jsx'
import SectionTitle from '../components/SectionTitle.jsx'
import ObjectiveCard from '../components/ObjectiveCard.jsx'
import AssessmentCard from '../components/AssessmentCard.jsx'
import RiskCard from '../components/RiskCard.jsx'
import ProcessStep from '../components/ProcessStep.jsx'
import DisclaimerBox from '../components/DisclaimerBox.jsx'
import '../components/Shared.css'

const objectives = [
  { icon: HeartHandshake, title: 'Mental Health Awareness', description: 'Improve awareness of mental health and emotional well-being among adolescents.' },
  { icon: Search, title: 'Early Identification', description: 'Support early identification of symptoms associated with depression, anxiety, stress, and psychological distress.' },
  { icon: MessageCircleHeart, title: 'Confidential Expression', description: 'Provide students with a simple platform to express their concerns and feelings.' },
  { icon: Gauge, title: 'Risk Classification', description: 'Use questionnaire responses to identify different levels of psychological distress.' },
  { icon: Stethoscope, title: 'Professional Referral', description: 'Support timely referral of students who may require professional assessment or intervention.' },
  { icon: HelpingHand, title: 'Help-Seeking', description: 'Encourage adolescents to seek appropriate support rather than keeping their concerns unaddressed.' },
]

const steps = [
  { icon: UserCheck, title: 'Student Registration', description: 'The student securely accesses the application.' },
  { icon: ClipboardList, title: 'General Information', description: 'Relevant personal, academic, family, social, and behavioural information is collected.' },
  { icon: ScanSearch, title: 'Mental Health Screening', description: 'The student completes appropriate screening assessments such as DASS-21 and PHQ-9.' },
  { icon: SplitSquareVertical, title: 'Risk Classification', description: 'The system analyzes the responses and categorizes the level of psychological distress into Low, Moderate, High, or Critical.' },
  { icon: LifeBuoy, title: 'Support & Referral', description: 'Students who may require additional support can be guided toward counselling or qualified mental-health professionals.' },
]

const riskLevels = [
  { level: 'Low', icon: CircleCheck, tone: 'low', description: 'Indicates relatively lower levels of reported psychological distress based on the assessment criteria.' },
  { level: 'Moderate', icon: CircleDot, tone: 'moderate', description: 'Indicates a moderate level of reported psychological distress and may benefit from awareness, monitoring, and appropriate support.' },
  { level: 'High', icon: CircleAlert, tone: 'high', description: 'Indicates a higher level of psychological distress and may require timely professional evaluation or counselling.' },
  { level: 'Critical', icon: OctagonAlert, tone: 'critical', description: 'Indicates serious concern requiring prompt professional attention and appropriate referral.' },
]

export default function Home() {
  return (
    <>
      <Hero />

      {/* Short Project Introduction */}
      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="About the Project"
            title="Supporting students through early awareness and identification"
          />
          <div className="grid grid-2" style={{ alignItems: 'start', gap: 40 }}>
            <p>
              During adolescence, students may face academic pressure,
              family-related problems, social challenges, and personal
              difficulties. Many may not have sufficient awareness about their
              mental health, or may hesitate to share their feelings with
              parents, teachers, or other trusted adults.
            </p>
            <p>
              The mobile application at the center of this project offers a
              simple, confidential platform where students can assess their
              well-being using a General Questionnaire and standardized tools
              such as DASS-21 and PHQ-9, supporting early identification and
              timely referral to professional support where needed.
            </p>
          </div>
          <Link to="/about" className="btn btn-secondary" style={{ marginTop: 24 }}>
            Read the full project overview <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Key Objectives */}
      <section className="section section--alt">
        <div className="container">
          <SectionTitle eyebrow="Our Objectives" title="What this project aims to achieve" center />
          <div className="grid grid-3">
            {objectives.map((o) => (
              <ObjectiveCard key={o.title} {...o} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="How It Works"
            title="From screening to support, in five steps"
            center
          />
          <div className="process-flow" style={{ maxWidth: 640, margin: '0 auto' }}>
            {steps.map((s, i) => (
              <ProcessStep key={s.title} number={i + 1} {...s} isLast={i === steps.length - 1} />
            ))}
          </div>
          <div style={{ textAlign: 'center' }}>
            <Link to="/how-it-works" className="btn btn-secondary">
              See the full process <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Assessment Tools */}
      <section className="section section--alt">
        <div className="container">
          <SectionTitle
            eyebrow="Assessment Tools"
            title="Standardized, research-based screening"
            lede="The application uses a General Questionnaire alongside two standardized instruments, DASS-21 and PHQ-9, to support screening and risk identification. These tools are not a substitute for professional diagnosis."
          />
          <div className="grid grid-3">
            <AssessmentCard
              tag="Contextual"
              title="General Questionnaire"
              description="Collects information about a student's personal, family, academic, social, and digital-behavioural context, providing background alongside standardized screening tools."
            />
            <AssessmentCard
              tag="Standardized"
              title="DASS-21"
              fullName="Depression Anxiety Stress Scales – 21 Items"
              description="A self-report screening instrument used to assess symptoms associated with depression, anxiety, and stress."
            />
            <AssessmentCard
              tag="Standardized"
              title="PHQ-9"
              fullName="Patient Health Questionnaire-9"
              description="A widely used screening questionnaire designed to assess the severity of depressive symptoms."
            />
          </div>
          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <Link to="/assessments" className="btn btn-secondary">
              Learn more about the assessments <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Risk Classification */}
      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Risk Classification"
            title="Understanding Risk Classification"
            lede="Questionnaire responses and project-defined criteria support identification of different levels of psychological distress."
          />
          <div className="grid grid-4">
            {riskLevels.map((r) => (
              <RiskCard key={r.level} {...r} />
            ))}
          </div>
          <p className="section-lede" style={{ marginTop: 28, marginBottom: 0 }}>
            Risk categories are intended to support screening, early
            identification, and referral. They do not constitute a clinical
            diagnosis. Final clinical assessment should be conducted by a
            qualified mental-health professional.
          </p>
        </div>
      </section>

      {/* Support & Referral */}
      <section className="section section--alt">
        <div className="container">
          <SectionTitle
            eyebrow="Support & Referral"
            title="What happens after screening"
            lede="Students identified in the High and Critical categories can be referred for timely professional support from a psychiatrist or qualified mental-health professional. Students who wish to seek counselling can also access available counsellor or psychiatrist contact and referral information through the application."
          />
          <Link to="/services" className="btn btn-primary">
            View Support & Services <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Research & Funding */}
      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="Research & Funding"
            title="A government-funded research initiative"
            lede="This project is supported under the Chief Minister's Research Grant (CMRG) / Government-funded research initiative."
          />
          <ul className="info-list grid grid-4" style={{ gap: 24 }}>
            <li>
              <span className="info-label">Principal Investigator</span>
              <span className="info-value info-value--placeholder">[Principal Investigator Name]</span>
            </li>
            <li>
              <span className="info-label">Institution</span>
              <span className="info-value info-value--placeholder">[University / Institution Name]</span>
            </li>
            <li>
              <span className="info-label">Funding Agency</span>
              <span className="info-value info-value--placeholder">[Funding Agency]</span>
            </li>
            <li>
              <span className="info-label">Project Reference</span>
              <span className="info-value info-value--placeholder">[Project Reference Number]</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Privacy / Disclaimer */}
      <section className="section section--alt">
        <div className="container">
          <SectionTitle eyebrow="Privacy & Disclaimer" title="Handled responsibly, communicated clearly" />
          <DisclaimerBox />
        </div>
      </section>

      {/* Contact teaser */}
      <section className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <SectionTitle eyebrow="Contact" title="Have a question about the project?" center />
          <Link to="/contact" className="btn btn-primary">Contact the Research Team</Link>
        </div>
      </section>
    </>
  )
}

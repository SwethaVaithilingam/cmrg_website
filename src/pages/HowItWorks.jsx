import { UserCheck, ClipboardList, ScanSearch, SplitSquareVertical, LifeBuoy } from 'lucide-react'
import SectionTitle from '../components/SectionTitle.jsx'
import ProcessStep from '../components/ProcessStep.jsx'
import '../components/Shared.css'

const steps = [
  {
    icon: UserCheck,
    title: 'Student Registration',
    description: 'The student securely accesses the application.',
  },
  {
    icon: ClipboardList,
    title: 'General Information',
    description: 'Relevant personal, academic, family, social, and behavioural information is collected.',
  },
  {
    icon: ScanSearch,
    title: 'Mental Health Screening',
    description: 'The student completes appropriate screening assessments such as DASS-21 and PHQ-9.',
  },
  {
    icon: SplitSquareVertical,
    title: 'Risk Classification',
    description: 'The system analyzes the responses and categorizes the level of psychological distress into Low, Moderate, High, or Critical.',
  },
  {
    icon: LifeBuoy,
    title: 'Support & Referral',
    description: 'Students who may require additional support can be guided toward counselling or qualified mental-health professionals.',
  },
]

const flow = ['Student', 'Questionnaires', 'Assessment', 'Risk Classification', 'Support / Referral']

export default function HowItWorks() {
  return (
    <>
      <section className="section">
        <div className="container">
          <SectionTitle
            eyebrow="How It Works"
            title="A simple five-step process"
            lede="From secure registration to professional referral, the application guides each student through a structured, confidential process."
          />

          <div className="process-flow" style={{ maxWidth: 680 }}>
            {steps.map((s, i) => (
              <ProcessStep key={s.title} number={i + 1} {...s} isLast={i === steps.length - 1} />
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionTitle eyebrow="At a Glance" title="The overall flow" center />
          <div className="flow-diagram">
            {flow.map((label, i) => (
              <div className="flow-diagram-item" key={label}>
                <div className="flow-diagram-node">{label}</div>
                {i < flow.length - 1 && <div className="flow-diagram-arrow" aria-hidden="true">→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

import { Brain, HeartPulse, Waves, ClipboardList, ShieldAlert } from 'lucide-react'
import SectionTitle from '../components/SectionTitle.jsx'
import '../components/Shared.css'

export default function Assessments() {
  return (
    <>
      <section className="section">
        <div className="container" style={{ maxWidth: 900 }}>
          <SectionTitle
            eyebrow="Assessments"
            title="Assessment Tools"
            lede="The application uses a combination of a General Questionnaire, DASS-21, and PHQ-9. These tools are used for screening and risk identification, and are not a substitute for professional diagnosis."
          />
        </div>
      </section>

      {/* General Questionnaire */}
      <section className="section section--alt">
        <div className="container" style={{ maxWidth: 900 }}>
          <div className="assessment-header">
            <span className="objective-icon" aria-hidden="true"><ClipboardList size={22} strokeWidth={1.75} /></span>
            <h2 style={{ margin: '16px 0 8px' }}>General Questionnaire</h2>
          </div>
          <p>
            The General Questionnaire collects relevant information about the
            student&rsquo;s personal, family, academic, social, and
            digital-behavioural context. These questions help understand
            factors that may be associated with emotional difficulties and
            provide contextual information alongside standardized screening
            tools.
          </p>
          <h3 style={{ fontSize: '1.05rem', marginTop: 24, marginBottom: 12 }}>Possible areas covered</h3>
          <div className="grid grid-3">
            {[
              'Personal information',
              'Family background',
              'Academic factors',
              'Social environment',
              'Digital behaviour',
              'Mental-health awareness',
            ].map((area) => (
              <div className="card" key={area} style={{ padding: 18 }}>
                <p style={{ margin: 0, fontWeight: 600, color: 'var(--purple-dark)' }}>{area}</p>
              </div>
            ))}
          </div>
          <p className="assessment-note" style={{ marginTop: 24 }}>
            Sensitive questionnaire questions are not displayed on this
            website unless specifically approved and provided for publication.
          </p>
        </div>
      </section>

      {/* DASS-21 */}
      <section className="section">
        <div className="container" style={{ maxWidth: 900 }}>
          <div className="assessment-header">
            <span className="objective-icon" aria-hidden="true"><Waves size={22} strokeWidth={1.75} /></span>
            <h2 style={{ margin: '16px 0 4px' }}>DASS-21</h2>
            <p style={{ fontStyle: 'italic', color: 'var(--text-muted)' }}>
              Depression Anxiety Stress Scales – 21 Items
            </p>
          </div>
          <p>
            DASS-21 is a standardized self-report screening instrument used
            to assess symptoms associated with three related psychological
            states: depression, anxiety, and stress.
          </p>
          <div className="grid grid-3" style={{ marginTop: 20 }}>
            <div className="card">
              <h3 style={{ fontSize: '1.05rem', marginBottom: 8 }}>Depression</h3>
              <p style={{ marginBottom: 0, color: 'var(--text-muted)', fontSize: '0.94rem' }}>
                Helps assess symptoms associated with low mood, reduced
                interest, hopelessness, and related emotional difficulties.
              </p>
            </div>
            <div className="card">
              <h3 style={{ fontSize: '1.05rem', marginBottom: 8 }}>Anxiety</h3>
              <p style={{ marginBottom: 0, color: 'var(--text-muted)', fontSize: '0.94rem' }}>
                Helps assess symptoms associated with anxiety and
                physiological arousal.
              </p>
            </div>
            <div className="card">
              <h3 style={{ fontSize: '1.05rem', marginBottom: 8 }}>Stress</h3>
              <p style={{ marginBottom: 0, color: 'var(--text-muted)', fontSize: '0.94rem' }}>
                Helps assess symptoms associated with tension, irritability,
                and difficulty relaxing.
              </p>
            </div>
          </div>
          <p className="assessment-note" style={{ marginTop: 24 }}>
            DASS-21 is a screening instrument and should not be interpreted
            as a standalone clinical diagnosis. Students with concerning
            results should be guided toward appropriate professional
            evaluation. The complete copyrighted DASS-21 questionnaire is not
            reproduced on this website.
          </p>
        </div>
      </section>

      {/* PHQ-9 */}
      <section className="section section--alt">
        <div className="container" style={{ maxWidth: 900 }}>
          <div className="assessment-header">
            <span className="objective-icon" aria-hidden="true"><HeartPulse size={22} strokeWidth={1.75} /></span>
            <h2 style={{ margin: '16px 0 4px' }}>PHQ-9</h2>
            <p style={{ fontStyle: 'italic', color: 'var(--text-muted)' }}>
              Patient Health Questionnaire-9
            </p>
          </div>
          <p>
            PHQ-9 is a widely used screening questionnaire designed to assess
            the severity of depressive symptoms. It helps identify:
          </p>
          <ul className="assessment-points" style={{ maxWidth: 560 }}>
            <li>Presence of depressive symptoms</li>
            <li>Severity of symptoms</li>
            <li>Changes in symptoms over time</li>
            <li>Students who may require further professional evaluation</li>
          </ul>
          <p className="assessment-note">
            PHQ-9 is a screening tool and does not by itself establish a
            clinical diagnosis. The complete PHQ-9 questionnaire is not
            reproduced on the public website unless the appropriate
            permission/licensing requirements have been verified.
          </p>

          <div className="disclaimer-box" style={{ marginTop: 24 }}>
            <ShieldAlert size={22} strokeWidth={1.75} aria-hidden="true" />
            <div>
              <h3 className="disclaimer-title">Safety Note</h3>
              <p style={{ marginBottom: 0 }}>
                Any indication of self-harm or suicidal thoughts requires
                appropriate professional attention and should not be managed
                solely through automated risk classification.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 900, textAlign: 'center' }}>
          <span className="objective-icon" style={{ margin: '0 auto 16px' }} aria-hidden="true">
            <Brain size={22} strokeWidth={1.75} />
          </span>
          <p style={{ maxWidth: 620, margin: '0 auto', color: 'var(--text-muted)' }}>
            Together, these tools support screening, early identification,
            and referral. They complement rather than replace the judgment of
            a qualified mental-health professional.
          </p>
        </div>
      </section>
    </>
  )
}

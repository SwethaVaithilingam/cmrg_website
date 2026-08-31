import SectionTitle from '../components/SectionTitle.jsx'
import DisclaimerBox from '../components/DisclaimerBox.jsx'
import '../components/Shared.css'

export default function About() {
  return (
    <>
      <section className="section">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionTitle
            eyebrow="About the Project"
            title="Enhancing Mental Health Support for Adolescent Students"
          />

          <p>
            The main idea behind this project is to develop a mobile
            application specifically designed to support adolescent students
            who are experiencing stress, anxiety, depression, and other
            emotional difficulties.
          </p>
          <p>
            During adolescence, students may face academic pressure,
            family-related problems, social challenges, and personal
            difficulties. However, many students may not have sufficient
            awareness about their mental health, or may hesitate to share
            their feelings and problems with parents, teachers, elders, or
            other trusted individuals.
          </p>
          <p>
            When these concerns remain unidentified and unaddressed, they may
            become more severe and, in extreme situations, may be associated
            with self-harm, suicidal thoughts or attempts, substance misuse,
            or other harmful behaviours.
          </p>
          <p>
            To address this issue, the proposed mobile application provides a
            simple and confidential platform through which students can
            express their concerns and assess their mental well-being using a
            General Questionnaire and standardized assessment tools such as
            DASS-21 and PHQ-9.
          </p>
          <p>
            Based on responses, the system supports risk categorization into
            four levels: Low, Moderate, High, and Critical. Students
            identified in the High and Critical categories can be referred
            for timely professional support from a psychiatrist or qualified
            mental-health professional. Students who wish to seek counselling
            can also access available counsellor or psychiatrist contact and
            referral information through the application.
          </p>
          <p>
            The overall aim is to promote awareness, support early
            identification of mental-health difficulties, encourage
            help-seeking, and facilitate timely professional intervention.
          </p>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionTitle eyebrow="Research & Funding" title="Research & Funding" />
          <p>
            This project is supported under the Chief Minister&rsquo;s
            Research Grant (CMRG) / Government-funded research initiative.
          </p>
          <ul className="info-list" style={{ marginTop: 24 }}>
            <li>
              <span className="info-label">Project Title</span>
              <span className="info-value info-value--placeholder">Enhancing Mental Health Support to the Students of Government Schools in Tamil Nadu through Adolescents Helpline Services</span>
            </li>
            <li>
              <span className="info-label">Principal Investigator</span>
              <span className="info-value info-value--placeholder">Dr.A.Sivagami</span>
            </li>
            <li>
              <span className="info-label">Department</span>
              <span className="info-value info-value--placeholder">Social Work</span>
            </li>
            <li>
              <span className="info-label">Institution / University</span>
              <span className="info-value info-value--placeholder">Bharathidasan University</span>
            </li>
            <li>
              <span className="info-label">Funding Agency</span>
              <span className="info-value info-value--placeholder">CMRG</span>
            </li>
            <li>
              <span className="info-label">Project Duration</span>
              <span className="info-value info-value--placeholder"> 15.07.2025 - 15.07.2027 (2 years) </span>
            </li>
            <li>
              <span className="info-label">Project Reference Number</span>
              <span className="info-value info-value--placeholder">CMRG2400333</span> 
            </li>
          </ul>
        </div>
      </section>

      <section className="section" id="disclaimer">
        <div className="container" style={{ maxWidth: 880 }}>
          <DisclaimerBox />
        </div>
      </section>
    </>
  )
}

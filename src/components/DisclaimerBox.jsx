import { ShieldAlert } from 'lucide-react'

export default function DisclaimerBox({ id }) {
  return (
    <div className="disclaimer-box" id={id} role="note" aria-label="Important disclaimer">
      <ShieldAlert size={22} strokeWidth={1.75} aria-hidden="true" />
      <div>
        <h3 className="disclaimer-title">Important Disclaimer</h3>
        <p>
          This application is intended to support mental-health awareness,
          screening, early identification, and referral. It is not a
          replacement for professional medical or psychiatric diagnosis.
          Questionnaire results should be interpreted appropriately and,
          where required, followed by assessment from a qualified
          mental-health professional.
        </p>
        <p>
          For urgent mental-health concerns, students should be encouraged to
          contact an appropriate trusted adult, qualified mental-health
          professional, or emergency service according to the project&rsquo;s
          approved safety/referral protocol.
        </p>
        <p className="disclaimer-placeholders">
          [Approved Mental Health Helpline Number] &nbsp;•&nbsp;
          [Approved Counsellor Contact]
        </p>
      </div>
    </div>
  )
}

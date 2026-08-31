export default function RiskCard({ level, icon: Icon, description, tone }) {
  return (
    <div className={`card risk-card risk-card--${tone}`}>
      <div className="risk-card-head">
        <span className="risk-icon" aria-hidden="true">
          <Icon size={20} strokeWidth={2} />
        </span>
        <h3 className="risk-level">{level}</h3>
      </div>
      <p>{description}</p>
    </div>
  )
}

export default function ProcessStep({ number, icon: Icon, title, description, isLast }) {
  return (
    <div className="process-step">
      <div className="process-step-marker">
        <span className="process-step-number">{number}</span>
        <span className="process-step-icon" aria-hidden="true">
          <Icon size={20} strokeWidth={1.75} />
        </span>
        {!isLast && <span className="process-step-connector" aria-hidden="true" />}
      </div>
      <div className="process-step-body">
        <h3 className="process-step-title">{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  )
}

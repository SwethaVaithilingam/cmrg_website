export default function ObjectiveCard({ icon: Icon, title, description }) {
  return (
    <div className="card objective-card">
      <div className="objective-icon" aria-hidden="true">
        <Icon size={22} strokeWidth={1.75} />
      </div>
      <h3 className="objective-title">{title}</h3>
      <p className="objective-desc">{description}</p>
    </div>
  )
}

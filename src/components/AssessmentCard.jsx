export default function AssessmentCard({ tag, title, fullName, description, points, note }) {
  return (
    <article className="card assessment-card">
      <span className="assessment-tag">{tag}</span>
      <h3 className="assessment-title">{title}</h3>
      {fullName && <p className="assessment-fullname">{fullName}</p>}
      <p>{description}</p>

      {points && points.length > 0 && (
        <ul className="assessment-points">
          {points.map((p) => (
            <li key={p.label}>
              <strong>{p.label}.</strong> {p.text}
            </li>
          ))}
        </ul>
      )}

      {note && <p className="assessment-note">{note}</p>}
    </article>
  )
}

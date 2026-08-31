export default function SectionTitle({ eyebrow, title, lede, center = false }) {
  return (
    <div className={center ? 'section-header section-header--center' : 'section-header'}>
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="section-title">{title}</h2>
      {lede && <p className="section-lede">{lede}</p>}
    </div>
  )
}

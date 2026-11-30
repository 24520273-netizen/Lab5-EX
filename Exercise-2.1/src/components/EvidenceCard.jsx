export function EvidenceCard({ clip }) {
  return (
    <article className="evidence-card">
      <div className="evidence-card-header">
        <span className="evidence-tag">{clip.tag}</span>
        <span className="evidence-demo-label">Synthetic</span>
      </div>

      <h3>{clip.title}</h3>

      <p>{clip.description}</p>

      <small>Evidence ID: {clip._id}</small>
    </article>
  )
}

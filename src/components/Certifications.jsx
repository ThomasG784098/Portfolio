import { useEffect, useRef } from 'react'

const certs = [
  {
    icon: '🛡️',
    name: 'CompTIA Security+',
    issuer: 'CompTIA',
    status: 'earned',
    statusLabel: '✓ Earned',
    date: '2025',
  },
  {
    icon: '☁️',
    name: 'AWS Cloud Practitioner',
    issuer: 'Amazon Web Services',
    status: 'earned',
    statusLabel: '✓ Earned',
    date: 'January 2026',
  },
  {
    icon: '🔍',
    name: 'CompTIA CySA+',
    issuer: 'CompTIA',
    status: 'progress',
    statusLabel: 'In Progress',
    date: 'Est. 2026',
  },
  {
    icon: '📋',
    name: 'Next Certification',
    issuer: 'TBD',
    status: 'planned',
    statusLabel: 'Planned',
    date: 'TBD',
  },
]

export default function Certifications() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="section" id="certifications" ref={ref}>
      <div className="section-inner">
        <div className="reveal">
          <p className="section-label">Certifications</p>
          <h2 className="section-title">Credentials</h2>
          <p className="section-subtitle">
            Industry-recognized certifications building toward a comprehensive SOC analyst skill set.
          </p>
        </div>
        <div className="certs-grid">
          {certs.map((cert, i) => (
            <div
              className="card cert-card reveal"
              key={cert.name}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="cert-top">
                <div className="cert-icon">{cert.icon}</div>
                <span className={`cert-status cert-status-${cert.status}`}>{cert.statusLabel}</span>
              </div>
              <div>
                <div className="cert-name">{cert.name}</div>
                <div className="cert-issuer">{cert.issuer}</div>
              </div>
              <div className="cert-date">{cert.date}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

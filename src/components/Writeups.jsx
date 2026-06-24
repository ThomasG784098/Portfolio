import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { writeups } from '../writeups-manifest'

const ArrowIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/>
    <polyline points="12 5 19 12 12 19"/>
  </svg>
)

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  })
}

export default function Writeups() {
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
    <section className="section" id="writeups" ref={ref}>
      <div className="section-inner">
        <div className="reveal">
          <p className="section-label">Lab Writeups</p>
          <h2 className="section-title">Documentation & reports</h2>
          <p className="section-subtitle">
            Detailed technical writeups from lab exercises, tool walkthroughs, and security research.
          </p>
        </div>
        <div className="writeups-grid">
          {writeups.map((writeup, i) => (
            <Link
              to={`/writeups/${writeup.slug}`}
              className="card writeup-card reveal"
              key={writeup.slug}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="writeup-date">{formatDate(writeup.date)}</div>
              <div className="writeup-title">{writeup.title}</div>
              <div className="writeup-desc">{writeup.description}</div>
              <div className="writeup-tags">
                {writeup.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}
              </div>
              <div className="writeup-arrow">Read writeup <ArrowIcon /></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

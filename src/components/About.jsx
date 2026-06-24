import { useEffect, useRef } from 'react'

export default function About() {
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
    <section className="section" id="about" ref={ref}>
      <div className="section-inner">
        <div className="reveal">
          <p className="section-label">About</p>
          <h2 className="section-title">Building the skills<br />to defend what matters</h2>
        </div>
        <div className="about-grid">
          <div className="about-text">
            <p className="reveal" style={{ transitionDelay: '0.1s' }}>
              I'm a cybersecurity student graduating in May 2027 with a Bachelor's Degree in Cybersecurity from St. Cloud State Minnesota, with a focus on Security Operations Center (SOC) analyst roles. I'm drawn to the challenge of detecting threats before they become incidents — the intersection of sharp analytical thinking and deep technical knowledge.
            </p>
            <p className="reveal" style={{ transitionDelay: '0.18s' }}>
              I've built a hands-on home lab with Kali Linux, Windows Server 2019, and Ubuntu Server to practice real-world detection, log analysis, and network monitoring. My certifications in Security+ and CySA+ (in progress) give structure to the hands-on work.
            </p>
            <p className="reveal" style={{ transitionDelay: '0.26s' }}>
              I'm actively building toward my first SOC role — looking for internships and entry-level opportunities where I can contribute from day one and keep growing.
            </p>
          </div>
          <div className="about-stats reveal" style={{ transitionDelay: '0.15s' }}>
            <div className="card about-stat">
              <div className="about-stat-value"><span>2</span></div>
              <div className="about-stat-label">Certifications</div>
            </div>
            <div className="card about-stat">
              <div className="about-stat-value"><span>3</span></div>
              <div className="about-stat-label">Lab Machines</div>
            </div>
            <div className="card about-stat">
              <div className="about-stat-value">May<span> 2027</span></div>
              <div className="about-stat-label">Graduation</div>
            </div>
            <div className="card about-stat">
              <div className="about-stat-value">SOC<span>1</span></div>
              <div className="about-stat-label">Target Role</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

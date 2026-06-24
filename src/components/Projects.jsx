import { useEffect, useRef } from 'react'

const projects = [
  {
    icon: '🖥️',
    name: 'Home Security Lab',
    status: 'In Progress',
    description:
      'Virtualized SOC training environment with Kali Linux for attack simulation, Windows Server 2019 for enterprise AD and log scenarios, and Ubuntu Server for running open-source security tools. Building toward a full SIEM detection pipeline.',
    tags: ['Kali Linux', 'Windows Server 2019', 'Ubuntu Server', 'Virtualization', 'Active Directory'],
  },
  {
    icon: '☁️',
    name: 'Healthcare Cloud Security Lab',
    status: 'Completed',
    description:
      'Simulated a healthcare cloud environment on AWS to demonstrate security monitoring and threat detection. Configured IAM least-privilege roles, VPC security groups, CloudTrail, and VPC Flow Logs. Ran controlled Nmap scans and unauthorized S3 access attempts, then correlated the resulting events across CloudTrail and CloudWatch to validate that logging and network controls were working as intended.',
    tags: ['AWS', 'CloudTrail', 'VPC Flow Logs', 'CloudWatch', 'IAM', 'Nmap', 'Ubuntu Server'],
    link: 'https://github.com/ThomasG784098/healthcare-cloud-security-lab',
  },
]

export default function Projects() {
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
    <section className="section" id="projects" ref={ref}>
      <div className="section-inner">
        <div className="reveal">
          <p className="section-label">Projects</p>
          <h2 className="section-title">What I'm building</h2>
          <p className="section-subtitle">
            Hands-on projects that go beyond coursework — real environments, real tools, real scenarios.
          </p>
        </div>
        <div className="projects-grid">
          {projects.map((project, i) => (
            <div
              className="card project-card reveal"
              key={project.name}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="project-header">
                <div className="project-icon">{project.icon}</div>
                <div className="project-header-text">
                  <div className="project-name">{project.name}</div>
                  <span className="project-status">{project.status}</span>
                </div>
              </div>
              <p className="project-desc">{project.description}</p>
              <div className="project-tags">
                {project.tags.map(tag => <span className="tag" key={tag}>{tag}</span>)}
              </div>
              {project.link && (
                <a className="project-link" href={project.link} target="_blank" rel="noreferrer">
                  View on GitHub →
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

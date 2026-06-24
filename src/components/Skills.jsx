import { useEffect, useRef } from 'react'

const skillGroups = [
  {
    label: 'Tools',
    skills: ['Wireshark', 'Nmap', 'Kali Linux', 'Metasploit', 'Burp Suite', 'tcpdump'],
  },
  {
    label: 'Operating Systems',
    skills: ['Linux (Kali / Ubuntu)', 'Windows Server 2019', 'Windows 10/11'],
  },
  {
    label: 'Security Concepts',
    skills: ['Threat Detection', 'Log Analysis', 'Incident Response', 'Vulnerability Assessment', 'SIEM', 'MITRE ATT&CK', 'Kill Chain'],
  },
  {
    label: 'Networking',
    skills: ['TCP/IP', 'DNS', 'HTTP/HTTPS', 'Firewalls', 'IDS/IPS', 'Packet Analysis', 'Active Directory'],
  },
]

export default function Skills() {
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
    <section className="section" id="skills" ref={ref}>
      <div className="section-inner">
        <div className="reveal">
          <p className="section-label">Skills</p>
          <h2 className="section-title">Technical toolkit</h2>
          <p className="section-subtitle">
            Tools, technologies, and concepts applied through coursework, certifications, and hands-on lab work.
          </p>
        </div>
        <div className="skills-groups">
          {skillGroups.map((group, i) => (
            <div className="reveal" key={group.label} style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="skills-group-label">{group.label}</div>
              <div className="skills-pills">
                {group.skills.map(skill => (
                  <span className="skill-pill" key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

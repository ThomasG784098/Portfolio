const n=`# Home Lab Setup: Building a Virtualized SOC Environment

*April 14, 2026 · Thomas Greenlee*

---

## Overview

This writeup documents the setup of my personal cybersecurity home lab — a three-machine virtualized environment designed to simulate a small enterprise network for hands-on SOC analyst training.

The goal is to have a live environment where I can practice:
- Network traffic analysis with Wireshark and tcpdump
- Attack simulation from a Kali Linux attacker machine
- Windows event log monitoring and Active Directory scenarios
- SIEM deployment and alert tuning (planned)

---

## Lab Architecture

| Machine | OS | Role |
|---|---|---|
| Attacker | Kali Linux | Penetration testing, attack simulation |
| Target / Domain | Windows Server 2019 | Active Directory, event logging |
| Security Tools | Ubuntu Server | SIEM, log aggregation (planned) |

All three machines run as virtual machines on a host-only network so attack traffic stays contained and isolated from the real network.

---

## Kali Linux Setup

Kali was installed as a VM with default configuration. Key tools being explored:

- **Nmap** — network discovery and port scanning
- **Wireshark** — packet capture and protocol analysis
- **Metasploit** — exploitation framework (authorized lab use only)

### Basic Nmap Scan

\`\`\`bash
# Discover active hosts on the lab network
nmap -sn 192.168.56.0/24

# Full port scan with service version detection
nmap -sV -p- 192.168.56.101
\`\`\`

---

## Windows Server 2019 Setup

The Windows Server machine is currently being configured. Planned steps:

1. Install Windows Server 2019
2. Set a static IP on the lab network
3. Promote to Domain Controller (Active Directory Domain Services)
4. Enable Windows Event Forwarding
5. Generate baseline traffic for log analysis practice

---

## Ubuntu Server (Planned)

Once the Windows Server is stable, the Ubuntu machine will host the SIEM stack. Current candidates:

- **Wazuh** — open-source XDR/SIEM, good community support
- **Elastic Stack (ELK)** — more complex but industry-standard

---

## Next Steps

- [ ] Complete Windows Server 2019 AD configuration
- [ ] Install Wazuh on Ubuntu Server
- [ ] Forward Windows event logs to the SIEM
- [ ] Run a basic Nmap scan from Kali and verify it triggers an alert in the SIEM
- [ ] Document a full attack simulation with detection writeup

---

## Key Takeaways

Setting up a home lab is one of the most valuable things a cybersecurity student can do. Running tools against real (virtual) machines makes concepts concrete in a way that reading about them never does.

The immediate priority is getting Windows Server AD fully operational — Windows event logs are the backbone of most enterprise SOC work, and there's no substitute for working with them directly.
`;export{n as default};

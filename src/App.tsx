import { useState, useEffect } from 'react';
import { ChevronDown, ShieldCheck, KeyRound, Server, Network, Terminal, Wrench, Mail, Phone, MapPin, Menu, ExternalLink, X } from 'lucide-react';

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isVisible, setIsVisible] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => {
    setIsVisible(true);

    const handleScroll = () => {
      const sections = ['hero', 'summary', 'experience', 'achievements', ...(projects.length > 0 ? ['projects'] : []), 'skills', 'education', ...(papers.length > 0 ? ['papers'] : []), ...(certifications.length > 0 ? ['certifications'] : []), 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const summary = "System Administrator with 2+ years of experience in IT infrastructure, Windows and Linux server administration, cybersecurity, and security operations across Wipro and Capgemini. Managed identity and access provisioning for 5,000+ accounts, automated software deployment across 200 servers, and reduced incident investigation time by 30%. Proficient in Active Directory, PowerShell, Bash, SIEM monitoring, incident response, vulnerability assessment, endpoint protection, and network security, backed by an MSc in Cybersecurity.";

  const experience = [
    {
      company: "G4S | Data Centre and Energy Centre Ireland",
      role: "Security Officer",
      location: "Ireland",
      dates: "Jun 2026 – Present",
      highlights: [
        "Administered physical access control and credential management for 500+ daily visitors within a data centre environment, reducing reception processing time by 15 minutes through identity verification and security access procedures.",
        "Monitored digital access control systems for 200+ employees, identifying 10 unauthorised access attempts monthly through security monitoring, incident reporting and access control verification."
      ]
    },
    {
      company: "Wipro Limited",
      role: "System Administrator / IT Support (Security and Infrastructure)",
      location: "India",
      dates: "May 2024 – Mar 2025",
      highlights: [
        "Administered Identity and Access Management (IAM) for 5,000+ user accounts across Active Directory and LDAP, enforcing least privilege access, user provisioning and access control policies.",
        "Automated application installations on 200 enterprise servers using PowerShell and Bash scripting, reducing installation time by 75% and optimising server administration workflows.",
        "Integrated Security Information and Event Management (SIEM) agents across a 200-node server infrastructure, enabling centralised log collection, system monitoring and security event analysis.",
        "Validated firewall rules, user permissions and access control configurations through quarterly security audits, reinforcing network security and regulatory compliance.",
        "Resolved 150+ technical support tickets weekly, achieving 98% Service Level Agreement (SLA) compliance through infrastructure troubleshooting, system administration and incident management.",
        "Reduced Mean Time to Resolution (MTTR) by 22% through structured security incident triage, technical documentation and standardised troubleshooting procedures."
      ]
    },
    {
      company: "Capgemini Engineering",
      role: "Junior IT Support / Cybersecurity Analyst",
      location: "India",
      dates: "Aug 2022 – Mar 2024",
      highlights: [
        "Automated security log collection and incident triage using Bash scripting, accelerating security investigations by 30% and enhancing security event analysis, infrastructure monitoring and incident response.",
        "Implemented security patching and endpoint detection configurations across 1,200 systems, mitigating security vulnerabilities, enforcing firewall compliance and strengthening endpoint protection.",
        "Resolved complex network anomalies within 2 hours through network troubleshooting, firewall configuration verification and security incident analysis, maintaining infrastructure availability.",
        "Managed 200+ monthly service tickets involving email security, identity and access management (IAM) and access controls, achieving a 95% first-call resolution rate while maintaining Service Level Agreement (SLA) compliance."
      ]
    }
  ];

  const achievements = [
    "Administered IAM for 5,000+ user accounts across Active Directory and LDAP at Wipro.",
    "Automated application installs on 200 enterprise servers with PowerShell and Bash, cutting installation time by 75%.",
    "Accelerated security investigations by 30% by automating log collection and incident triage at Capgemini.",
    "Applied security patching and endpoint detection configurations across 1,200 systems.",
    "Resolved 150+ support tickets weekly at 98% SLA compliance and reduced MTTR by 22%.",
    "Remediated 100% of identified SQL injection vulnerabilities in a Node.js application, verified with OWASP ZAP."
  ];

  const projects: { title: string; category: string; description: string }[] = [
    {
      title: "SQL Injection Mitigation in Node.js Applications",
      category: "OWASP ZAP · Application Security",
      description: "Identified and simulated 3 SQL injection attack vectors (union-based, blind and time-based) through application security testing and vulnerability assessment. Remediated 100% of them with parameterised queries, refactored database interactions and secure data handling, then validated the fixes with automated OWASP ZAP scans while preserving application functionality and performance."
    }
  ];

  const skillCategories = [
    {
      icon: Server,
      title: 'System & Server Administration',
      skills: ['Windows Server', 'Red Hat Enterprise Linux (RHEL)', 'Microsoft AD DS (Active Directory)', 'LDAP', 'System Monitoring', 'Server Administration', 'Security Patching', 'System Hardening']
    },
    {
      icon: ShieldCheck,
      title: 'Cybersecurity & Security Operations',
      skills: ['SIEM', 'Incident Response', 'Incident Triage', 'Log Analysis', 'Threat Hunting', 'Vulnerability Assessment', 'Vulnerability Remediation', 'Endpoint Protection', 'Security Monitoring']
    },
    {
      icon: KeyRound,
      title: 'Identity & Access Management',
      skills: ['Role-Based Access Control (RBAC)', 'Multi-Factor Authentication (MFA)', 'Privileged Access Management (PAM)', 'User Provisioning', 'Identity Lifecycle Management', 'Single Sign-On (SSO)', 'Least Privilege Access']
    },
    {
      icon: Network,
      title: 'Network Security & Protocols',
      skills: ['TCP/IP', 'DNS', 'HTTP/HTTPS', 'Firewall Configuration', 'VPN', 'IDS/IPS', 'Network Segmentation', 'Network Monitoring']
    },
    {
      icon: Terminal,
      title: 'Scripting & Automation',
      skills: ['PowerShell', 'Bash', 'Software Deployment Automation', 'Log Collection Automation']
    },
    {
      icon: Wrench,
      title: 'Security Tools & Technologies',
      skills: ['Wireshark', 'OWASP ZAP', 'SIEM Tools', 'Endpoint Detection Tools', 'Network Monitoring Tools']
    }
  ];

  const education = [
    {
      school: "National College of Ireland",
      degree: "Master of Science (MSc) in Cybersecurity",
      location: "Ireland",
      dates: "Jan 2025 – Apr 2026",
      details: ""
    },
    {
      school: "QIS College of Engineering and Technology",
      degree: "Bachelor of Science (BSc) (Honours) in Computing",
      location: "India",
      dates: "Sep 2018 – Sep 2022",
      details: "First Class Honours"
    }
  ];
  const papers: { title: string; publication: string; year: string; link: string }[] = [];

  const certifications: { title: string; platform: string; description: string; link: string }[] = [];

  return (
    <div className="min-h-screen bg-cream overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-md border-b border-brown/20">
        <div className="max-w-6xl mx-auto px-6 py-4">

          <div className="relative flex items-center justify-center">

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center justify-center gap-5 lg:gap-8 flex-shrink-0">
              {[
                { id: 'hero', label: 'Home' },
                { id: 'summary', label: 'Summary' },
                { id: 'experience', label: 'Experience' },
                { id: 'achievements', label: 'Achievements' },
                ...(projects.length > 0 ? [{ id: 'projects', label: 'Projects' }] : []),
                { id: 'skills', label: 'Skills' },
                { id: 'education', label: 'Education' },
                ...(papers.length > 0 ? [{ id: 'papers', label: 'Papers' }] : []),
                ...(certifications.length > 0 ? [{ id: 'certifications', label: 'Certifications' }] : []),
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-light tracking-wide transition-colors duration-300 ${activeSection === item.id
                    ? "text-black font-medium"
                    : "text-brown hover:text-black"
                    }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Hamburger */}
            <button
              className="absolute right-0 md:hidden text-black"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>

          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 flex flex-col space-y-4 border-t border-brown/20 pt-4">

              {[
                { id: 'hero', label: 'Home' },
                { id: 'summary', label: 'Summary' },
                { id: 'experience', label: 'Experience' },
                { id: 'achievements', label: 'Achievements' },
                ...(projects.length > 0 ? [{ id: 'projects', label: 'Projects' }] : []),
                { id: 'skills', label: 'Skills' },
                { id: 'education', label: 'Education' },
                ...(papers.length > 0 ? [{ id: 'papers', label: 'Papers' }] : []),
                ...(certifications.length > 0 ? [{ id: 'certifications', label: 'Certifications' }] : []),
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    scrollToSection(item.id)
                    setMobileMenuOpen(false)
                  }}
                  className="text-left text-brown hover:text-black transition"
                >
                  {item.label}
                </button>
              ))}

            </div>
          )}

        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="pt-32 pb-20 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className={`text-center transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display text-black mb-6 tracking-wide leading-tight break-words">
              VENKATESH NALLURI
            </h1>
            <div className="text-lg text-brown mb-2 font-light tracking-widest">
              System Administrator | IT Infrastructure & Cybersecurity
            </div>
            <div className="text-sm uppercase tracking-[0.18em] sm:tracking-[0.3em] text-brown/80 mb-1">
              DUBLIN, IRELAND
            </div>
            <div className="text-xs uppercase tracking-[0.18em] text-brown/60 mb-8">
              Windows & Linux · Active Directory · SIEM · Incident Response
            </div>
            <div className="w-24 h-0.5 bg-brown mx-auto mb-10"></div>
            <p className="text-lg text-brown mb-10 max-w-4xl mx-auto leading-relaxed font-light">
              {summary}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button
                onClick={() => scrollToSection('experience')}
                className="bg-black text-white px-10 py-4 font-light tracking-wide hover:bg-brown transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                🚀 VIEW EXPERIENCE
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="border border-black text-black px-10 py-4 font-light tracking-wide hover:bg-black hover:text-white transition-all duration-300"
              >
                📬 CONTACT
              </button>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-16 text-center">
            {[
              { label: 'IAM ACCOUNTS MANAGED', value: '5,000+', detail: 'Active Directory & LDAP at Wipro' },
              { label: 'SERVERS AUTOMATED', value: '200', detail: 'PowerShell & Bash deployment' },
              { label: 'FASTER INVESTIGATIONS', value: '30%', detail: 'Automated log collection & triage' }
            ].map((stat, index) => (
              <div key={index} className="bg-white p-6 rounded-sm shadow-sm border border-brown/10">
                <div className="text-xs tracking-widest text-brown/70 mb-2">{stat.label}</div>
                <div className="text-3xl font-display text-black mb-1">{stat.value}</div>
                <div className="text-sm text-brown font-light">{stat.detail}</div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <ChevronDown
              className="w-6 h-6 text-brown/60 mx-auto animate-bounce cursor-pointer hover:text-black transition-colors"
              onClick={() => scrollToSection('summary')}
            />
          </div>
        </div>
      </section>

      {/* Summary Section */}
      <section id="summary" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-8 tracking-wide leading-tight break-words">SUMMARY</h2>
            <p className="text-lg text-brown max-w-3xl mx-auto font-light">
              Two years of infrastructure and security operations, backed by an MSc in Cybersecurity.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: Server,
                title: 'Infrastructure',
                detail: 'Administer Windows Server and RHEL estates, automate deployments with PowerShell and Bash, and keep systems patched and hardened.'
              },
              {
                icon: KeyRound,
                title: 'Identity & Access',
                detail: 'Manage provisioning and least-privilege access for 5,000+ accounts across Active Directory and LDAP.'
              },
              {
                icon: ShieldCheck,
                title: 'Security Operations',
                detail: 'Monitor with SIEM, triage incidents, assess vulnerabilities and protect endpoints and networks.'
              }
            ].map((card, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10 text-center">
                <div className="w-14 h-14 bg-black mx-auto mb-6 flex items-center justify-center">
                  <card.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-display text-black mb-4 tracking-wide">{card.title.toUpperCase()}</h3>
                <p className="text-brown leading-relaxed font-light">{card.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-8 tracking-wide leading-tight break-words">WORK EXPERIENCE</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-3xl mx-auto font-light">
              Infrastructure, security operations and access control across Ireland and India.
            </p>
          </div>
          <div className="space-y-10">
            {experience.map((role, index) => (
              <div key={index} className="bg-white p-8 rounded-sm shadow-sm border border-brown/10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-display text-black tracking-wide">{role.role}</h3>
                    <p className="text-brown font-medium">{role.company}</p>
                  </div>
                  <div className="text-sm text-brown/80 font-light mt-2 md:mt-0">
                    {role.location} · {role.dates}
                  </div>
                </div>
                <ul className="space-y-3">
                  {role.highlights.map((highlight, i) => (
                    <li key={i} className="text-brown leading-relaxed font-light flex items-start">
                      <span className="text-brown mr-3">•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-6 tracking-wide leading-tight break-words">SELECTED ACHIEVEMENTS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
          </div>
          <div className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10">
            <ul className="space-y-3">
              {achievements.map((item, i) => (
                <li key={i} className="text-brown leading-relaxed font-light flex items-start">
                  <span className="text-brown mr-3">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      {projects.length > 0 && (
      <section id="projects" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-8 tracking-wide leading-tight break-words">PROJECTS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              Hands-on application security work.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-cream p-6 rounded-sm hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="mb-3">
                  <span className="text-xs font-medium text-brown bg-white px-3 py-1 tracking-wide">
                    {project.category}
                  </span>
                </div>
                <h3 className="text-xl font-display text-black mb-3 tracking-wide leading-tight">
                  {project.title}
                </h3>
                <p className="text-brown leading-relaxed font-light text-sm">
                  {project.description}
                </p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-brown font-light">
              Interested in detailed methodology or technical documentation?
              <button
                onClick={() => scrollToSection('contact')}
                className="text-black ml-1 font-regular italic"
              >
                Reach out for comprehensive project details.
              </button>
            </p>
          </div>
        </div>
      </section>

      )}

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-8 tracking-wide leading-tight break-words">SKILLS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              Systems, security operations, identity and access, and network security
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {skillCategories.map((category, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-black mx-auto mb-8 flex items-center justify-center">
                  <category.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-display text-black mb-6 tracking-wide">{category.title.toUpperCase()}</h3>
                <ul className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <li key={skillIndex} className="text-sm text-brown font-light">
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-6 tracking-wide leading-tight break-words">EDUCATION</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
          </div>
          <div className="space-y-8">
            {education.map((edu, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-display text-black tracking-wide">{edu.school}</h3>
                    <p className="text-brown font-medium">{edu.degree}</p>
                  </div>
                  {(edu.location || edu.dates) && (
                    <div className="text-sm text-brown/80 font-light mt-2 md:mt-0">
                      {edu.location}{edu.location && edu.dates ? ' · ' : ''}{edu.dates}
                    </div>
                  )}
                </div>
                {edu.details && (
                  <p className="text-brown leading-relaxed font-light">
                    {edu.details}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Papers Published Section */}
      {papers.length > 0 && (
      <section id="papers" className="py-24 bg-cream">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-6 tracking-wide leading-tight break-words">PAPERS PUBLISHED</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
            <p className="text-lg text-brown max-w-2xl mx-auto font-light">
              Research and publications in AI, machine learning, and technology.
            </p>
          </div>
          <div className="space-y-8">
            {papers.map((paper, index) => (
              <div key={index} className="bg-white p-8 rounded-sm shadow-sm border border-brown/10">
                <h3 className="text-xl font-display text-black tracking-wide mb-2">{paper.title}</h3>
                <p className="text-brown font-medium mb-2">{paper.publication} · {paper.year}</p>
                <a
                  href={paper.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brown font-light hover:text-black transition-colors hover:underline inline-flex items-center"
                >
                  View Paper <ExternalLink className="w-4 h-4 ml-2 inline-block" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* Certifications Section */}
      {certifications.length > 0 && (
      <section id="certifications" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display text-black mb-6 tracking-wide leading-tight break-words">CERTIFICATIONS</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-6"></div>
          </div>
          <div className="space-y-8">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-cream p-8 rounded-sm shadow-sm border border-brown/10">
                <h3 className="text-2xl font-display text-black tracking-wide">{cert.title}</h3>
                <p className="text-brown font-medium">{cert.platform}</p>
                {cert.description && <p className="text-brown leading-relaxed font-light">{cert.description}</p>}
                {cert.link && (
                  <a href={cert.link} target="_blank" rel="noopener noreferrer" className="text-brown leading-relaxed font-light hover:text-black transition-colors hover:underline">
                    View Certificate <ExternalLink className="w-4 h-4 ml-2 inline-block" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      )}
      {/* Contact Section */}
      <section id="contact" className="py-24 bg-black text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display mb-8 tracking-wide leading-tight break-words">CONTACT</h2>
            <div className="w-16 h-0.5 bg-brown mx-auto mb-8"></div>
            <p className="text-xl text-white/80 max-w-3xl mx-auto font-light">
              Let’s discuss system administration, IT infrastructure and cybersecurity opportunities.
            </p>
          </div>

          <div className="flex flex-col items-center space-y-8 max-w-md mx-auto">
            <div className="flex items-center">
              <MapPin className="w-6 h-6 text-brown mr-6" />
              <span className="text-white/80 font-light">Dublin, Ireland</span>
            </div>
            <div className="flex items-center">
              <Phone className="w-6 h-6 text-brown mr-6" />
              <a
                href="tel:+353870028045"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                +353 87 002 8045
              </a>
            </div>
            <div className="flex items-center">
              <Mail className="w-6 h-6 text-brown mr-6" />
              <a
                href="mailto:venkateshnalluri13102000@gmail.com"
                className="text-white/80 font-light hover:text-white transition-colors"
              >
                venkateshnalluri13102000@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-brown text-white/80 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="font-light tracking-wide">
            © 2026 Venkatesh Nalluri · System Administrator | IT Infrastructure & Cybersecurity.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;

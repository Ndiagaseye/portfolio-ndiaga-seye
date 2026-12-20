
import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  Code2,
  Database,
  Braces,
  Globe
} from 'lucide-react'

import './style.css'

// ==========================================
// PROJETS
// ==========================================

const projects = [
  {
    number: '01',
    status: 'Projet académique réalisé',
    statusEn: 'Academic project',
    title: 'Dahira Nourou Darayni (DND)',
    type: 'Application web de gestion',
    typeEn: 'Management web application',
    description:
      'Une application de gestion pour une dahira universitaire : membres, commissions, événements, tutorats et suivi financier.',
    descriptionEn:
      'A management application for a university Dahira: members, committees, events, tutoring and financial tracking.',
    stack: ['Laravel', 'PHP', 'MySQL', 'Bootstrap'],
    category: 'Web',
    note: 'Projet de fin d’études',
    noteEn: 'Final academic project'
  },
  {
    number: '02',
    status: 'Projet personnel réalisé',
    statusEn: 'Personal project',
    title: 'Gestion des dépenses',
    type: 'Application Python',
    typeEn: 'Python application',
    description:
      'Une application personnelle permettant d’enregistrer, consulter, filtrer et analyser des dépenses, avec stockage JSON et interface graphique.',
    descriptionEn:
      'A personal application to record, view, filter and analyze expenses, with JSON storage and a graphical interface.',
    stack: ['Python', 'Tkinter', 'JSON', 'Git'],
    category: 'Python',
    note: 'Version locale',
    noteEn: 'Local version'
  },
  {
    number: '03',
    status: 'Projet en ligne',
    statusEn: 'Live project',
    title: 'Expert Digital',
    type: 'Plateforme SaaS de gestion',
    typeEn: 'SaaS management platform',
    description:
      'Plateforme destinée à centraliser la gestion d’une agence digitale : suivi des clients, gestion des collaborateurs, offres de services et pilotage de l’activité.',
    descriptionEn:
      'A platform designed to centralize digital agency management: client tracking, team management, service offerings and business monitoring.',
    stack: ['SaaS', 'Gestion de clients', 'Tableaux de bord', 'SEO / SEA'],
    category: 'Web',
    note: 'Démo en ligne',
    noteEn: 'Live demo',
    url: 'https://expert-disital.ndiagaseye32.workers.dev'
  },
  {
    number: '04',
    status: 'Projet en ligne',
    statusEn: 'Live project',
    title: 'TransferX',
    type: 'Application web de transfert de fichiers',
    typeEn: 'File transfer web application',
    description:
      'Application permettant de transférer et partager des fichiers entre smartphones et ordinateurs à travers une interface web.',
    descriptionEn:
      'An application designed to transfer and share files between smartphones and computers through a web interface.',
    stack: ['React', 'JavaScript', 'Web', 'File Transfer'],
    category: 'Web',
    note: 'Démo en ligne',
    noteEn: 'Live demo',
    url: 'https://transferx.ndiagaseye32.workers.dev'
  },
  {
    number: '05',
    status: 'En conception',
    statusEn: 'In design',
    title: 'Transfert Wave → Orange Money',
    type: 'Projet exploratoire',
    typeEn: 'Exploratory project',
    description:
      'Étude d’une interface personnelle de suivi et de préparation des transferts. L’intégration réelle dépendra des API et autorisations officielles disponibles.',
    descriptionEn:
      'An exploratory interface for tracking and preparing transfers. Actual integration will depend on available official APIs and authorizations.',
    stack: ['React', 'API à étudier', 'Mobile / Web'],
    category: 'Web',
    note: 'Prototype à concevoir',
    noteEn: 'Prototype in design'
  }
]

// ==========================================
// COMPÉTENCES
// ==========================================

const skills = [
  {
    icon: Code2,
    title: 'Développement web',
    titleEn: 'Web development',
    items: 'PHP · Laravel · HTML · CSS · JavaScript · React'
  },
  {
    icon: Database,
    title: 'Données & backend',
    titleEn: 'Data & backend',
    items: 'MySQL · SQL · API REST · Modélisation de données'
  },
  {
    icon: Braces,
    title: 'Programmation',
    titleEn: 'Programming',
    items: 'Python · POO · JSON · Tkinter'
  },
  {
    icon: Globe,
    title: 'Outils & méthodes',
    titleEn: 'Tools & methods',
    items: 'Git · GitHub · MVC · Responsive design'
  }
]

// ==========================================
// APPLICATION PRINCIPALE
// ==========================================

function App() {
  const [lang, setLang] = useState('FR')
  const [menuOpen, setMenuOpen] = useState(false)

  const en = lang === 'EN'

  // Traductions
  const t = en
    ? {
        navAbout: 'About',
        navSkills: 'Skills',
        navProjects: 'Projects',
        navContact: 'Contact',

        eyebrow: 'JUNIOR WEB DEVELOPER · APPLICATION DEVELOPMENT',
        headline: (
          <>
            I build useful
            <br />
            <span>digital solutions.</span>
          </>
        ),

        intro:
          'Graduate in Application Development and Administration, interested in web development, backend systems and practical digital products.',

        projects: 'Explore my projects',
        contact: 'Contact me',
        scroll: 'SCROLL TO EXPLORE',

        aboutLabel: 'ABOUT ME',
        aboutTitle: 'A developer focused on practical solutions.',
        aboutText:
          'I design and build applications that respond to real needs. My academic and personal projects have helped me work with databases, business rules, interfaces and data persistence.',

        education: 'EDUCATION',
        degree:
          'Professional Bachelor’s degree in Development and Application Administration',
        university:
          'Université Alioune Diop de Bambey · Graduated with Bien honours',

        skillsTitle: 'Tools I work with',
        skillsDesc:
          'Technologies used in my projects and learning path.',

        projectsLabel: 'SELECTED WORK',
        projectsTitle: 'Projects & experiments',
        projectsDesc:
          'A clear distinction between completed work and ideas still being designed.',
        view: 'View project',
        projectCount: 'PROJECTS',

        contactLabel: 'GET IN TOUCH',
        contactTitle: 'Let’s discuss your next project.',
        contactText:
          'I’m open to junior developer opportunities, internships, collaborations and projects that help me grow.',

        email: 'Send me an email',
        footer: 'Designed and built with care.',
        available: 'OPEN TO OPPORTUNITIES',
        made: 'Based in Senegal',
        backTop: 'Back to top ↑',
        skillNote:
          'The technologies presented reflect my projects and learning path. My proficiency varies depending on the tool and context.'
      }
    : {
        navAbout: 'À propos',
        navSkills: 'Compétences',
        navProjects: 'Projets',
        navContact: 'Contact',

        eyebrow: 'DÉVELOPPEUR WEB JUNIOR · DÉVELOPPEMENT D’APPLICATIONS',
        headline: (
          <>
            Je construis des
            <br />
            <span>solutions utiles.</span>
          </>
        ),

        intro:
          'Diplômé en Développement et Administration des Applications, intéressé par le développement web, le backend et les solutions numériques concrètes.',

        projects: 'Découvrir mes projets',
        contact: 'Me contacter',
        scroll: 'DÉFILER POUR EXPLORER',

        aboutLabel: 'À PROPOS',
        aboutTitle:
          'Un développeur orienté vers les solutions concrètes.',
        aboutText:
          'Je conçois et développe des applications qui répondent à des besoins réels. Mes projets académiques et personnels m’ont permis de travailler sur les bases de données, les règles métier, les interfaces et la persistance des données.',

        education: 'FORMATION',
        degree:
          'Licence professionnelle en Développement et Administration des Applications',
        university:
          'Université Alioune Diop de Bambey · Diplômé avec mention Bien',

        skillsTitle: 'Mes outils de développement',
        skillsDesc:
          'Technologies utilisées dans mes projets et mon parcours d’apprentissage.',

        projectsLabel: 'RÉALISATIONS',
        projectsTitle: 'Projets & expérimentations',
        projectsDesc:
          'Une distinction claire entre les réalisations terminées et les idées encore en conception.',
        view: 'Voir le projet',
        projectCount: 'PROJETS',

        contactLabel: 'PRENONS CONTACT',
        contactTitle: 'Parlons de votre prochain projet.',
        contactText:
          'Je suis ouvert aux opportunités de développeur junior, stages, collaborations et projets qui me permettent de progresser.',

        email: 'M’envoyer un e-mail',
        footer: 'Conçu et développé avec soin.',
        available: 'OUVERT AUX OPPORTUNITÉS',
        made: 'Basé au Sénégal',
        backTop: 'Retour en haut ↑',
        skillNote:
          'Les technologies présentées correspondent à mon parcours et à mes projets. Mon niveau varie selon l’outil et le contexte d’utilisation.'
      }

  const nav = [
    ['#about', t.navAbout],
    ['#skills', t.navSkills],
    ['#projects', t.navProjects],
    ['#contact', t.navContact]
  ]

  return (
    <div className="site-shell">

      {/* HEADER */}

      <header className="topbar">
        <a className="brand" href="#home">
          <span className="brand-mark">NS</span>
          <span>
            Ndiaga Seye
            <small>Portfolio · 2026</small>
          </span>
        </a>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {nav.map(([href, label]) => (
            <a
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="top-actions">
          <button
            className="language"
            onClick={() => setLang(en ? 'FR' : 'EN')}
            aria-label="Change language"
          >
            {lang} <span>↗</span>
          </button>

          <a className="nav-cta" href="#contact">
            {t.contact} <ArrowUpRight size={15} />
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Open menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>

        {/* ACCUEIL */}

        <section className="hero section-wrap" id="home">
          <div className="hero-copy">

            <div className="availability">
              <span className="pulse" />
              {t.available}
            </div>

            <p className="eyebrow">{t.eyebrow}</p>

            <h1>{t.headline}</h1>

            <p className="hero-intro">{t.intro}</p>

            <div className="hero-buttons">
              <a className="button button-primary" href="#projects">
                {t.projects} <ArrowUpRight size={17} />
              </a>

              <a className="button button-secondary" href="#contact">
                {t.contact}
              </a>
            </div>

            <div className="hero-meta">
              <span>
                <span className="meta-dot" /> {t.made}
              </span>
              <span>FR / EN</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-grid" />
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />

            <div className="profile-card">
              <div className="profile-top">
                <span>DEVELOPER PROFILE</span>
                <span className="profile-live">● ACTIVE</span>
              </div>

              <div className="avatar">
                <span>NS</span>
                <div className="avatar-ring" />
              </div>

              <h2>Ndiaga Seye</h2>
              <p>Web Developer · Application Development</p>

              <div className="profile-divider" />

              <div className="profile-stat">
                <span>FOCUS</span>
                <strong>Web · Backend · Python</strong>
              </div>

              <div className="profile-stat">
                <span>LOCATION</span>
                <strong>Senegal, West Africa</strong>
              </div>

              <div className="code-lines">
                <span><i>01</i> const developer = <b>'Ndiaga'</b>;</span>
                <span><i>02</i> skills.push(<b>'build'</b>);</span>
                <span><i>03</i> <em>// Always learning</em></span>
              </div>
            </div>

            <div className="floating-chip chip-code">
              <Code2 size={17} />
              <span>
                Clean code
                <small>One step at a time</small>
              </span>
            </div>

            <div className="floating-chip chip-db">
              <Database size={17} />
              <span>
                Data & APIs
                <small>Backend logic</small>
              </span>
            </div>

            <div className="visual-caption">
              {t.scroll} <ArrowDown size={13} />
            </div>
          </div>
        </section>

        {/* À PROPOS */}

        <section className="about-section section-wrap" id="about">
          <div className="section-kicker">
            <span>01</span> {t.aboutLabel}
          </div>

          <div className="about-grid">
            <h2>{t.aboutTitle}</h2>

            <div className="about-content">
              <p>{t.aboutText}</p>

              <div className="education-card">
                <div className="education-icon">
                  <Code2 size={20} />
                </div>

                <div>
                  <span className="card-label">{t.education}</span>
                  <h3>{t.degree}</h3>
                  <p>{t.university}</p>
                </div>

                <span className="education-date">DIPLÔME</span>
              </div>
            </div>
          </div>
        </section>

        {/* COMPÉTENCES */}

        <section className="skills-section section-wrap" id="skills">
          <div className="section-kicker">
            <span>02</span> EXPERTISE
          </div>

          <div className="section-heading">
            <h2>{t.skillsTitle}</h2>
            <p>{t.skillsDesc}</p>
          </div>

          <div className="skills-grid">
            {skills.map(({ icon: Icon, title, titleEn, items }, i) => (
              <article className="skill-card" key={title}>
                <div className="skill-card-top">
                  <span className="skill-icon">
                    <Icon size={20} />
                  </span>
                  <span className="skill-number">0{i + 1}</span>
                </div>

                <h3>{en ? titleEn : title}</h3>
                <p>{items}</p>
              </article>
            ))}
          </div>

          <p className="skills-note">{t.skillNote}</p>
        </section>

        {/* PROJETS */}

        <section className="projects-section section-wrap" id="projects">
          <div className="section-kicker">
            <span>03</span> {t.projectsLabel}
          </div>

          <div className="section-heading projects-heading">
            <div>
              <h2>{t.projectsTitle}</h2>
              <p>{t.projectsDesc}</p>
            </div>

            <span className="project-count">
              {projects.length.toString().padStart(2, '0')}
              <small>{t.projectCount}</small>
            </span>
          </div>

          <div className="project-list">
            {projects.map(p => (
              <article className="project-card" key={p.number}>
                <div className="project-number">{p.number}</div>

                <div className="project-main">
                  <div className="project-tags">
                    <span
                      className={
                        p.status === 'En conception'
                          ? 'status status-design'
                          : 'status'
                      }
                    >
                      {en ? p.statusEn : p.status}
                    </span>

                    <span>{en ? p.typeEn : p.type}</span>
                  </div>

                  <h3>{p.title}</h3>

                  <p>{en ? p.descriptionEn : p.description}</p>

                  <div className="stack-list">
                    {p.stack.map(s => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                </div>

                <div className="project-side">
                  <span>{en ? p.noteEn : p.note}</span>

                  {p.url ? (
                    <a
                      className="project-arrow project-link"
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t.view} ${p.title}`}
                      title={t.view}
                    >
                      <ArrowUpRight size={19} />
                    </a>
                  ) : (
                    <span className="project-arrow">
                      <ArrowUpRight size={19} />
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-panel">
            <div className="contact-glow" />

            <div className="section-kicker">
              <span>04</span> {t.contactLabel}
            </div>

            <h2>{t.contactTitle}</h2>

            <p>{t.contactText}</p>

            <a
              className="button button-primary"
              href="mailto:ndiagaseye32@gmail.com"
            >
              <Mail size={17} />
              {t.email}
              <ArrowUpRight size={17} />
            </a>

            <div className="contact-bottom">
              <span>ndiagaseye32@gmail.com</span>

              <div className="social-links">
                <a
                  href="https://github.com/Ndiagaseye"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <Github size={18} />
                </a>

                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}

      <footer className="footer section-wrap">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">NS</span>

          <span>
            Ndiaga Seye
            <small>Développeur Web</small>
          </span>
        </a>

        <span>{t.footer} © 2026 Ndiaga Seye</span>

        <a href="#home" className="back-top">
          {t.backTop}
        </a>
      </footer>
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

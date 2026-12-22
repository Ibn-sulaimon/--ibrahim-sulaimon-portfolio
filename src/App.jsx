
import { useEffect, useState } from 'react'
import { Routes, Route, NavLink, Link } from 'react-router-dom'
import './App.css'

const profileImage = `${import.meta.env.BASE_URL}profile.webp.png`
const bannerImage = `${import.meta.env.BASE_URL}banner.webp.jpg`

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        IBN-<span>SULAIMON</span>
      </Link>

      <div className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/skills">Skills</NavLink>
        <NavLink to="/projects">Projects</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </div>
    </nav>
  )
}

function Home() {
  return (
    <main className="home-hero hero-with-banner">
      <div
        className="hero-banner-bg"
        style={{ backgroundImage: `url("${bannerImage}")` }}
      ></div>
      <div className="hero-banner-overlay"></div>

      <div className="hero-content">
        <div className="hero-profile">
          <img
            src={profileImage}
            alt="Ibrahim Sulaimon"
            className="hero-profile-image"
          />

          <div className="hero-profile-name">
            <span>WELCOME, I'M</span>
            <h2>IBRAHIM SULAIMON</h2>
            <p>FULL STACK WEB DEVELOPER</p>
          </div>
        </div>

        <p className="hero-tag">
          <span className="status-dot"></span>
          AVAILABLE FOR OPPORTUNITIES
        </p>

        <h1>
          Hi, I'm <span className="gold-text">Ibrahim Sulaimon.</span>
          <br />
          I Build Digital
          <br />
          <span className="blue-text">Experiences.</span>
        </h1>

        <p className="hero-description">
          I'm a Full Stack Web Developer passionate about building
          modern, responsive and user-friendly websites and web
          applications that solve real-world problems.
        </p>

        <div className="hero-buttons">
          <Link to="/projects" className="primary-btn">
            Explore My Projects →
          </Link>
          <Link to="/contact" className="secondary-btn">
            Let's Talk
          </Link>
        </div>

        <div className="hero-skills">
          <span>FULL STACK DEVELOPMENT</span>
          <span>•</span>
          <span>WEB DESIGN</span>
          <span>•</span>
          <span>CREATIVE DESIGN</span>
        </div>
      </div>

      <div className="hero-visual">
        <div className="visual-glow"></div>
        <div className="orbit orbit-one"></div>
        <div className="orbit orbit-two"></div>

        <div className="developer-card">
          <div className="card-top">
            <span>IBN-SULAIMON</span>
            <span className="card-status">● ONLINE</span>
          </div>

          <div className="code-content">
            <p><span className="code-purple">const</span> developer = {'{'}</p>
            <p className="indent">name: <span className="code-green">'Ibrahim Sulaimon'</span>,</p>
            <p className="indent">role: <span className="code-green">'Full Stack Developer'</span>,</p>
            <p className="indent">passion: <span className="code-green">'Building Solutions'</span>,</p>
            <p className="indent">creative: <span className="code-blue">true</span>,</p>
            <p className="indent">readyToBuild: <span className="code-blue">true</span></p>
            <p>{'}'};</p>
            <br />
            <p><span className="code-purple">function</span> <span className="code-yellow">createFuture</span>() {'{'}</p>
            <p className="indent">return <span className="code-green">'Innovation'</span>;</p>
            <p>{'}'}</p>
          </div>

          <div className="card-bottom">
            <span>● Building something great</span>
            <span>JS</span>
          </div>
        </div>

        <div className="floating-badge badge-one">
          ⚡ Developer
        </div>

        <div className="floating-badge badge-two">
          &lt; Code. Create. Innovate. /&gt;
        </div>
      </div>
    </main>
  )
}


function PageLayout({ title, children }) {
  return (
    <main className="inner-page">
      <div className="page-content">
        <h1>{title}</h1>
        {children}
      </div>
    </main>
  )
}

function About() {
  return (
    <PageLayout title="About Me">
      <section className="about-section">
        <div className="about-intro">
          <p className="section-tag">GET TO KNOW ME</p>

          <h2>
            Turning ideas into
            <span className="gold-text"> digital solutions.</span>
          </h2>

          <p>
            I'm Ibrahim Sulaimon, a Full Stack Web Developer
            passionate about technology, problem-solving and
            creating meaningful digital experiences.
          </p>

          <p>
            I enjoy building modern, responsive websites and
            web applications that combine functionality,
            performance and clean design.
          </p>

          <p>
            Beyond development, I also have experience in
            graphic design, branding and visual communication.
            This allows me to approach digital projects with
            both technical and creative thinking.
          </p>

          <Link to="/contact" className="primary-btn about-button">
            Work With Me →
          </Link>
        </div>

        <div className="about-profile">
          <div className="profile-glow"></div>

          <div className="profile-card">
            <div className="profile-portrait">
              <img src={profileImage} alt="Ibrahim Sulaimon" />
            </div>
            <div className="profile-portrait-caption">
              <h3>IBRAHIM SULAIMON</h3>
              <p className="profile-role">FULL STACK WEB DEVELOPER</p>
            </div>

            <div className="profile-divider"></div>

            <div className="profile-detail">
              <span>Primary Focus</span>
              <strong>Web Development</strong>
            </div>

            <div className="profile-detail">
              <span>Creative Skills</span>
              <strong>Graphic Design & Branding</strong>
            </div>

            <div className="profile-detail">
              <span>Approach</span>
              <strong>Creative Problem Solving</strong>
            </div>

            <div className="profile-detail">
              <span>Portfolio</span>
              <strong>IBN-SULAIMON</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="about-values">
        <div className="value-card">
          <span>01</span>
          <h3>Problem Solving</h3>
          <p>Building practical digital solutions to real-world challenges.</p>
        </div>

        <div className="value-card">
          <span>02</span>
          <h3>Continuous Learning</h3>
          <p>Improving my technical knowledge and exploring new technologies.</p>
        </div>

        <div className="value-card">
          <span>03</span>
          <h3>Creative Thinking</h3>
          <p>Combining technology and creativity to deliver better experiences.</p>
        </div>
      </section>
    </PageLayout>
  )
}


function Skills() {
  const skillCategories = [
    {
      title: 'Frontend Development',
      number: '01',
      description: 'Building responsive and interactive user interfaces.',
      skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Responsive Design']
    },
    {
      title: 'Web Development',
      number: '02',
      description: 'Developing and managing modern web projects.',
      skills: ['Vite', 'React Router', 'Website Development', 'GitHub']
    },
    {
      title: 'Creative Design',
      number: '03',
      description: 'Creating visual designs and consistent brand identities.',
      skills: ['Graphic Design', 'Logo Design', 'Flyer Design', 'Brand Identity']
    }
  ]

  return (
    <PageLayout title="My Skills">
      <section className="skills-intro">
        <p className="section-tag">MY EXPERTISE</p>
        <h2>
          Skills that bring
          <span className="gold-text"> ideas to life.</span>
        </h2>
        <p>
          My work combines web development, technology and
          creative design to build useful digital experiences.
        </p>
      </section>

      <section className="skills-grid">
        {skillCategories.map((category) => (
          <div className="skill-category" key={category.number}>
            <div className="skill-category-top">
              <span>{category.number}</span>
              <div className="skill-category-icon">✦</div>
            </div>

            <h3>{category.title}</h3>
            <p>{category.description}</p>

            <div className="skill-tags">
              {category.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="skills-note">
        <h3>Always Learning. Always Building.</h3>
        <p>
          I believe in continuous improvement, practical experience
          and learning new technologies to deliver better solutions.
        </p>
      </section>
    </PageLayout>
  )
}

function Projects() {
  const projects = [
    {
      number: '01',
      category: 'WEB DEVELOPMENT',
      title: 'Movie Ranking Website',
      description:
        'A movie ranking website project that showcases my ability to build and present web experiences.',
      technologies: ['HTML', 'CSS', 'JavaScript'],
      demo: 'https://ibn-sulaimon.github.io/ibn-sulaimon-movie-rankings-',
      github: 'https://github.com/ibn-sulaimon',
      style: 'movie-preview',
      symbol: '🎬'
    },
    {
      number: '02',
      category: 'WEB APPLICATION',
      title: 'Islamic Quiz Platform',
      description:
        'An Islamic knowledge quiz platform designed to make learning interactive and engaging.',
      technologies: ['JavaScript', 'HTML', 'CSS', 'Web Development'],
      demo: 'https://kaleidoscopic-capybara-11d7ff.netlify.app',
      github: 'https://github.com/ibn-sulaimon',
      style: 'quiz-preview',
      symbol: '📚'
    }
  ]

  return (
    <PageLayout title="My Projects">
      <section className="projects-intro">
        <p className="section-tag">MY SELECTED WORK</p>
        <h2>
          Ideas transformed into
          <span className="gold-text"> digital products.</span>
        </h2>
        <p>
          Here are some of the projects I've worked on.
          Each project represents my interest in technology,
          creativity and solving problems.
        </p>
      </section>

      <section className="projects-grid">
        {projects.map((project) => (
          <article className="portfolio-project" key={project.number}>
            <div className={`project-preview ${project.style}`}>
              <span className="project-number">{project.number}</span>
              <div className="preview-symbol">{project.symbol}</div>
              <h3>{project.title}</h3>
              <span className="preview-label">IBN-SULAIMON PROJECT</span>
            </div>

            <div className="project-information">
              <span className="project-category">{project.category}</span>

              <h2>{project.title}</h2>

              <p>{project.description}</p>

              <div className="project-technologies">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <div className="project-actions">
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="project-live-btn"
                >
                  Live Preview ↗
                </a>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-github-btn"
                >
                  GitHub Profile ↗
                </a>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="projects-footer">
        <h3>More projects are on the way.</h3>
        <p>
          I'm continuously learning, building and improving.
          Check back for more of my work.
        </p>
        <Link to="/contact" className="primary-btn">
          Discuss a Project →
        </Link>
      </section>
    </PageLayout>
  )
}


function Contact() {
  return (
    <PageLayout title="Let's Connect">
      <p>Have a project or opportunity? Feel free to contact me.</p>

      <div className="project-list">
        <div className="project-card">
          <h2>Email</h2>
          <a href="mailto:ibrahimsulaimon2021@gmail.com">
            ibrahimsulaimon2021@gmail.com
          </a>
        </div>

        <div className="project-card">
          <h2>WhatsApp</h2>
          <a
            href="https://wa.me/2349132237405"
            target="_blank"
            rel="noreferrer"
          >
            Chat on WhatsApp
          </a>
        </div>

        <div className="project-card">
          <h2>GitHub</h2>
          <a
            href="https://github.com/ibn-sulaimon"
            target="_blank"
            rel="noreferrer"
          >
            View GitHub Profile
          </a>
        </div>
      </div>
    </PageLayout>
  )
}

function Services() {
  const services = [
    {
      number: '01',
      title: 'Web Development',
      description: 'Responsive, accessible websites and web applications built for real-world use.'
    },
    {
      number: '02',
      title: 'Frontend Development',
      description: 'Modern React interfaces with clean layouts, strong interactions and mobile-first design.'
    },
    {
      number: '03',
      title: 'Graphic Design',
      description: 'Clear, consistent visual designs for brands, social media and promotional materials.'
    }
  ]

  return (
    <PageLayout title="My Services">
      <section className="skills-intro">
        <p className="section-tag">WHAT I OFFER</p>
        <h2>
          Digital services built for
          <span className="gold-text"> your goals.</span>
        </h2>
      </section>

      <section className="skills-grid">
        {services.map((service) => (
          <article className="skill-category" key={service.number}>
            <div className="skill-category-top">
              <span>{service.number}</span>
              <div className="skill-category-icon">✦</div>
            </div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </article>
        ))}
      </section>

      <section className="skills-note">
        <h3>Have a project in mind?</h3>
        <p>Let’s turn your idea into a polished digital experience.</p>
        <Link to="/contact" className="primary-btn about-button">
          Start a Conversation →
        </Link>
      </section>
    </PageLayout>
  )
}

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])
if (loading) {
  return (
    <div className="loader-screen">
      <div className="loader-content">
        <h1 className="loader-logo">
          IBN-<span>SULAIMON</span>
        </h1>

        <p>BUILDING DIGITAL EXPERIENCES</p>

        <div className="loader-line">
          <div className="loader-progress"></div>
        </div>

        <small>INITIALIZING PORTFOLIO...</small>
      </div>
    </div>
  )
}

  return (
    <div className="app">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <footer className="footer">
        © {new Date().getFullYear()} IBN-SULAIMON. All Rights Reserved.
      </footer>
    </div>
  )
}

export default App

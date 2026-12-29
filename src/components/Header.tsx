import { Link, useLocation } from "react-router-dom"
import styles from "./Header.module.css"
import ThemeToggle from "./ThemeToggle"
import { config } from "../config"

interface HeaderProps {
  theme: "dark" | "light"
  onThemeToggle: () => void
}

const Header = ({ theme, onThemeToggle }: HeaderProps) => {
  const location = useLocation()
  const isHome = location.pathname === "/"

  // Calculate available navigation items
  const navItems = [
    { to: "/", label: "Home" },
    ...(config.features.blog ? [{ to: "/blog", label: "Blog" }] : [])
  ]

  const showNav = navItems.length > 1

  return (
    <header className={`${styles.header} ${isHome ? "" : styles.compact}`}>
      <div className="container">
        <div className={styles.topBar}>
          <div className={styles.left}>
            <Link to="/" className={styles.logo}>
              <span className={styles.prompt}>$</span>
              <span className={styles.command}> whoami</span>
            </Link>
            {showNav && (
              <nav className={styles.nav}>
                {navItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={
                      item.to === "/"
                        ? (location.pathname === "/" ? styles.navLinkActive : styles.navLink)
                        : (location.pathname.startsWith(item.to) ? styles.navLinkActive : styles.navLink)
                    }
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            )}
          </div>
          <ThemeToggle theme={theme} onToggle={onThemeToggle} />
        </div>
        
        {isHome && (
          <>
            <h1 className={styles.name}>Goutham A R</h1>
            <p className={styles.role}>Software Developer</p>
            <p className={styles.hook}>I build distributed systems and AI infrastructure that hold up in production.</p>
            <p className={styles.summary}>
              Full-stack engineer with 3+ years building high-throughput data pipelines, async architectures
              and AI-powered automation, including the data side of a 14-billion-row Oracle to PostgreSQL
              migration. Driven by a compulsion to understand systems from the inside out, from compilers and
              operating systems to GPU pipelines and the other layers people treat as black boxes.
            </p>
            
            <nav className={styles.links}>
              <a href="mailto:argouthu8400@gmail.com" aria-label="Email">
                <EmailIcon />
                <span>Email</span>
              </a>
              <a href="tel:+918137040474" aria-label="Phone">
                <PhoneIcon />
                <span>Phone</span>
              </a>
              <a href="https://www.linkedin.com/in/goutham-a-r-989424190" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <LinkedInIcon />
                <span>LinkedIn</span>
              </a>
              <a href="https://github.com/Goutham-AR" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <GitHubIcon />
                <span>GitHub</span>
              </a>
              <a href="/Goutham.pdf" target="_blank" rel="noopener noreferrer" aria-label="Resume">
                <ResumeIcon />
                <span>Resume</span>
              </a>
              {/* <a href="https://goutham-ar.github.io" target="_blank" rel="noopener noreferrer" aria-label="Website">
                <WebsiteIcon />
                <span>Website</span>
              </a> */}
            </nav>
          </>
        )}
      </div>
    </header>
  )
}

// Inline SVG icons for performance
// const LocationIcon = () => (
//   <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
//     <circle cx="12" cy="10" r="3"/>
//   </svg>
// )

const EmailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
)

const PhoneIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
)

const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
)

const ResumeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
  </svg>
)

const GitHubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
  </svg>
)

// const WebsiteIcon = () => (
//   <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//     <circle cx="12" cy="12" r="10"/>
//     <line x1="2" y1="12" x2="22" y2="12"/>
//     <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
//   </svg>
// )

export default Header

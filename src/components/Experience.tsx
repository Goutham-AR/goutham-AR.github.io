import styles from "./Experience.module.css"

interface HighlightGroup {
  title: string
  highlights: string[]
}

interface ExperienceItem {
  role: string
  company: string
  period: string
  groups: HighlightGroup[]
}

const experiences: ExperienceItem[] = [
  {
    role: "Software Developer",
    company: "Zero Pixels",
    period: "May 2023 – Present",
    groups: [
      {
        title: "Oracle to PostgreSQL migration for a fintech client",
        highlights: [
          "Took over the migration when the data architect left mid-project. Built a Python load orchestrator with range chunking, parallel lanes and resumable state that moved ~14B rows across 16 schemas and cut load time from ~17.5 h to ~6 h.",
          "Found data issues that row-count checks had missed, including LOBs over 1 MB truncated by ora2pg and 122 columns mixing Eastern and UTC timestamps. Fixed LOB handling in 15 load configs and used PostgreSQL xmin to date rows.",
          "Built a k6 and Playwright load-test tool that replays recorded user flows against Oracle and PostgreSQL at 100 users. Used it to find what capped the API at ~10 req/s and optimised 25+ procedures, one from 55.6 s to 0.78 s.",
          "Built a sequence sync tool with undo for 500+ sequences, a schema comparison tool across Dev, UAT, Pre-prod and Prod that found ~54 GB of duplicate indexes, and a read-only database MCP server for AI-assisted analysis.",
        ],
      },
      {
        title: "Platform and product engineering",
        highlights: [
          "Designed and built a Kafka-based notification service for email, SMS, push and in-app messages, with at-least-once delivery and retries with backoff. It sends 50K+ notifications a day across the product suite.",
          "Built the admin dashboard for the notification service in Next.js and React, covering templates with a visual editor, topics, subscribers, API keys, delivery analytics and the dead-letter queue.",
          "Built and run the company’s self-hosted LLM gateway, a TypeScript proxy in front of SGLang with Azure AD sign-in, per-user API keys, Prometheus token-usage metrics and an admin dashboard, used by employees and AI agents.",
          "Co-built a multi-agent system that reads Azure DevOps work items and makes the code changes, automating ~40 recurring ticket types and cutting average resolution time from ~3 days to under 4 hours.",
          "Moved a blocking report generation system to an async design with SignalR progress updates, so users get a response in under a second instead of waiting 60 to 90 seconds.",
          "Built an Azure event pipeline with guaranteed message durability that processes 200K+ invoice messages a day. Fixed an event-ordering bug that showed customers data 50 to 60 seconds old, with no downtime.",
          "Built a data-heavy React web application for a client as the sole developer, with multi-series and drill-down ECharts visualisations, TanStack Query for server state and REST API integration.",
        ],
      },
    ],
  },
]

const Experience = () => {
  return (
    <section className="section" id="experience">
      <h2>
        <span className="mono" style={{ color: "var(--text-muted)" }}>02.</span> Work Experience
      </h2>
      
      <div className={styles.timeline}>
        {experiences.map((exp, index) => (
          <article key={index} className={styles.item}>
            <header className={styles.header}>
              <div>
                <h3 className={styles.role}>{exp.role}</h3>
                <p className={styles.company}>@ {exp.company}</p>
              </div>
              <time className={styles.period}>{exp.period}</time>
            </header>
            
            {exp.groups.map((group) => (
              <div key={group.title} className={styles.group}>
                <h4 className={styles.groupTitle}>{group.title}</h4>
                <ul className={styles.highlights}>
                  {group.highlights.map((highlight, i) => (
                    <li key={i}>{highlight}</li>
                  ))}
                </ul>
              </div>
            ))}
          </article>
        ))}
      </div>
    </section>
  )
}

export default Experience

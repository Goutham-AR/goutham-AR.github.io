import styles from "./Skills.module.css"

const skillsData = {
  "Core Languages": ["C", "Go", "TypeScript", "Python", "SQL", "C++", "C#"],
  "Backend / Infra": ["Gin", "Express", "NestJS", "FastAPI", "ASP.NET", "Docker", "Kubernetes", "Azure"],
  "Frontend": ["React", "ECharts"],
  "Data / Observability": ["PostgreSQL (PL/pgSQL, query tuning)", "Oracle (PL/SQL)", "ora2pg", "MongoDB", "Druid", "Kafka", "Milvus", "Grafana"],
}

const Skills = () => {
  return (
    <section className="section" id="skills">
      <h2>
        <span className="mono" style={{ color: "var(--text-muted)" }}>01.</span> Technical Skills
      </h2>
      
      <div className={styles.grid}>
        {Object.entries(skillsData).map(([category, skills]) => (
          <div key={category} className={styles.category}>
            <h3 className={styles.categoryTitle}>{category}</h3>
            <div className={styles.tags}>
              {skills.map((skill) => (
                <span key={skill} className="tag">{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills

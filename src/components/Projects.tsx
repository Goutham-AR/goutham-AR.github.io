import type { ReactNode } from "react"
import styles from "./Projects.module.css"

interface Project {
  title: string
  description: string
  tech: string[]
  highlight?: string
  link?: string
  code?: string
}

const solvSample = `struct Dog { name: string, age = 0, owner: string? = nil }

def Dog.greet(self, greeting: string) = greeting + ", " + self.name;

def oldest(dogs: [Dog]) -> Dog? {
  def oldest: Dog? = nil;
  for dog in dogs {
    if oldest == nil or dog.age > oldest.age { oldest = dog; }
  }
  oldest
}`

const projects: Project[] = [
  {
    title: "Solv",
    description: "A statically typed language and full toolchain I am building from scratch, about 20,000 lines of C: parser, type checker with generics, bytecode compiler, stack-based VM with garbage collection, modules, a standard library and lightweight tasks on epoll/kqueue. Ships with a language server and Neovim and VS Code extensions.",
    tech: ["C", "Compiler Design", "VM", "Language Server"],
    highlight: "Systems Programming",
    link: "https://github.com/Goutham-AR/solv",
    code: solvSample,
  },
  {
    title: "2D/3D Game Engine",
    description: "A modular, layer-based engine with custom 2D and 3D renderers, event-driven input and a CMake build, using GLFW, ImGui and GLM. Renders ~50K sprites at 60 fps on mid-range hardware.",
    tech: ["C++", "OpenGL", "GLFW", "ImGui"],
    highlight: "Graphics Programming",
    link: "https://github.com/Goutham-AR/ge_engine",
  },
  {
    title: "Anchor DB",
    description: "A distributed key-value store I am building from scratch in C. It has an LSM-tree storage engine with MemTable, SSTable, WAL, compaction and Bloom filters, with Raft consensus and hash-ring partitioning next.",
    tech: ["C", "LSM-Tree", "Distributed Systems"],
    highlight: "Backend Systems",
  },
]

// Token classes follow the Solv VS Code grammar (Goutham-AR/solv-vscode, syntaxes/solv.tmLanguage.json)
const SOLV_KEYWORDS = new Set([
  "def", "struct", "enum", "if", "else", "match", "for", "in", "while", "return",
  "needs", "break", "continue", "use", "as", "pub", "and", "or",
])
const SOLV_CONSTANTS = new Set(["true", "false", "nil", "self"])
const SOLV_PRIMITIVES = new Set(["number", "string", "bool", "any"])
const SOLV_TOKEN = /(\/\/.*)|("(?:\\.|[^"\\])*")|(\b\d+(?:\.\d+)?(?:[eE][-+]?\d+)?\b)|([A-Za-z_]\w*)|(=>|->|\.\.=?|[=!<>]=|[-+*/%!=<>|?])/g

const identifierClass = (word: string, rest: string): string | undefined => {
  if (SOLV_KEYWORDS.has(word)) return styles.synKeyword
  if (SOLV_CONSTANTS.has(word)) return styles.synConstant
  if (SOLV_PRIMITIVES.has(word) || /^[A-Z]/.test(word)) return styles.synType
  if (/^\s*\(/.test(rest)) return styles.synFunction
  return undefined
}

const highlightSolv = (code: string): ReactNode[] => {
  const nodes: ReactNode[] = []
  let last = 0
  for (const match of code.matchAll(SOLV_TOKEN)) {
    const [text, comment, str, num, ident, op] = match
    const start = match.index ?? 0
    if (start > last) nodes.push(code.slice(last, start))
    let className: string | undefined
    if (comment) className = styles.synComment
    else if (str) className = styles.synString
    else if (num) className = styles.synConstant
    else if (ident) className = identifierClass(ident, code.slice(start + text.length))
    else if (op) className = styles.synOperator
    nodes.push(className ? <span key={start} className={className}>{text}</span> : text)
    last = start + text.length
  }
  if (last < code.length) nodes.push(code.slice(last))
  return nodes
}

const Projects = () => {
  return (
    <section className="section" id="projects">
      <h2>
        <span className="mono" style={{ color: "var(--text-muted)" }}>03.</span> Featured Projects
      </h2>
      
      <div className={styles.grid}>
        {projects.map((project, index) => (
          <article key={index} className={project.code ? `${styles.card} ${styles.cardWide}` : styles.card}>
            <div className={styles.cardHeader}>
              <FolderIcon />
              <div className={styles.headerRight}>
                {project.highlight && (
                  <span className={styles.highlight}>{project.highlight}</span>
                )}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.repoLink}
                    aria-label={`${project.title} on GitHub`}
                  >
                    <GitHubIcon />
                  </a>
                )}
              </div>
            </div>
            
            <h3 className={styles.title}>{project.title}</h3>
            <p className={styles.description}>{project.description}</p>

            {project.code && (
              <pre className={styles.code}><code>{highlightSolv(project.code)}</code></pre>
            )}
            
            <div className={styles.tech}>
              {project.tech.map((t) => (
                <span key={t} className="tag tag--accent">{t}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

const FolderIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className={styles.folderIcon}>
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
  </svg>
)

const GitHubIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
  </svg>
)

export default Projects

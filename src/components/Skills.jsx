import { Code2, Braces, Database, Wrench, Layers3, GitBranch } from 'lucide-react';
import { skills } from '../data/portfolio';

const icons = {
  frontend: Code2, code: Braces, database: Database,
  tools: Wrench, components: Layers3, git: GitBranch,
};

export default function Skills() {
  return (
    <section id="skills" className="section light-section">
      <div className="container">
        <div className="section-heading"><p className="eyebrow">TECHNICAL TOOLKIT</p><h2>Skills & technologies</h2><p>My professional and hands-on software development skills.</p></div>
        <div className="skills-grid">
          {skills.map((skill) => {
            const Icon = icons[skill.icon];
            return <article className="skill-card" key={skill.title}>
              <span className="skill-icon"><Icon size={23}/></span>
              <h3>{skill.title}</h3>
              <div className="tags">{skill.items.map((item) => <span key={item}>{item}</span>)}</div>
            </article>;
          })}
        </div>
      </div>
    </section>
  );
}

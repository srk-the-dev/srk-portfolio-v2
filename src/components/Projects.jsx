import { useState } from 'react';
import { ExternalLink, Github, Plus } from 'lucide-react';
import { projects } from '../data/portfolio';
import ProjectPreview from './ProjectPreview';

const categories = ['All', 'Professional', 'Personal', 'Academic'];

function ProjectCard({ project }) {
  return (
    <article className={'project-card ' + (project.id === 'myshoppy' ? 'featured-project' : '')}>
      <ProjectPreview visual={project.visual} />
      <div className="project-content">
        <p className="project-meta">{project.type} · {project.period}</p>
        <h3>{project.title}</h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <p className="project-description">{project.description}</p>
        <div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <details><summary>Project details <Plus size={16}/></summary><ul>{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul></details>
        {(project.liveUrl || project.repoUrl) && <div className="project-links">
          {project.liveUrl && <a className="project-link primary" href={project.liveUrl} target="_blank" rel="noreferrer">Live website <ExternalLink size={15}/></a>}
          {project.repoUrl && <a className="project-link outline" href={project.repoUrl} target="_blank" rel="noreferrer"><Github size={15}/> Source code</a>}
        </div>}
      </div>
    </article>
  );
}

export default function Projects() {
  const [category, setCategory] = useState('All');
  const filteredProjects = category === 'All' ? projects : projects.filter((project) => project.type === category);

  return (
    <section id="projects" className="section light-section">
      <div className="container">
        <div className="section-heading"><p className="eyebrow">PROJECT PORTFOLIO</p><h2>Selected software projects</h2><p>Professional, personal and academic projects. Explore the details and open available live sites.</p></div>
        <div className="project-filters" aria-label="Filter projects">{categories.map((item) => <button type="button" className={category === item ? 'selected' : ''} key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>
        <div className="project-grid">{filteredProjects.map((project) => <ProjectCard project={project} key={project.id}/>)}</div>
      </div>
    </section>
  );
}

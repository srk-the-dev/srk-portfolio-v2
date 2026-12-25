import { BriefcaseBusiness } from 'lucide-react';
import { experiences } from '../data/portfolio';

export default function Experience() {
  return (
    <section id="experience" className="section container">
      <div className="section-heading"><p className="eyebrow">CAREER JOURNEY</p><h2>Professional experience</h2></div>
      <div className="experience-list">
        {experiences.map((experience) => (
          <article key={experience.company} className="experience-card">
            <div className="experience-meta"><span className="experience-icon"><BriefcaseBusiness size={22}/></span><p>{experience.period}</p><span className="experience-type">{experience.type}</span></div>
            <div><h3>{experience.role}</h3><p className="company">{experience.company}</p>
              <ul>{experience.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

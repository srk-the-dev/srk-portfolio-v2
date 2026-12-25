import { GraduationCap } from 'lucide-react';

export default function Education() {
  return (
    <section id="education" className="section container">
      <div className="section-heading"><p className="eyebrow">EDUCATION</p><h2>Academic background</h2></div>
      <article className="education-card"><span className="education-icon"><GraduationCap size={33}/></span><div><h3>Bachelor of Technology (B.Tech.)</h3><p>Computer Science & Engineering</p><strong>Merits College of Engineering</strong></div><p className="education-date">Aug 2019 – May 2023</p></article>
    </section>
  );
}

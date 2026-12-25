import { Code2, BriefcaseBusiness, GraduationCap } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="section container">
      <div className="section-heading"><p className="eyebrow">ABOUT ME</p><h2>Building reliable software.</h2></div>
      <div className="about-grid">
        <div className="about-copy">
          <p>I'm a Software Developer with one year of professional experience in web application development and hands-on experience building responsive web and mobile applications.</p>
          <p>I'm skilled in React.js, React Native, JavaScript, TypeScript, Python and SQL, with practical experience in component-based architecture, REST API integration, state management, debugging and responsive web design.</p>
          <p>I also have foundational backend development knowledge using Node.js and Express.js, and professional experience in technical documentation, problem-solving and client communication.</p>
        </div>
        <div className="facts">
          <div><span className="fact-icon"><BriefcaseBusiness /></span><div><strong>1 year</strong><p>Professional software development experience</p></div></div>
          <div><span className="fact-icon"><Code2 /></span><div><strong>Web & mobile</strong><p>React.js and React Native development</p></div></div>
          <div><span className="fact-icon"><GraduationCap /></span><div><strong>B.Tech, CSE</strong><p>Merits College of Engineering</p></div></div>
        </div>
      </div>
    </section>
  );
}

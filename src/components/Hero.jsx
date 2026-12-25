import { Download, Github, Linkedin, MapPin, Code2, Layers3, Braces, Terminal } from 'lucide-react';
import { profile } from '../data/portfolio';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div>
          <p className="location"><MapPin size={16} /> Bengaluru, India</p>
          <h1>Hi, I'm <span>Dasu Sivarama Krishna.</span></h1>
          <h2>Software Developer</h2>
          <p className="role-line">React.js & React Native Developer <span>·</span> Frontend Developer</p>
          <p className="hero-description">I build responsive web and mobile applications with reusable components, REST API integration and clean, user-friendly interfaces.</p>
          <div className="button-group">
            <a href="#projects" className="button primary">Explore projects</a>
            <a href={profile.resume} download className="button secondary"><Download size={17} /> Download résumé</a>
          </div>
          <div className="social-links">
            <a href={profile.github} target="_blank" rel="noreferrer"><Github size={19}/> GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={19}/> LinkedIn</a>
          </div>
        </div>
        <div className="hero-graphic">
          <div className="editor">
            <div className="editor-header"><span className="editor-dots"><i></i><i></i><i></i></span><span><Terminal size={15} /> developer.jsx</span><span className="js-label">JS</span></div>
            <div className="editor-body">
              <p><span className="code-comment">// Building software that works</span></p>
              <p><span className="code-purple">const</span> developer = {'{'}</p>
              <p className="indent">name: <span className="code-green">'Sivarama Krishna'</span>,</p>
              <p className="indent">role: <span className="code-green">'Software Developer'</span>,</p>
              <p className="indent">stack: [</p>
              <p className="indent-two"><span className="code-green">'React.js'</span>, <span className="code-green">'React Native'</span>,</p>
              <p className="indent-two"><span className="code-green">'JavaScript'</span>, <span className="code-green">'Python'</span></p>
              <p className="indent">],</p>
              <p className="indent">focus: <span className="code-green">'Solve real problems'</span></p>
              <p>{'}'};</p>
              <p className="code-gap"><span className="code-purple">export default</span> developer;</p>
            </div>
            <div className="editor-footer"><span>JavaScript React</span><span>UTF-8</span></div>
          </div>
          <div className="tech-chip"><span><Code2 /></span><div><strong>Software development</strong><small>Web & mobile applications</small></div></div>
        </div>
      </div>
    </section>
  );
}

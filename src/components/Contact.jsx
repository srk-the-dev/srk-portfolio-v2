import { useState } from 'react';
import { Mail, Github, Linkedin, MapPin, Copy, Check } from 'lucide-react';
import { profile } from '../data/portfolio';

export default function Contact() {
  const [copyMessage, setCopyMessage] = useState('');

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyMessage('Email copied!');
    } catch {
      setCopyMessage('Please copy the email address manually.');
    }
  }

  return (
    <section id="contact" className="contact-section">
      <div className="container contact-grid">
        <div><p className="eyebrow">LET'S CONNECT</p><h2>Let's build something useful.</h2><p>Interested in software development, frontend development or React Native opportunities? I'd love to hear from you.</p>
          <div className="button-group"><a className="button primary" target="_blank" rel="noreferrer" href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`}><Mail size={18}/> Email me</a><a className="button secondary" href={profile.resume} download>Download résumé</a></div>
        </div>
        <div className="contact-info">
          <p><Mail size={18}/>{profile.email}</p>
          <button className="copy-button" onClick={copyEmail}>{copyMessage === 'Email copied!' ? <Check size={15}/> : <Copy size={15}/>} Copy email</button><span className="copy-message" role="status">{copyMessage}</span>
          <p><MapPin size={18}/> {profile.location}</p>
          <p><Github size={18}/> <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a></p>
          <p><Linkedin size={18}/> <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></p>
        </div>
      </div>
    </section>
  );
}

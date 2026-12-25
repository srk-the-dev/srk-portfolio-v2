import { useState } from 'react';
import { Code2, Menu, X } from 'lucide-react';

const sections = [
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container nav-content">
        <a className="brand" href="#home"><span className="brand-icon"><Code2 size={22} /></span> SRK<span className="brand-caption">Web & Designs</span></a>
        <button className="menu-button" onClick={() => setIsOpen(!isOpen)} aria-label={isOpen ? 'Close menu' : 'Open menu'} aria-expanded={isOpen}>{isOpen ? <X /> : <Menu />}</button>
        <nav className={isOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          {sections.map((section) => <a key={section.id} href={'#' + section.id} onClick={() => setIsOpen(false)}>{section.label}</a>)}
        </nav>
        <a className="nav-cta" href="#contact">Let's connect</a>
      </div>
    </header>
  );
}

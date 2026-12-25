import { Code2 } from 'lucide-react';

export default function Footer() {
  return <footer><div className="container footer-content"><span><Code2 size={20}/> SRK Web & Designs</span><span>© {new Date().getFullYear()} Dasu Sivarama Krishna</span><a href="#home">Back to top</a></div></footer>;
}

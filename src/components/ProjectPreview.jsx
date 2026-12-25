import { ShoppingBag, Search, Coffee, Lamp, Armchair, House, CloudSun, Wind, Droplets, Globe, Code2, ShieldCheck, Wifi, Database } from 'lucide-react';

export default function ProjectPreview({ visual }) {
  if (visual === 'shop') {
    return <div className="project-preview shop-preview" aria-hidden="true">
      <div className="phone phone-back"><div className="phone-notch"></div><p className="phone-title">Your Cart</p><div className="phone-item"><Coffee size={22}/> Ceramic mug</div><div className="phone-item"><Lamp size={22}/> Modern lamp</div><div className="cart-button">Checkout</div></div>
      <div className="phone phone-front"><div className="phone-notch"></div><p className="phone-title">myShoppy <ShoppingBag size={15}/></p><div className="phone-search"><Search size={11}/> Search products</div><div className="phone-banner">Make your home yours.<small>Everyday essentials</small></div><b className="phone-category-title">Categories</b><div className="phone-category"><span><Coffee/>Kitchen</span><span><Armchair/>Furniture</span><span><Lamp/>Lighting</span><span><House/>Home</span></div></div>
      <span className="illustration-label">Illustrative preview</span>
    </div>;
  }
  if (visual === 'weather') {
    return <div className="project-preview weather-preview" aria-hidden="true"><div className="weather-window"><p>Weather Report</p><small>Illustrative city</small><div><CloudSun size={54}/><strong>24°</strong></div><section><span><Droplets size={16}/> 64%</span><span><Wind size={16}/> 12 km/h</span></section></div><span className="illustration-label">Illustrative data</span></div>;
  }
  if (visual === 'iot') {
    return <div className="project-preview iot-preview" aria-hidden="true"><div className="iot-diagram"><span><Wifi size={26}/> IoT device</span><i></i><span><ShieldCheck size={30}/> Verification</span><i></i><span><Database size={26}/> Ledger</span></div><span className="illustration-label">Concept diagram</span></div>;
  }
  return <div className={'project-preview ' + (visual === 'portfolio' ? 'portfolio-preview' : 'website-preview')} aria-hidden="true">
    <div className="mini-browser"><div className="browser-header"><span>● ● ●</span><span>{visual === 'portfolio' ? 'SRK' : 'Renuza'}</span></div><div className="browser-content"><div><p>{visual === 'portfolio' ? 'Software Developer' : 'Company website'}</p><span></span><span></span><b></b></div><span className="browser-image">{visual === 'portfolio' ? <Code2 size={38}/> : <Globe size={38}/>}</span></div><div className="browser-cards"><i></i><i></i><i></i></div></div><span className="illustration-label">Illustrative preview</span>
  </div>;
}

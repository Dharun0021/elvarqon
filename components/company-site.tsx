'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Globe2, Menu, X } from 'lucide-react'

const disciplines = {
  'IT Talent': ['Cloud & DevOps', 'Full-stack engineering', 'AI & data science', 'ERP & SAP', 'Cybersecurity'],
  'Non-IT Talent': ['Finance & accounting', 'Healthcare & life sciences', 'Supply chain & operations', 'HR & executive leadership', 'Sales & marketing'],
  'US Staffing': ['W-2 staffing', 'Corp-to-corp (C2C)', 'Contract-to-hire', 'Direct placement', 'Executive search'],
}

const models = [
  { title: 'Contract staffing', text: 'Bring in experienced specialists for critical projects, changing workloads, and time-sensitive delivery.' },
  { title: 'Contract-to-hire', text: 'Work together before making a long-term commitment, with a hiring path built around your team.' },
  { title: 'Direct placement', text: 'Find the right permanent hire with a focused search, thoughtful screening, and a clear shortlist.' },
]

export function CompanySite() {
  const [activeTab, setActiveTab] = useState<keyof typeof disciplines>('IT Talent')
  const [menuOpen, setMenuOpen] = useState(false)
  const [requestMailto, setRequestMailto] = useState<string | null>(null)

  return (
    <main>
      <div className="utility-bar">
        <div className="site-container utility-inner">
          <span className="utility-note"><Globe2 size={14} aria-hidden="true" /> Talent delivery across India &amp; the United States</span>
          <a href="mailto:contact@elvarqon.com">contact@elvarqon.com <ArrowUpRight size={13} aria-hidden="true" /></a>
        </div>
      </div>
      <header className="site-header">
        <div className="site-container header-inner">
          <a href="#home" className="brand" aria-label="Elvarqon Technologies home">
            <span className="brand-mark" aria-hidden="true"><span /><span /><span /></span>
            <span className="brand-name">ELVARQON<span>TECHNOLOGIES</span></span>
          </a>
          <button className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
          <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
            <a href="#solutions" onClick={() => setMenuOpen(false)}>Solutions</a>
            <a href="#expertise" onClick={() => setMenuOpen(false)}>IT &amp; Non-IT</a>
            <a href="#us-staffing" onClick={() => setMenuOpen(false)}>US staffing</a>
            <a href="#leadership" onClick={() => setMenuOpen(false)}>About CEO</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
            <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Hire talent <ArrowUpRight size={15} aria-hidden="true" /></a>
          </nav>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-grid site-container">
          <div className="hero-copy">
            <div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> A global talent partner</div>
            <h1>Creating impact.<br /><span>Right role. Right impact.</span></h1>
            <p className="hero-description">Strategic IT and Non-IT talent acquisition, US staffing solutions, and executive search—powered by more than eight years of industry experience.</p>
            <div className="hero-actions">
              <a className="button button-gold" href="#contact">Request talent <ArrowRight size={17} aria-hidden="true" /></a>
              <a className="button button-outline" href="#solutions">Explore our solutions <ArrowDown size={16} aria-hidden="true" /></a>
            </div>
            <div className="hero-proof"><span className="proof-stars" aria-hidden="true">8+ YEARS</span><span>People-first recruiting. Business-led outcomes.</span></div>
          </div>
          <div className="hero-visual">
            <div className="hero-image-wrap"><Image src="/images/global-talent.png" alt="Professionals collaborating in a modern international office" fill priority sizes="(max-width: 760px) 100vw, 48vw" className="hero-image" /></div>
            <div className="image-caption"><span className="caption-dot" /> India · United States <span className="caption-divider">/</span> Connected by talent</div>
            <div className="floating-note"><span className="note-symbol">E</span><span><strong>Talent that moves business forward</strong><small>Thoughtful search. Lasting fit.</small></span></div>
          </div>
        </div>
        <div className="hero-bottom-rule" />
      </section>

      <section className="metrics" aria-label="Elvarqon at a glance">
        <div className="site-container metrics-grid">
          <div className="metric"><strong>8<span>+</span></strong><span>Years of experience</span></div>
          <div className="metric"><strong>02</strong><span>Markets, one partner</span></div>
          <div className="metric"><strong>IT <i>&amp;</i> NIT</strong><span>Across key industries</span></div>
          <div className="metric"><strong>48<span>h</span></strong><span>Target candidate turnaround</span></div>
        </div>
      </section>

      <section className="section expertise-section" id="expertise">
        <div className="site-container">
          <div className="section-heading">
            <div><div className="eyebrow"><span className="eyebrow-line" /> What we do</div><h2>People are the advantage.<br /><span>We help you find yours.</span></h2></div>
            <p>From specialist hiring to strategic workforce support, we connect ambitious organizations with the people who make progress possible.</p>
          </div>
          <div className="expertise-layout">
            <div className="expertise-intro"><span className="section-index">01 / EXPERTISE</span><h3>Expertise across the talent landscape.</h3><p>Domain-led recruiters, a thoughtful process, and the reach to find the right people wherever your business needs them.</p><a className="text-link" href="#contact">Talk to our team <ArrowRight size={16} /></a></div>
            <div className="expertise-panel">
              <div className="tab-list" role="tablist" aria-label="Talent disciplines">
                {(Object.keys(disciplines) as Array<keyof typeof disciplines>).map((tab) => <button key={tab} id={`tab-${tab.replaceAll(' ', '-')}`} className={activeTab === tab ? 'expertise-tab active' : 'expertise-tab'} role="tab" aria-selected={activeTab === tab} aria-controls="expertise-panel" onClick={() => setActiveTab(tab)}>{tab}<ArrowUpRight size={14} aria-hidden="true" /></button>)}
              </div>
              <div className="discipline-list" id="expertise-panel" role="tabpanel" aria-labelledby={`tab-${activeTab.replaceAll(' ', '-')}`}>
                {disciplines[activeTab].map((item) => <div className="discipline-item" key={item}><span className="discipline-check"><Check size={13} aria-hidden="true" /></span>{item}<ArrowUpRight className="discipline-arrow" size={15} aria-hidden="true" /></div>)}
              </div>
              <div className="panel-footnote">Focused expertise. A broader view of what comes next.</div>
            </div>
          </div>
        </div>
      </section>

      <section className="global-band" id="us-staffing">
        <div className="site-container global-grid">
          <div className="global-copy"><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> Cross-border capability</div><h2>Local insight.<br /><span>Global perspective.</span></h2><p>One trusted partner for talent across India and the United States. We align hiring approach, market context, and communication to the way your teams work.</p><a className="button button-gold" href="mailto:contact@elvarqon.com?subject=US%20staffing%20enquiry">Explore US staffing <ArrowRight size={17} /></a></div>
          <div className="global-map-card"><div className="map-label map-india"><span className="map-point" /> INDIA <small>Delivery hub</small></div><div className="map-label map-us"><span className="map-point" /> UNITED STATES <small>Staffing market</small></div><div className="connection-line"><span /><span /></div><div className="map-center"><Globe2 size={23} aria-hidden="true" /><span>Connected talent<br />across time zones</span></div><div className="map-foot">A seamless extension of your hiring team</div></div>
        </div>
      </section>

      <section className="section advantage-section" aria-labelledby="advantage-title">
        <div className="site-container">
          <div className="advantage-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> The Elvarqon advantage</div><h2 id="advantage-title">Built for cross-border<br /><span>hiring with confidence.</span></h2></div><p>Dedicated delivery that works across markets, time zones, and the standards your business expects.</p></div>
          <div className="advantage-grid">
            <article className="advantage-card"><span className="advantage-mark"><Globe2 size={20} /></span><span className="section-index">01 / GLOBAL DELIVERY</span><h3>Always within reach.</h3><p>24/7 global delivery connecting India sourcing capabilities with US client alignment.</p></article>
            <article className="advantage-card"><span className="advantage-mark"><Check size={20} /></span><span className="section-index">02 / QUALITY FIRST</span><h3>Screened with purpose.</h3><p>Multi-tier technical screening focused on capability, communication, and role fit.</p></article>
            <article className="advantage-card"><span className="advantage-mark"><ArrowUpRight size={20} /></span><span className="section-index">03 / RESPONSIBLE HIRING</span><h3>Compliance in focus.</h3><p>Clear process and attention to the compliance standards relevant to each engagement.</p></article>
          </div>
        </div>
      </section>

      <section className="section models-section" id="solutions">
        <div className="site-container">
          <div className="section-heading models-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> Flexible by design</div><h2>Staffing models that<br /><span>fit your goals.</span></h2></div><a className="text-link" href="mailto:contact@elvarqon.com?subject=Staffing%20models">Discuss your hiring needs <ArrowRight size={16} /></a></div>
          <div className="model-grid">{models.map((model, index) => <article className="model-card" key={model.title}><span className="model-number">0{index + 1}</span><div className="model-icon"><ArrowUpRight size={20} aria-hidden="true" /></div><h3>{model.title}</h3><p>{model.text}</p><a href="mailto:contact@elvarqon.com?subject=Staffing%20enquiry" aria-label={`Enquire about ${model.title}`}>Explore model <ArrowRight size={15} /></a></article>)}</div>
        </div>
      </section>

      <section className="approach-section" id="about">
        <div className="site-container approach-grid">
          <div><div className="eyebrow eyebrow-light"><span className="eyebrow-line" /> The Elvarqon approach</div><h2>Good hiring is<br />never just a <span>transaction.</span></h2></div>
          <div className="approach-content"><p>It is the start of something better. We take time to understand your business, bring clarity to the search, and stay close from first conversation to the right fit.</p><div className="approach-points"><div><span>01</span><strong>Listen with intent</strong><small>Understand the work, the team, and what success looks like.</small></div><div><span>02</span><strong>Search with focus</strong><small>Reach beyond the obvious to find genuinely relevant talent.</small></div><div><span>03</span><strong>Deliver with care</strong><small>Keep communication clear and the experience human.</small></div></div></div>
        </div>
      </section>

      <section className="leadership-section" id="leadership">
        <div className="site-container leadership-grid">
          <div className="leader-intro"><div className="eyebrow"><span className="eyebrow-line" /> Leadership spotlight</div><h2>Experience that<br /><span>understands the work.</span></h2><p>A leadership perspective shaped by the realities of hiring across technology, business, and international markets.</p></div>
          <article className="leader-card"><div className="leader-monogram" aria-hidden="true">LP</div><div className="leader-details"><span className="section-index">FOUNDER &amp; CEO</span><h3>Levin Prashanth</h3><p>More than eight years of leadership across IT recruitment, strategic staffing, and business development in India and the United States.</p><div className="leader-tags"><span>IT Recruitment</span><span>Strategic Staffing</span><span>Business Development</span></div><a className="text-link" href="mailto:contact@elvarqon.com?subject=Executive%20connect">Connect with leadership <ArrowUpRight size={15} /></a></div></article>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="site-container contact-grid">
          <div className="contact-copy"><div className="eyebrow"><span className="eyebrow-line" /> Start a conversation</div><h2>Let&apos;s find the<br /><span>right people.</span></h2><p>Tell us what you are building. We&apos;ll help you think through the talent you need to get there.</p><a className="contact-email" href="mailto:contact@elvarqon.com">contact@elvarqon.com <ArrowUpRight size={16} /></a><div className="candidate-callout"><span className="section-index">LOOKING FOR YOUR NEXT ROLE?</span><p>Share your CV directly with our team.</p><a href="mailto:contact@elvarqon.com?subject=Candidate%20CV%20Submission&body=Please%20attach%20your%20CV%20before%20sending.">Email your CV <ArrowUpRight size={14} /></a></div></div>
          <div className="contact-card inquiry-card"><span className="section-index">TALENT REQUEST</span><h3>Tell us who you need.</h3><p>Share a few details to start the conversation with our team.</p>
            <form className="inquiry-form" onSubmit={(event) => { event.preventDefault(); const fields = new FormData(event.currentTarget); const subject = encodeURIComponent(`Talent enquiry — ${fields.get('hiringType')}`); const body = encodeURIComponent(`Company email: ${fields.get('companyEmail')}\nHiring type: ${fields.get('hiringType')}\nTarget location: ${fields.get('targetLocation')}\nRole details: ${fields.get('roleDetails')}`); setRequestMailto(`mailto:contact@elvarqon.com?subject=${subject}&body=${body}`); }}>
              <div className="form-row"><label>Hiring type<select name="hiringType" defaultValue="" required><option value="" disabled>Select a hiring need</option><option>IT</option><option>Non-IT</option><option>US contract</option><option>RPO</option></select></label><label>Target location<select name="targetLocation" defaultValue="" required><option value="" disabled>Select a location</option><option>USA</option><option>India</option><option>Remote</option></select></label></div>
              <label>Company email<input name="companyEmail" type="email" autoComplete="email" placeholder="you@company.com" required /></label>
              <label>Role details<textarea name="roleDetails" rows={3} placeholder="Tell us about the role, skills, and timeline" required /></label>
              <button className="button button-gold" type="submit">Send talent request <ArrowRight size={17} /></button>
              {requestMailto ? <p className="form-note" role="status">Your request is ready. <a href={requestMailto}>Open your email draft to send it.</a></p> : <span className="form-note">Submit to prepare an email draft for your review.</span>}
            </form>
            <div className="contact-regions"><span><i /> India</span><span><i /> United States</span></div>
          </div>
        </div>
      </section>

      <footer className="site-footer"><div className="site-container footer-main"><a href="#home" className="brand footer-brand"><span className="brand-mark" aria-hidden="true"><span /><span /><span /></span><span className="brand-name">ELVARQON<span>TECHNOLOGIES</span></span></a><p>Talent is more than a role.<br />It is where impact begins.</p><div className="footer-links"><a href="#solutions">Solutions</a><a href="#expertise">Our expertise</a><a href="#us-staffing">US staffing</a><a href="#contact">Contact</a></div><a className="back-top" href="#home" aria-label="Back to top"><ArrowUpRight size={19} /></a></div><div className="site-container footer-bottom"><span>© {new Date().getFullYear()} Elvarqon Technologies Private Limited</span><span>India <i>·</i> United States</span><a href="mailto:contact@elvarqon.com">contact@elvarqon.com</a></div></footer>
    </main>
  )
}
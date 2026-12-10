import { useEffect, useState, type FormEvent } from 'react'
import { useLocation } from 'react-router-dom'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Bot, Check, ChevronDown, ChevronRight,
  Clock3, Code2, Mail, MessageCircle, MonitorSmartphone, MoveUpRight, PenTool,
  ShieldCheck, Sparkles, Workflow, Wrench,
} from 'lucide-react'
import Footer from '../components/Footer'
import { useJamie } from '../context/JamieContext'
import { useLanguage } from '../context/LanguageContext'
import type { TranslationSchema } from '../i18n/translations'
import { CONTACT_FORM_ENDPOINT } from '../config/integrations'
import DemoPreviewModal, { type ActiveDemo } from '../components/DemoPreviewModal'

function getServices(t: TranslationSchema) {
  return [
    {
      number: '01', icon: MonitorSmartphone, title: t.home.services.item1Title, subtitle: t.home.services.item1Subtitle,
      details: [[t.home.services.item1Detail1Title, t.home.services.item1Detail1], [t.home.services.item1Detail2Title, t.home.services.item1Detail2], [t.home.services.item1Detail3Title, t.home.services.item1Detail3]],
      result: t.home.services.item1Result, className: 'service-card--one',
    },
    {
      number: '02', icon: Bot, title: t.home.services.item2Title, subtitle: t.home.services.item2Subtitle,
      details: [[t.home.services.item2Detail1Title, t.home.services.item2Detail1], [t.home.services.item2Detail2Title, t.home.services.item2Detail2], [t.home.services.item2Detail3Title, t.home.services.item2Detail3]],
      result: t.home.services.item2Result, className: 'service-card--two',
    },
    {
      number: '03', icon: Workflow, title: t.home.services.item3Title, subtitle: t.home.services.item3Subtitle,
      details: [[t.home.services.item3Detail1Title, t.home.services.item3Detail1], [t.home.services.item3Detail2Title, t.home.services.item3Detail2], [t.home.services.item3Detail3Title, t.home.services.item3Detail3]],
      result: t.home.services.item3Result, className: 'service-card--three',
    },
  ]
}

function getQuestions(t: TranslationSchema) {
  return [
    { question: t.home.faq.question1, answer: t.home.faq.answer1 },
    { question: t.home.faq.question2, answer: t.home.faq.answer2 },
    { question: t.home.faq.question3, answer: t.home.faq.answer3 },
    { question: t.home.faq.question4, answer: t.home.faq.answer4 },
  ]
}

function SectionHeading({ eyebrow, title, copy, light = false }: { eyebrow: string; title: string; copy?: string; light?: boolean }) {
  return (
    <div className={`section-heading${light ? ' section-heading--light' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  )
}

type Service = ReturnType<typeof getServices>[number]

function ServiceCard({ service, resultLabel }: { service: Service; resultLabel: string }) {
  const Icon = service.icon
  return (
    <article className={`service-card ${service.className}`}>
      <div className="service-card__top"><span className="service-number">{service.number}</span><span className="service-icon"><Icon size={22} strokeWidth={1.7} /></span></div>
      <h3>{service.title}</h3>
      <p className="service-subtitle">{service.subtitle}</p>
      <div className="service-divider" />
      <ul className="service-details">{service.details.map(([title, detail]) => <li key={title}><Check size={15} /><span><strong>{title}</strong>{detail}</span></li>)}</ul>
      <p className="service-result"><Sparkles size={16} /><span><strong>{resultLabel}</strong> {service.result}</span></p>
    </article>
  )
}

function QuickContactForm() {
  const { t } = useLanguage()
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'preview' | 'error'>('idle')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return

    if (!CONTACT_FORM_ENDPOINT) {
      setStatus('preview')
      return
    }

    setStatus('sending')
    try {
      const formData = Object.fromEntries(new FormData(form))
      const response = await fetch(CONTACT_FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...formData,
          _subject: 'New website enquiry',
          _template: 'table',
          _captcha: 'false',
        }),
      })
      if (!response.ok) throw new Error(`Contact form request failed with status ${response.status}`)
      setStatus('sent')
      form.reset()
    } catch (error) {
      console.error('Contact form submission failed:', error)
      setStatus('error')
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>{t.form.name}<input name="name" autoComplete="name" placeholder={t.form.namePlaceholder} required /></label>
        <label>{t.form.email}<input name="email" type="email" autoComplete="email" placeholder={t.form.emailPlaceholder} required /></label>
      </div>
      <label>{t.form.service}
        <select name="service" defaultValue="" required>
          <option value="" disabled>{t.form.chooseService}</option>
          <option>{t.form.serviceWebsite}</option>
          <option>{t.form.serviceShop}</option>
          <option>{t.form.serviceJamie}</option>
          <option>{t.form.serviceAdmin}</option>
          <option>{t.form.serviceFull}</option>
        </select>
      </label>
      <label>{t.form.message} <span className="optional">{t.form.optional}</span><textarea name="message" rows={3} placeholder={t.form.messagePlaceholder} /></label>
      <label className="form-consent">
        <input name="privacyConsent" type="checkbox" value="yes" required />
        <span>{t.form.consentBefore} <a href="/adatkezeles">{t.form.consentLink}</a> {t.form.consentAfter}</span>
      </label>
      <div className="form-footer">
        <button className="button button--primary form-submit" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? t.form.sending : t.form.submit} <ArrowUpRight size={16} />
        </button>
        <span className="form-privacy"><ShieldCheck size={15} /> {t.form.privacyNote}</span>
      </div>
      {status === 'sent' && <p className="form-message form-message--success" role="status">{t.form.sent}</p>}
      {status === 'preview' && <p className="form-message" role="status">{t.form.preview}</p>}
      {status === 'error' && <p className="form-message form-message--error" role="alert">{t.form.error}</p>}
    </form>
  )
}

export default function HomePage() {
  const { openJamie } = useJamie()
  const { t } = useLanguage()
  const location = useLocation()
  const [openQuestion, setOpenQuestion] = useState<number | null>(0)
  const [activeDemo, setActiveDemo] = useState<ActiveDemo>(null)
  const services = getServices(t)
  const questions = getQuestions(t)

  useEffect(() => {
    if (location.hash) {
      window.setTimeout(() => document.getElementById(location.hash.slice(1))?.scrollIntoView(), 80)
    } else {
      window.scrollTo(0, 0)
    }
  }, [location.pathname, location.hash])

  return (
    <main id="top">
      <section className="hero">
        <div className="hero__wash" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow"><span className="eyebrow-mark" /> {t.home.hero.eyebrow}</span>
            <h1>{t.home.hero.titleStart} — <em>{t.home.hero.titleEmphasis}</em>{t.home.hero.titleEnd}</h1>
            <p className="hero-lead">{t.home.hero.lead}</p>
            <div className="hero-actions">
              <button className="button button--primary button--large" type="button" data-cal-namespace="15min" data-cal-link="agnes-nyeki-e9ev9d/15min" data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'>{t.home.hero.booking} <ArrowUpRight size={17} /></button>
              <button className="button button--text" type="button" onClick={openJamie}>{t.home.hero.jamie} <ArrowDown size={16} /></button>
            </div>
            <div className="hero-reassurance"><span><Check size={14} /> {t.home.hero.reassurance1}</span><span><Check size={14} /> {t.home.hero.reassurance2}</span><span><Check size={14} /> {t.home.hero.reassurance3}</span></div>
          </div>
          <div className="hero-visual" aria-label={t.home.hero.visualLabel}>
            <div className="hero-visual__orbit orbit-one" /><div className="hero-visual__orbit orbit-two" />
            <div className="hero-note"><span className="note-star">✳</span><span>{t.home.hero.note}<br /><strong>{t.home.hero.noteEmphasis}</strong></span></div>
            <div className="dashboard-card">
              <div className="dashboard-top"><span className="dashboard-brand"><span className="mini-mark"><img src="/assets/brand/logo-dark-letteronly-transparent.png" className="mini-logo" alt={t.home.hero.dashboardAlt} /></span> {t.home.hero.dashboardBrand}</span><span className="dashboard-menu">•••</span></div>
              <div className="dashboard-welcome"><div><span className="dashboard-kicker">{t.home.hero.businessTogether}</span><h3>{t.home.hero.goodMorning} <span>☀</span></h3></div><div className="avatar-placeholder">Á</div></div>
              <div className="dashboard-row"><div className="dashboard-icon dashboard-icon--rose"><MessageCircle size={18} /></div><div><strong>{t.home.hero.clientMessages}</strong><small>{t.home.hero.jamieReplied}</small></div><span className="dashboard-check"><Check size={14} /></span></div>
              <div className="dashboard-row"><div className="dashboard-icon dashboard-icon--peach"><Workflow size={18} /></div><div><strong>{t.home.hero.adminDone}</strong><small>{t.home.hero.invoicesAndTasks}</small></div><span className="dashboard-check"><Check size={14} /></span></div>
              <div className="focus-card"><span className="focus-icon"><Sparkles size={16} /></span><span><small>{t.home.hero.todayFocus}</small><strong>{t.home.hero.doWhatYouLove}</strong></span><ArrowUpRight size={15} /></div>
            </div>
            <div className="floating-badge"><span className="badge-check"><Check size={13} /></span><span><strong>{t.home.hero.backgroundOkay}</strong><small>{t.home.hero.focusOnEssentials}</small></span></div>
            <div className="hero-signature">{t.home.hero.signature}</div>
          </div>
        </div>
        <a className="hero-scroll" href="#ismeros"><span>{t.home.hero.scroll}</span><ArrowDown size={14} /></a>
      </section>

      <section className="problem-section section-pad" id="ismeros">
        <div className="container">
          <SectionHeading eyebrow={t.home.problem.eyebrow} title={t.home.problem.title} />
          <div className="problem-grid">
            <article className="problem-card"><span className="problem-index">01 / {t.home.problem.day}</span><div className="problem-icon"><Clock3 size={21} /></div><h3>{t.home.problem.dayTitle}</h3><p>{t.home.problem.dayCopy}</p></article>
            <article className="problem-card"><span className="problem-index">02 / {t.home.problem.online}</span><div className="problem-icon"><MonitorSmartphone size={21} /></div><h3>{t.home.problem.onlineTitle}</h3><p>{t.home.problem.onlineCopy}</p></article>
            <article className="problem-card"><span className="problem-index">03 / {t.home.problem.attention}</span><div className="problem-icon"><MessageCircle size={21} /></div><h3>{t.home.problem.attentionTitle}</h3><p>{t.home.problem.attentionCopy}</p></article>
          </div>
          <div className="problem-footer"><span className="problem-footer__line" /><p>{t.home.problem.footer}</p><span className="problem-footer__line" /></div>
        </div>
      </section>

      <section className="services-section section-pad" id="szolgaltatasok">
        <div className="container">
          <SectionHeading eyebrow={t.home.services.eyebrow} title={t.home.services.title} copy={t.home.services.copy} />
          <div className="services-grid">{services.map((service) => <ServiceCard key={service.number} service={service} resultLabel={t.home.services.resultLabel} />)}</div>
          <div className="services-bottom"><span>{t.home.services.startSmall}</span><button className="text-link" type="button" data-cal-namespace="15min" data-cal-link="agnes-nyeki-e9ev9d/15min" data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'>{t.home.services.discussNeeds} <ArrowRight size={16} /></button></div>
        </div>
      </section>

      <section className="demo-section section-pad" id="jamie-demo">
        <div className="demo-glow" />
        <div className="container demo-container">
          <SectionHeading eyebrow={t.home.demo.eyebrow} title={t.home.demo.title} copy={t.home.demo.copy} light />
          <div className="demo-content">
            <article className="demo-chat-card">
              <div className="demo-card-label"><span className="demo-online" /> {t.home.demo.assistantLabel}</div>
              <div className="demo-chat-ui">
                <div className="demo-chat-head"><div className="demo-avatar">J</div><div><strong>{t.home.demo.jamieName}</strong><small>{t.home.demo.jamieSubtitle}</small></div><span className="demo-online" /></div>
                <div className="demo-message">{t.home.demo.sampleHello}</div>
                <div className="demo-message demo-message--reply">{t.home.demo.sampleQuestion}</div>
                <div className="demo-message">{t.home.demo.sampleAnswer}</div>
                <div className="demo-chat-input"><span>{t.home.demo.questionPlaceholder}</span><span className="demo-send"><ArrowUpRight size={15} /></span></div>
              </div>
              <div className="demo-chat-foot"><ShieldCheck size={15} /> {t.home.demo.trust}</div>
            </article>
            <div className="demo-copy">
              <span className="demo-number">{t.home.demo.tryLabel}</span>
              <h3>{t.home.demo.askJamie}</h3>
              <p>{t.home.demo.askJamieCopy}</p>
              <button className="button button--light" type="button" onClick={openJamie}>{t.home.demo.openChat} <MessageCircle size={16} /></button>
            </div>
          </div>
          <div className="demo-projects">
            <div className="demo-projects__intro"><span className="demo-number">{t.home.demo.projectsLabel}</span><h3>{t.home.demo.projectsTitle}</h3><p>{t.home.demo.projectsCopy}</p></div>
            <button className="project-card project-card--note" type="button" onClick={() => setActiveDemo('saas')}>
              <div className="project-art project-art--notes"><div className="notes-window"><div className="notes-top"><span /><span /><span /></div><div className="notes-title">{t.home.demo.noteTitle}<br /><em>{t.home.demo.noteEmphasis}</em></div><div className="notes-lines"><i /><i /><i /></div><div className="notes-stamp">NG</div></div><span className="project-chip"><Code2 size={13} /> {t.home.demo.saasChip}</span></div>
              <div className="project-card__copy"><div><h4>{t.home.demo.saasCardTitle}</h4><p>{t.home.demo.saasCardCopy}</p></div><span className="project-arrow"><MoveUpRight size={17} /></span></div>
            </button>
            <button className="project-card project-card--booking" type="button" onClick={() => setActiveDemo('studio')}>
              <div className="project-art project-art--booking"><div className="mini-site"><span className="mini-site__brand">{t.home.demo.studioBrand} <i>{t.home.demo.studioName}</i></span><div className="mini-site__title">{t.home.demo.studioTitle}</div><span className="mini-site__button">{t.home.demo.studioBooking} <ChevronRight size={12} /></span><div className="mini-site__orb" /></div><span className="project-chip"><PenTool size={13} /> {t.home.demo.webAiChip}</span></div>
              <div className="project-card__copy"><div><h4>{t.home.demo.studioCardTitle}</h4><p>{t.home.demo.studioCardCopy}</p></div><span className="project-arrow"><MoveUpRight size={17} /></span></div>
            </button>
          </div>
          <p className="demo-disclaimer">{t.home.demo.disclaimer}</p>
        </div>
      </section>

      <section className="process-section section-pad">
        <div className="container process-layout">
          <div className="process-intro"><SectionHeading eyebrow={t.home.process.eyebrow} title={t.home.process.title} /><button className="button button--outline" type="button" data-cal-namespace="15min" data-cal-link="agnes-nyeki-e9ev9d/15min" data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'>{t.home.process.cta} <ArrowUpRight size={16} /></button></div>
          <div className="process-steps">
            <article className="process-step"><span className="step-number">01</span><div><h3>{t.home.process.step1Title}</h3><p>{t.home.process.step1Copy}</p></div><span className="step-icon"><MessageCircle size={18} /></span></article>
            <article className="process-step"><span className="step-number">02</span><div><h3>{t.home.process.step2Title}</h3><p>{t.home.process.step2Copy}</p></div><span className="step-icon"><PenTool size={18} /></span></article>
            <article className="process-step"><span className="step-number">03</span><div><h3>{t.home.process.step3Title}</h3><p>{t.home.process.step3Copy}</p></div><span className="step-icon"><Sparkles size={18} /></span></article>
          </div>
        </div>
      </section>

      <section className="about-section section-pad" id="rolam">
        <div className="container about-grid">
          <div className="about-visual">
            <div className="about-frame"><img src="/assets/profile/profil_alap.png" alt={t.home.about.imageAlt} className="about-image" /><span className="about-spark about-spark--one">✳</span><span className="about-spark about-spark--two">✳</span><div className="about-caption"><span>Nyéki Ágnes</span><small>{t.home.about.caption}</small></div></div>
          </div>
          <div className="about-copy">
            <span className="eyebrow">{t.home.about.eyebrow}</span>
            <h2>{t.home.about.title}</h2>
            <p className="about-greeting">{t.home.about.greeting}</p>
            <p>{t.home.about.paragraph1}</p>
            <p>{t.home.about.paragraph2}</p>
            <p>{t.home.about.paragraph3}</p>
            <div className="about-proof"><span><Code2 size={17} /> {t.home.about.proof1}</span><span><Wrench size={17} /> {t.home.about.proof2}</span><span><ShieldCheck size={17} /> {t.home.about.proof3}</span></div>
            <button className="text-link" type="button" data-cal-namespace="15min" data-cal-link="agnes-nyeki-e9ev9d/15min" data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'>{t.home.about.cta} <ArrowRight size={16} /></button>
          </div>
        </div>
      </section>

      <section className="faq-section section-pad" id="gyik">
        <div className="container faq-layout">
          <div className="faq-intro"><span className="eyebrow">{t.home.faq.eyebrow}</span><h2>{t.home.faq.title}</h2><p>{t.home.faq.copy}</p><button className="text-link" type="button" data-cal-namespace="15min" data-cal-link="agnes-nyeki-e9ev9d/15min" data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'>{t.home.faq.cta} <ArrowRight size={16} /></button></div>
          <div className="faq-list">{questions.map((item, index) => <article className={`faq-item${openQuestion === index ? ' faq-item--open' : ''}`} key={item.question}>
            <button className="faq-question" type="button" aria-expanded={openQuestion === index} onClick={() => setOpenQuestion(openQuestion === index ? null : index)}><span><i>0{index + 1}</i>{item.question}</span><ChevronDown size={19} /></button>
            {openQuestion === index && <div className="faq-answer"><p>{item.answer}</p></div>}
          </article>)}</div>
        </div>
      </section>

      <section className="contact-section section-pad" id="kapcsolat">
        <div className="contact-wash" />
        <div className="container contact-layout">
          <div className="contact-copy">
            <span className="eyebrow"><span className="eyebrow-mark" /> {t.home.contact.eyebrow}</span>
            <h2>{t.home.contact.titleStart} <em>{t.home.contact.titleEmphasis}</em></h2>
            <p>{t.home.contact.copy}</p>
            <button className="button button--primary button--large" type="button" data-cal-namespace="15min" data-cal-link="agnes-nyeki-e9ev9d/15min" data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'>{t.home.contact.booking} <ArrowUpRight size={17} /></button>
            <div className="contact-trust"><span><ShieldCheck size={17} /> {t.home.contact.trust1}</span><span><Clock3 size={17} /> {t.home.contact.trust2}</span></div>
            <div className="contact-direct"><span className="contact-direct__icon"><Mail size={17} /></span><span><small>{t.home.contact.ratherWrite}</small><strong>{t.home.contact.formPrompt}</strong></span></div>
          </div>
          <div className="contact-form-wrap"><div className="form-heading"><span className="form-kicker">{t.home.contact.formEyebrow}</span><h3>{t.home.contact.formTitle}</h3><p>{t.home.contact.formCopy}</p></div><QuickContactForm /></div>
        </div>
      </section>
      <DemoPreviewModal activeDemo={activeDemo} onClose={() => setActiveDemo(null)} />
      <Footer />
    </main>
  )
}

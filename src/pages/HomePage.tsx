import { useEffect, useState, type FormEvent } from 'react'
import { useLocation } from 'react-router-dom'
import {
  ArrowDown, ArrowRight, ArrowUpRight, Bot, Check, ChevronDown, ChevronRight,
  Clock3, Code2, Mail, MessageCircle, MonitorSmartphone, MoveUpRight, PenTool,
  ShieldCheck, Sparkles, Workflow, Wrench,
} from 'lucide-react'
import Footer from '../components/Footer'
import { useJamie } from '../context/JamieContext'
import { CONTACT_FORM_ENDPOINT } from '../config/integrations'
import DemoPreviewModal, { type ActiveDemo } from '../components/DemoPreviewModal'

const services = [
  {
    number: '01',
    icon: MonitorSmartphone,
    title: 'Weboldalak és webshopok',
    subtitle: 'Megoldás az ötlettől az indulásig',
    details: [
      ['Egyedi weblapok és landing oldalak', 'Áttekinthető, mobilbarát oldalak, amelyek érthetően mutatják meg, mit kínálsz.'],
      ['Webshopok kivitelezése', 'Könnyen kezelhető rendelési folyamatok és letisztult termékoldalak.'],
      ['Átadás utáni segítség', 'Nem hagylak magadra a kész oldallal. Hosszú távú támogatást és karbantartást is vállalok, hogy mindig működjön a rendszer.'],
    ],
    result: 'Egy rendben tartott, profi webes felület, amivel nem kell naponta foglalkoznod.',
    className: 'service-card--one',
  },
  {
    number: '02',
    icon: Bot,
    title: 'Jamie, a segítő asszisztens',
    subtitle: 'Kérdésekre válaszol, akár a nap végeztével is',
    details: [
      ['A te tudásodra épül', 'Jamie a szolgáltatásaidból, áraiddal és folyamatokból tanul, nem ad általános sablonválaszokat.'],
      ['Segít az érdeklődőknek', 'Megválaszolja a gyakori kérdéseket, eligazít, és továbbirányít az időpontfoglalás vagy az ajánlatkérés felé.'],
      ['Belső tudástár', 'A dokumentációidat is rendezheted és gyorsan kereshetővé teheted.'],
    ],
    result: 'Kevesebb visszatérő kérdés, gyorsabb válasz és kevesebb félbeszakított munka.',
    className: 'service-card--two',
  },
  {
    number: '03',
    icon: Workflow,
    title: 'Levelezés, számlázás és napi admin',
    subtitle: 'Rendet teszek a kis, de időrabló feladatokban',
    details: [
      ['Beérkező levelek rendezése', 'Sablonokat készítek, átnézem az üzeneteket, és felveszem a fonalat ott, ahol felszabadíthatlak.'],
      ['Számlázási segítség', 'Segítek a számlák és teljesítések nyomon követésében, valamint a könyvelőnek szükséges anyagok előkészítésében.'],
      ['Működő mindennapi rend', 'Átveszem az ismétlődő feladatokat, amelyek fontosak, de nem igénylik mindig a saját döntésedet.'],
    ],
    result: 'Néhány órával kevesebb admin — tisztább napok és több fókusz.',
    className: 'service-card--three',
  },
]

const questions = [
  {
    question: 'Csak akkor kereshetlek, ha mindent egyszerre szeretnék kiszervezni?',
    answer: 'Egyáltalán nem. Kezdhetünk egyetlen weboldallal, Jamie hozzáadásával vagy néhány havi adminórával is. Utóbb bármikor bővíthetjük az együttműködést.',
  },
  {
    question: 'Nem túl bonyolult vagy drága ilyen asszisztens egy kisebb vállalkozásnak?',
    answer: 'Nem kell érted lenned a technológiához. Elég, ha megmutatod a meglévő anyagaidat vagy elmondod a gyakori kérdéseket. Én felépítem, betanítom és tesztelni szoktam, mielőtt átadom.',
  },
  {
    question: 'Mi történik a weboldalam készrehozása után?',
    answer: 'Ha szeretnéd, továbbra is segítek: frissítem a tartalmat, hozzáadom az új ajánlatokat, és javítok, ha valami nem működik. Nem maradsz egyedül a technikai részletekkel.',
  },
  {
    question: 'Hogyan adjuk át biztonságosan a levelezést vagy a számlázást?',
    answer: 'Csak a szükséges hozzáféréseket használjuk. Előre tisztázunk szerepeket, jogosultságokat és titoktartási szabályokat. Te mindig látod, mi történik, és a végső döntés nálad marad.',
  },
]

function SectionHeading({ eyebrow, title, copy, light = false }: { eyebrow: string; title: string; copy?: string; light?: boolean }) {
  return (
    <div className={`section-heading${light ? ' section-heading--light' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  )
}

function ServiceCard({ service }: { service: (typeof services)[number] }) {
  const Icon = service.icon
  return (
    <article className={`service-card ${service.className}`}>
      <div className="service-card__top"><span className="service-number">{service.number}</span><span className="service-icon"><Icon size={22} strokeWidth={1.7} /></span></div>
      <h3>{service.title}</h3>
      <p className="service-subtitle">{service.subtitle}</p>
      <div className="service-divider" />
      <ul className="service-details">{service.details.map(([title, detail]) => <li key={title}><Check size={15} /><span><strong>{title}</strong>{detail}</span></li>)}</ul>
      <p className="service-result"><Sparkles size={16} /><span><strong>Az eredmény:</strong> {service.result}</span></p>
    </article>
  )
}

function QuickContactForm() {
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
      const response = await fetch(CONTACT_FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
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
        <label>Név<input name="name" autoComplete="name" placeholder="Hogy szólíthatlak?" required /></label>
        <label>E-mail címed<input name="email" type="email" autoComplete="email" placeholder="nev@email.hu" required /></label>
      </div>
      <label>Miben segíthetek most a legtöbbet?
        <select name="service" defaultValue="" required>
          <option value="" disabled>Válassz egy témát</option>
          <option>Új weboldal / landing oldal</option>
          <option>Webshop</option>
          <option>Segítő asszisztens (Jamie)</option>
          <option>Levelezés, számlázás, admin</option>
          <option>Komplett háttértámogatás</option>
        </select>
      </label>
      <label>Rövid üzenet <span className="optional">(opcionális)</span><textarea name="message" rows={3} placeholder="Pár mondat is elég ahhoz, hogy képbe kerüljak…" /></label>
      <label className="form-consent">
        <input name="privacyConsent" type="checkbox" value="yes" required />
        <span>Elfogadom az <a href="/adatkezeles">adatkezelési tájékoztatót</a>, és hozzájárulok az üzenet megválaszolásához szükséges adatok kezeléséhez.</span>
      </label>
      <div className="form-footer">
        <button className="button button--primary form-submit" type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Küldés…' : 'Üzenet küldése'} <ArrowUpRight size={16} />
        </button>
        <span className="form-privacy"><ShieldCheck size={15} /> Az adataidat bizalmasan kezelem.</span>
      </div>
      {status === 'sent' && <p className="form-message form-message--success" role="status">Köszönöm, megérkezett az üzeneted! Hamarosan felveszem veled a kapcsolatot.</p>}
      {status === 'preview' && <p className="form-message" role="status">Az űrlap beküldése még nincs élesítve. Az üzeneted nem került elküldésre — a kapcsolatfelvételhez kérlek, foglalj konzultációt.</p>}
      {status === 'error' && <p className="form-message form-message--error" role="alert">Most nem sikerült elküldeni az üzenetet. Kérlek, próbáld újra később.</p>}
    </form>
  )
}

export default function HomePage() {
  const { openJamie } = useJamie()
  const location = useLocation()
  const [openQuestion, setOpenQuestion] = useState<number | null>(0)
  const [activeDemo, setActiveDemo] = useState<ActiveDemo>(null)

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
            <span className="eyebrow"><span className="eyebrow-mark" /> Webfejlesztés, támogatás és működő megoldások</span>
            <h1>Te építed a vállalkozásod – <em>én leveszem a válladról</em>, ami elviszi az idődet.</h1>
            <p className="hero-lead">Weboldal, webshop, ügyfélkommunikáció és napi adminisztráció egy helyen. Segítek rendbe hozni és működtetni a háttérben, hogy végre a fontos dolgokra tudj koncentrálni.</p>
            <div className="hero-actions">
              <button className="button button--primary button--large" type="button" data-cal-namespace="15min" data-cal-link="agnes-nyeki-e9ev9d/15min" data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'>Beszéljük meg 15 percben <ArrowUpRight size={17} /></button>
              <button className="button button--text" type="button" onClick={openJamie}>Nézd meg, hogyan segít Jamie <ArrowDown size={16} /></button>
            </div>
            <div className="hero-reassurance"><span><Check size={14} /> Egyszerű, kötelezettségmentes beszélgetés</span><span><Check size={14} /> Nincs technikai zsargon</span><span><Check size={14} /> Rád szabott megoldás</span></div>
          </div>
          <div className="hero-visual" aria-label="Digitális munkafolyamat előnézete">
            <div className="hero-visual__orbit orbit-one" /><div className="hero-visual__orbit orbit-two" />
            <div className="hero-note"><span className="note-star">✳</span><span>Kevesebb káosz.<br /><strong>Több fókusz.</strong></span></div>
            <div className="dashboard-card">
              <div className="dashboard-top"><span className="dashboard-brand"><span className="mini-mark"><img src="/assets/brand/logo-dark-letteronly-transparent.png" className="mini-logo" alt="Nyéki Ági" /></span> Nyéki Ági · a hátországod</span><span className="dashboard-menu">•••</span></div>
              <div className="dashboard-welcome"><div><span className="dashboard-kicker">A vállalkozásod, egyben</span><h3>Jó reggelt! <span>☀</span></h3></div><div className="avatar-placeholder">Á</div></div>
              <div className="dashboard-row"><div className="dashboard-icon dashboard-icon--rose"><MessageCircle size={18} /></div><div><strong>Ügyfélüzenetek érkeztek?</strong><small>Jamie már válaszolt!</small></div><span className="dashboard-check"><Check size={14} /></span></div>
              <div className="dashboard-row"><div className="dashboard-icon dashboard-icon--peach"><Workflow size={18} /></div><div><strong>Heti admin rendezve</strong><small>Számlák és teendők</small></div><span className="dashboard-check"><Check size={14} /></span></div>
              <div className="focus-card"><span className="focus-icon"><Sparkles size={16} /></span><span><small>A mai fókuszod</small><strong>Azt csinálni, amit szeretsz.</strong></span><ArrowUpRight size={15} /></div>
            </div>
            <div className="floating-badge"><span className="badge-check"><Check size={13} /></span><span><strong>Háttérben minden rendben</strong><small>Te csak a lényegre figyelj</small></span></div>
            <div className="hero-signature">könnyebb működés</div>
          </div>
        </div>
        <a className="hero-scroll" href="#ismeros"><span>Görgess tovább</span><ArrowDown size={14} /></a>
      </section>

      <section className="problem-section section-pad" id="ismeros">
        <div className="container">
          <SectionHeading eyebrow="Ismerős helyzet?" title="Nő a vállalkozásod, de egyre nehezebb lépést tartani a teendőkkel?" />
          <div className="problem-grid">
            <article className="problem-card"><span className="problem-index">01 / A napod</span><div className="problem-icon"><Clock3 size={21} /></div><h3>Egyszerre sok mindent csinálsz</h3><p>A könyvelő várja a számlákat, az ügyfelek a válaszokat, a vállalkozás érdemi munkát vár, a családod meg téged. Melyik ujjadba harapsz?</p></article>
            <article className="problem-card"><span className="problem-index">02 / Az online tér</span><div className="problem-icon"><MonitorSmartphone size={21} /></div><h3>Az oldalad nem tart lépést veled</h3><p>A weboldalad vagy webshopod működik, de frissíteni kellene. Amikor végre ráérnél, egy másik ügyfél vagy feladat kerül elő. Ráadásul a hideg is ráz az egésztől. </p></article>
            <article className="problem-card"><span className="problem-index">03 / A figyelmed</span><div className="problem-icon"><MessageCircle size={21} /></div><h3>Folyton kérdések érkeznek</h3><p>Ugyanazokra a kérdésekre válaszolsz újra és újra. Vagy megszakítják a munkádat, vagy később válaszolsz, és az érdeklődés elillan, a vevő megveszi máshol...</p></article>
          </div>
          <div className="problem-footer"><span className="problem-footer__line" /><p>Nem kell mindent egyedül megoldanod.</p><span className="problem-footer__line" /></div>
        </div>
      </section>

      <section className="services-section section-pad" id="szolgaltatasok">
        <div className="container">
          <SectionHeading eyebrow="Amiben segíthetek" title="A technikai és napi teendők rendezve, egy kézből" copy="Nem kell öt különböző szakembert koordinálnod. Beszéljük meg, mi rabolja most a legtöbb időt, és azt vesszük kézbe először." />
          <div className="services-grid">{services.map((service) => <ServiceCard key={service.number} service={service} />)}</div>
          <div className="services-bottom"><span>Elég egy dologgal kezdenünk.</span><button className="text-link" type="button" data-cal-namespace="15min" data-cal-link="agnes-nyeki-e9ev9d/15min" data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'>Beszéljük át, mire van szükséged <ArrowRight size={16} /></button></div>
        </div>
      </section>

      <section className="demo-section section-pad" id="jamie-demo">
        <div className="demo-glow" />
        <div className="container demo-container">
          <SectionHeading eyebrow="Próbáld ki nyugodtan" title="Nézd meg, hogyan működhet ez a gyakorlatban!" copy="Nem kell elolvasnod hosszú leírásokat. Próbáld ki az asszisztenst, és tedd fel neki ugyanazt, amit a saját ügyfeleid kérdezhetnek." light />
          <div className="demo-content">
            <article className="demo-chat-card">
              <div className="demo-card-label"><span className="demo-online" /> SEGÍTŐ ASSZISZTENS · PRÓBA</div>
              <div className="demo-chat-ui">
                <div className="demo-chat-head"><div className="demo-avatar">J</div><div><strong>Jamie</strong><small>Ági asszisztense</small></div><span className="demo-online" /></div>
                <div className="demo-message">Szia! Miben segíthetek ma? ✨</div>
                <div className="demo-message demo-message--reply">Hogyan segít egy AI asszisztens a vállalkozásomban?</div>
                <div className="demo-message">Jamie a te szolgáltatásaid alapján válaszol a gyakori kérdésekre — még akkor is, amikor te épp a saját munkádra figyelsz.</div>
                <div className="demo-chat-input"><span>Kérdezz bátran…</span><span className="demo-send"><ArrowUpRight size={15} /></span></div>
              </div>
              <div className="demo-chat-foot"><ShieldCheck size={15} /> Személyre szabott tudás. Elérhető éjjel-nappal.</div>
            </article>
            <div className="demo-copy">
              <span className="demo-number">01 — PRÓBÁLD KI</span>
              <h3>Kérdezd Jamiet, tedd próbára!</h3>
              <p>A jobb alsó sarokban találod Jamie chatablakát. Kérdezz tőle a szolgáltatásokról, a folyamatokról, vagy arról, hogyan segíthetne a saját vállalkozásodban. Célja, hogy érthetően válaszoljon, és ne kelljen mindent Neked elmondanod újra és újra.</p>
              <button className="button button--light" type="button" onClick={openJamie}>Chat megnyitása most <MessageCircle size={16} /></button>
            </div>
          </div>
          <div className="demo-projects">
            <div className="demo-projects__intro"><span className="demo-number">02 — MŰKÖDŐ RENDSZEREK</span><h3>Digitális megoldások, működés közben.</h3><p>Kattints a kártyákra, és nézd meg, milyen lehetőségeket rejt egy jól felépített rendszer.</p></div>
            <button className="project-card project-card--note" type="button" onClick={() => setActiveDemo('saas')}>
              <div className="project-art project-art--notes"><div className="notes-window"><div className="notes-top"><span /><span /><span /></div><div className="notes-title">A gondolatból<br /><em>rendszer lesz.</em></div><div className="notes-lines"><i /><i /><i /></div><div className="notes-stamp">NG</div></div><span className="project-chip"><Code2 size={13} /> SAAS · KONCEPCIÓ</span></div>
              <div className="project-card__copy"><div><h4>Ötletből működő webalkalmazás</h4><p>Egyedi webalkalmazás és gamifikált rendszerfejlesztés — saját SaaS architektúra.</p></div><span className="project-arrow"><MoveUpRight size={17} /></span></div>
            </button>
            <button className="project-card project-card--booking" type="button" onClick={() => setActiveDemo('studio')}>
              <div className="project-art project-art--booking"><div className="mini-site"><span className="mini-site__brand">studio <i>alma</i></span><div className="mini-site__title">A te következő<br />jó döntésed.</div><span className="mini-site__button">Foglalj egy időpontot <ChevronRight size={12} /></span><div className="mini-site__orb" /></div><span className="project-chip"><PenTool size={13} /> WEB · AI</span></div>
              <div className="project-card__copy"><div><h4>Ügyfeleket fogadó digitális tér</h4><p>Szolgáltatói landing oldal időpontfoglalóval és AI előszűrővel — koncepciódemó.</p></div><span className="project-arrow"><MoveUpRight size={17} /></span></div>
            </button>
          </div>
          <p className="demo-disclaimer">A kártyák koncepció-demókat mutatnak, nem ügyfélreferenciák.</p>
        </div>
      </section>

      <section className="process-section section-pad">
        <div className="container process-layout">
          <div className="process-intro"><SectionHeading eyebrow="Egyszerűen, átláthatóan" title="Nincsenek bonyolult körök – így kezdjük el" /><button className="button button--outline" type="button" data-cal-namespace="15min" data-cal-link="agnes-nyeki-e9ev9d/15min" data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'>Először beszéljünk <ArrowUpRight size={16} /></button></div>
          <div className="process-steps">
            <article className="process-step"><span className="step-number">01</span><div><h3>15 perc, hogy tisztán lássuk a helyzetet</h3><p>Elmeséled, hol akadsz el: az oldal, az adminisztráció vagy a folyamatos kérdések okozzák-e a legtöbb munkát.</p></div><span className="step-icon"><MessageCircle size={18} /></span></article>
            <article className="process-step"><span className="step-number">02</span><div><h3>Kapsz egy egyszerű, konkrét javaslatot</h3><p>Nem hosszú előadást hallasz. Megbeszéljük, mit oldjunk meg, mennyi ideig tartana, és mennyibe kerülne – rejtett extra feladatok nélkül.</p></div><span className="step-icon"><PenTool size={18} /></span></article>
            <article className="process-step"><span className="step-number">03</span><div><h3>Én elvégzem, te pedig visszakapsz az időből</h3><p>Felépítem és rendezem a megállapodott részt, te pedig arra koncentrálhatsz, amiben valóban te vagy a legjobb.</p></div><span className="step-icon"><Sparkles size={18} /></span></article>
          </div>
        </div>
      </section>

      <section className="about-section section-pad" id="rolam">
        <div className="container about-grid">
          <div className="about-visual">
            <div className="about-frame"><img src="/assets/profile/profil_alap.png" alt="Nyéki Ágnes szemből, business öltözékben." className="about-image" /><span className="about-spark about-spark--one">✳</span><span className="about-spark about-spark--two">✳</span><div className="about-caption"><span>Nyéki Ágnes</span><small>Rendszerépítés · Automatizáció · Támogatás</small></div></div>
          </div>
          <div className="about-copy">
            <span className="eyebrow">A rendszerek mögött egy ember van</span>
            <h2>Miért pont én?</h2>
            <p className="about-greeting">Szia, Ági vagyok.</p>
            <p>Nem csak kóddal dolgozom, vállalkozások működését teszem könnyebbé. Korábban nemzetközi nagyvállalati környezetben dolgoztam, ma modern webes technológiákkal és automatizálással segítek cégeknek, vállalkozóknak.</p>
            <p>Tudom, milyen érzés, amikor a munka és a magánélet egyszerre kér figyelmet. Négy gyerek mellett nagy gyakorlatot szereztem a rendszerekkel. Olyan megoldást építek, ami leveszi a válladról a visszatérő teendőket.</p>
            <p>Nem sablonokat erőltetek rád. Először meghallgatom, hol akad el a működés, utána egyszerűen és érthetően javaslok továbblépést.</p>
            <div className="about-proof"><span><Code2 size={17} /> Fejlesztői szemlélet</span><span><Wrench size={17} /> Gyakorlatias megoldások</span><span><ShieldCheck size={17} /> Bizalmi együttműködés</span></div>
            <button className="text-link" type="button" data-cal-namespace="15min" data-cal-link="agnes-nyeki-e9ev9d/15min" data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'>Ismerjük meg egymást <ArrowRight size={16} /></button>
          </div>
        </div>
      </section>

      <section className="faq-section section-pad" id="gyik">
        <div className="container faq-layout">
          <div className="faq-intro"><span className="eyebrow">Jó kérdés</span><h2>Amit elsőként tudni szeretnél.</h2><p>Ha maradt benned kérdés, egy rövid beszélgetésben szívesen válaszolok.</p><button className="text-link" type="button" data-cal-namespace="15min" data-cal-link="agnes-nyeki-e9ev9d/15min" data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'>Kérdezz személyesen <ArrowRight size={16} /></button></div>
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
            <span className="eyebrow"><span className="eyebrow-mark" /> Itt kezdődik a könnyebb működés</span>
            <h2>Készen állsz arra, hogy <em>egy kicsit könnyebb legyen?</em></h2>
            <p>Beszéljük meg röviden, hol lenne a legnagyobb segítség. A 15 perces beszélgetés nem kötelez semmire.</p>
            <button className="button button--primary button--large" type="button" data-cal-namespace="15min" data-cal-link="agnes-nyeki-e9ev9d/15min" data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'>Kérjünk egy időpontot <ArrowUpRight size={17} /></button>
            <div className="contact-trust"><span><ShieldCheck size={17} /> Bizalmas beszélgetés</span><span><Clock3 size={17} /> Csak 15 perc</span></div>
            <div className="contact-direct"><span className="contact-direct__icon"><Mail size={17} /></span><span><small>Inkább írnál?</small><strong>Töltsd ki a rövid űrlapot, és jelentkezem.</strong></span></div>
          </div>
          <div className="contact-form-wrap"><div className="form-heading"><span className="form-kicker">ÍRJ NEKEM</span><h3>Miben segíthetek?</h3><p>Nem kell kész tervvel érkezned — pár mondat is elég.</p></div><QuickContactForm /></div>
        </div>
      </section>
      <DemoPreviewModal activeDemo={activeDemo} onClose={() => setActiveDemo(null)} />
      <Footer />
    </main>
  )
}

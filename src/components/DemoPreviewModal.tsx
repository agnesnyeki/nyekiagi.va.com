import { useEffect, useRef, useState } from 'react'
import { Check, RotateCcw, X } from 'lucide-react'

export type ActiveDemo = 'saas' | 'studio' | null

interface DemoPreviewModalProps {
  activeDemo: ActiveDemo
  onClose: () => void
}

const saasQuestion = 'Mi a legfontosabb különbség egy sablonoldal és egy egyedi rendszer között?'
const saasAnswer = 'Az egyedi rendszer a te folyamataidhoz alkalmazkodik, automatizálja az ismétlődő köröket, és együtt növekszik a vállalkozásoddal.'

function SaasPreview() {
  const [isFlipped, setIsFlipped] = useState(false)
  const [xp, setXp] = useState(40)
  const [completed, setCompleted] = useState(false)

  const completeCard = () => {
    setCompleted(true)
    setXp(65)
  }

  const practiceCard = () => {
    setCompleted(false)
    setXp(40)
    setIsFlipped(false)
  }

  return (
    <div className="demo-preview-layout">
      <div className="demo-preview-main">
        <span className="demo-preview-kicker">NOTEGOAT / MEMOGOAT · TANULÁSI DEMÓ</span>
        <h3>Megtanulod egyszer. Utána a rendszer segít megtartani.</h3>

        <button
          className={`flashcard${isFlipped ? ' flashcard--flipped' : ''}`}
          type="button"
          onClick={() => setIsFlipped((current) => !current)}
          aria-label={isFlipped ? 'Kérdés oldal megjelenítése' : 'Válasz oldal megjelenítése'}
        >
          <span className="flashcard-inner">
            <span className="flashcard-face flashcard-face--front">
              <small>KÉRDÉS</small>
              <strong>{saasQuestion}</strong>
              <span className="flashcard-hint">Kattints az átfordításhoz</span>
            </span>
            <span className="flashcard-face flashcard-face--back">
              <small>VÁLASZ</small>
              <strong>{saasAnswer}</strong>
              <span className="flashcard-hint">Kattints a kérdéshez való visszatéréshez</span>
            </span>
          </span>
        </button>

        <div className="flashcard-actions">
          <button type="button" className="demo-preview-secondary" onClick={practiceCard}>Még gyakorlom</button>
          <button type="button" className={`demo-preview-primary${completed ? ' demo-preview-primary--completed' : ''}`} onClick={completeCard}>
            {completed ? <><Check size={14} /> Tudtam! +25 XP</> : 'Tudtam! (+25 XP)'}
          </button>
        </div>

        <div className="xp-block" aria-live="polite">
          <div className="xp-block__top"><span>Napi fejlődés</span><strong>{xp} / 100 XP</strong></div>
          <div className={`xp-track${completed ? ' xp-track--completed' : ''}`}><span key={xp} style={{ width: `${xp}%` }} /></div>
          {completed && (
            <p className="xp-feedback">
              <Check size={14} />
              <span><strong>Napi széria frissítve!</strong> Így tartja fenn a rendszer a felhasználói aktivitást.</span>
            </p>
          )}
        </div>
      </div>

      <aside className="demo-preview-aside">
        <h4>Mit mutat ez a demó?</h4>
        <p>Teljes értékű, többfelhasználós webalkalmazás felépítését: adatbázis-tervezés, jogosultságkezelés, állapotkövetés és tartalomfeldolgozás.</p>
        <h4>Miért előny ez neked?</h4>
        <p>A te folyamataidhoz alkalmazkodó rendszert építek, így webshopod, ügyfélportálod vagy belső nyilvántartód nem ütközik sablonkorlátokba.</p>
      </aside>
    </div>
  )
}

const roomOptions = ['Nappali / Közösségi tér', 'Dolgozósarok / Home Office', 'Gyerekszoba']
const blockageOptions = ['Kevés a tárolóhely', 'Nincs összhang a színekben', 'Teljes átalakítás előtt állok']
const packageOptions = ['Online konzultáció', 'Komplett látványterv']

function StudioPreview() {
  const [step, setStep] = useState(1)
  const [room, setRoom] = useState('')
  const [blockage, setBlockage] = useState('')
  const [packageChoice, setPackageChoice] = useState('')

  const restart = () => {
    setStep(1)
    setRoom('')
    setBlockage('')
    setPackageChoice('')
  }

  return (
    <div className="studio-preview">
      <header className="studio-preview__header">
        <div>
          <span>STUDIO ALMA</span>
          <strong>Enteriőr és Térrendezési Tanácsadás</strong>
        </div>
        <span className="studio-preview__status"><i /> Nyitva</span>
      </header>

      <div className="studio-preview__body">
        <section className="studio-assistant">
          <span className="demo-preview-kicker">GYORS IGÉNYFELMÉRŐ ASSZISZTENS</span>

          {step === 1 && (
            <div className="studio-step">
              <h3>Milyen térben gondolkodsz?</h3>
              <div className="studio-options">
                {roomOptions.map((option) => (
                  <button key={option} type="button" onClick={() => { setRoom(option); setStep(2) }}>{option}</button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="studio-step">
              <h3>Mi most a legnagyobb elakadás?</h3>
              <div className="studio-options">
                {blockageOptions.map((option) => (
                  <button key={option} type="button" onClick={() => { setBlockage(option); setStep(3) }}>{option}</button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && !packageChoice && (
            <div className="studio-step">
              <h3>Milyen formában kérsz segítséget?</h3>
              <div className="studio-options">
                {packageOptions.map((option) => (
                  <button key={option} type="button" onClick={() => setPackageChoice(option)}>{option}</button>
                ))}
              </div>
            </div>
          )}

          {packageChoice && (
            <article className="studio-summary" aria-live="polite">
              <span>ÖSSZEGZÉS A SZOLGÁLTATÓNAK</span>
              <p>„Összefoglaló a szolgáltatónak: {room} | Fókusz: {blockage} | Csomag: {packageChoice}. A rendszer az előszűrés után automatikusan felajánlja a szabad konzultációs időpontokat.”</p>
              <button type="button" className="demo-preview-secondary" onClick={restart}><RotateCcw size={14} /> Újrakezdés</button>
            </article>
          )}
        </section>

        <aside className="demo-preview-aside demo-preview-aside--studio">
          <h4>Miért segíti a vállalkozást?</h4>
          <p>Ez a landing oldal + előszűrő kiszűri az össze nem illő vagy még nem kész érdeklődőket, és rendezett információval készíti elő a beszélgetést.</p>
          <p>Így már az időpontfoglalás előtt látszik, milyen térhez, problémához és szolgáltatási formához illik az ügyfél.</p>
        </aside>
      </div>
    </div>
  )
}

export default function DemoPreviewModal({ activeDemo, onClose }: DemoPreviewModalProps) {
  const modalRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!activeDemo) return

    const previouslyFocused = document.activeElement as HTMLElement | null
    document.body.classList.add('modal-open')

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key !== 'Tab' || !modalRef.current) return

      const focusable = Array.from(modalRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ))
      if (!focusable.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    window.setTimeout(() => modalRef.current?.querySelector<HTMLElement>('button')?.focus(), 0)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.classList.remove('modal-open')
      previouslyFocused?.focus()
    }
  }, [activeDemo, onClose])

  if (!activeDemo) return null

  const closeAndContact = () => {
    onClose()
    window.setTimeout(() => document.getElementById('kapcsolat')?.scrollIntoView({ behavior: 'smooth' }), 50)
  }

  const title = activeDemo === 'saas'
    ? 'Ötletből működő webalkalmazás — Gamifikált tudásbázis és tanulási rendszer'
    : 'Ügyfeleket fogadó digitális tér — Studio Alma'

  return (
    <div className="demo-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section ref={modalRef} className="demo-preview-modal" role="dialog" aria-modal="true" aria-labelledby="demo-preview-title">
        <header className="demo-browser-bar">
          <div className="demo-browser-dots" aria-hidden="true"><i /><i /><i /></div>
          <div className="demo-browser-url">demó.nyekiagi.dev/{activeDemo === 'saas' ? 'note-goat' : 'studio-alma'}</div>
          <button type="button" className="demo-modal-close" onClick={onClose} aria-label="Demó bezárása"><X size={18} /></button>
        </header>

        <div className="demo-preview-scroll">
          <div className="demo-preview-heading">
            <span className="demo-preview-kicker">INTERAKTÍV KONCEPCIÓDEMÓ</span>
            <h2 id="demo-preview-title">{title}</h2>
          </div>
          {activeDemo === 'saas' ? <SaasPreview /> : <StudioPreview />}
        </div>

        <footer className="demo-preview-footer">
          <p>Tetszik, ahogy működik? Egy ugyanilyen rendszert építek a te vállalkozásodra is.</p>
          <button type="button" className="demo-preview-primary" onClick={closeAndContact}>Foglalj 15 perces konzultációt</button>
        </footer>
      </section>
    </div>
  )
}

import { useEffect, useRef, useState } from 'react'
import { Check, RotateCcw, X } from 'lucide-react'
import { useLanguage } from '../context/LanguageContext'
import type { TranslationSchema } from '../i18n/translations'

export type ActiveDemo = 'saas' | 'studio' | null

interface DemoPreviewModalProps {
  activeDemo: ActiveDemo
  onClose: () => void
}

function SaasPreview({ t }: { t: TranslationSchema }) {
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
        <span className="demo-preview-kicker">{t.demoModal.saasKicker}</span>
        <h3>{t.demoModal.saasIntro}</h3>

        <button
          className={`flashcard${isFlipped ? ' flashcard--flipped' : ''}`}
          type="button"
          onClick={() => setIsFlipped((current) => !current)}
          aria-label={isFlipped ? t.demoModal.showQuestion : t.demoModal.showAnswer}
        >
          <span className="flashcard-inner">
            <span className="flashcard-face flashcard-face--front">
              <small>{t.demoModal.questionLabel}</small>
              <strong>{t.demoModal.question}</strong>
              <span className="flashcard-hint">{t.demoModal.flipHint}</span>
            </span>
            <span className="flashcard-face flashcard-face--back">
              <small>{t.demoModal.answerLabel}</small>
              <strong>{t.demoModal.answer}</strong>
              <span className="flashcard-hint">{t.demoModal.flipBackHint}</span>
            </span>
          </span>
        </button>

        <div className="flashcard-actions">
          <button type="button" className="demo-preview-secondary" onClick={practiceCard}>{t.demoModal.practice}</button>
          <button type="button" className={`demo-preview-primary${completed ? ' demo-preview-primary--completed' : ''}`} onClick={completeCard}>
            {completed ? <><Check size={14} /> {t.demoModal.knewItDone}</> : t.demoModal.knewIt}
          </button>
        </div>

        <div className="xp-block" aria-live="polite">
          <div className="xp-block__top"><span>{t.demoModal.dailyProgress}</span><strong>{xp} / 100 {t.demoModal.xp}</strong></div>
          <div className={`xp-track${completed ? ' xp-track--completed' : ''}`}><span key={xp} style={{ width: `${xp}%` }} /></div>
          {completed && (
            <p className="xp-feedback">
              <Check size={14} />
              <span><strong>{t.demoModal.streakTitle}</strong> {t.demoModal.streakBody}</span>
            </p>
          )}
        </div>
      </div>

      <aside className="demo-preview-aside">
        <h4>{t.demoModal.saasPoint1Title}</h4>
        <p>{t.demoModal.saasPoint1}</p>
        <h4>{t.demoModal.saasPoint2Title}</h4>
        <p>{t.demoModal.saasPoint2}</p>
      </aside>
    </div>
  )
}

function StudioPreview({ t }: { t: TranslationSchema }) {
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
          <span>{t.demoModal.studioBrand}</span>
          <strong>{t.demoModal.studioSubtitle}</strong>
        </div>
        <span className="studio-preview__status"><i /> {t.demoModal.studioOpen}</span>
      </header>

      <div className="studio-preview__body">
        <section className="studio-assistant">
          <span className="demo-preview-kicker">{t.demoModal.assistantKicker}</span>

          {step === 1 && (
            <div className="studio-step">
              <h3>{t.demoModal.studioStep1}</h3>
              <div className="studio-options">
                {[t.demoModal.room1, t.demoModal.room2, t.demoModal.room3].map((option) => (
                  <button key={option} type="button" onClick={() => { setRoom(option); setStep(2) }}>{option}</button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="studio-step">
              <h3>{t.demoModal.studioStep2}</h3>
              <div className="studio-options">
                {[t.demoModal.blockage1, t.demoModal.blockage2, t.demoModal.blockage3].map((option) => (
                  <button key={option} type="button" onClick={() => { setBlockage(option); setStep(3) }}>{option}</button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && !packageChoice && (
            <div className="studio-step">
              <h3>{t.demoModal.studioStep3}</h3>
              <div className="studio-options">
                {[t.demoModal.package1, t.demoModal.package2].map((option) => (
                  <button key={option} type="button" onClick={() => setPackageChoice(option)}>{option}</button>
                ))}
              </div>
            </div>
          )}

          {packageChoice && (
            <article className="studio-summary" aria-live="polite">
              <span>{t.demoModal.summaryLabel}</span>
              <p>“{t.demoModal.summaryStart} {room} | {t.demoModal.summaryFocus} {blockage} | {t.demoModal.summaryPackage} {packageChoice}. {t.demoModal.summaryEnd}”</p>
              <button type="button" className="demo-preview-secondary" onClick={restart}><RotateCcw size={14} /> {t.demoModal.restart}</button>
            </article>
          )}
        </section>

        <aside className="demo-preview-aside demo-preview-aside--studio">
          <h4>{t.demoModal.studioBusinessTitle}</h4>
          <p>{t.demoModal.studioBusiness1}</p>
          <p>{t.demoModal.studioBusiness2}</p>
        </aside>
      </div>
    </div>
  )
}

export default function DemoPreviewModal({ activeDemo, onClose }: DemoPreviewModalProps) {
  const { t } = useLanguage()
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

  const title = activeDemo === 'saas' ? t.demoModal.saasTitle : t.demoModal.studioTitle

  return (
    <div className="demo-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section ref={modalRef} className="demo-preview-modal" role="dialog" aria-modal="true" aria-labelledby="demo-preview-title">
        <header className="demo-browser-bar">
          <div className="demo-browser-dots" aria-hidden="true"><i /><i /><i /></div>
          <div className="demo-browser-url">demó.nyekiagi.dev/{activeDemo === 'saas' ? 'note-goat' : 'studio-alma'}</div>
          <button type="button" className="demo-modal-close" onClick={onClose} aria-label={t.demoModal.close}><X size={18} /></button>
        </header>

        <div className="demo-preview-scroll">
          <div className="demo-preview-heading">
            <span className="demo-preview-kicker">{t.demoModal.kicker}</span>
            <h2 id="demo-preview-title">{title}</h2>
          </div>
          {activeDemo === 'saas' ? <SaasPreview t={t} /> : <StudioPreview t={t} />}
        </div>

        <footer className="demo-preview-footer">
          <p>{t.demoModal.conversion}</p>
          <button type="button" className="demo-preview-primary" onClick={closeAndContact}>{t.demoModal.booking}</button>
        </footer>
      </section>
    </div>
  )
}

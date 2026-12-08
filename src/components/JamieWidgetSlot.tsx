import { MessageCircle, Send, X } from 'lucide-react'
import { useJamie } from '../context/JamieContext'

export function JamieMountPoint() {
  return (
    <div className="jamie-mount">
      {/* TODO: Ide kerül a Jamie AI chatbot komponens és API bekötés */}
      <div className="chat-bubble">
        Szia! Jamie vagyok, segítek eligazodni a szolgáltatásokban, és válaszolok a gyakori kérdésekre. Egyelőre itt egy előnézet látszik; egy 15 perces beszélgetést is foglalhatsz.
      </div>
      <div className="chat-preview-input" aria-disabled="true">
        <span>Írd ide a kérdésed…</span>
        <Send size={16} />
      </div>
      <p className="chat-preview-note">Az élő chat előkészületben van</p>
    </div>
  )
}

export default function JamieWidgetSlot() {
  const { isJamieOpen, openJamie, closeJamie } = useJamie()

  return (
    <div className="jamie-widget">
      {isJamieOpen && (
        <section className="chat-window" aria-label="Jamie chat előnézet" aria-live="polite">
          <div className="chat-window__header">
            <div className="jamie-avatar">J</div>
            <div><strong>Jamie</strong><span><i className="status-dot" /> Ági AI asszisztense</span></div>
            <button type="button" className="icon-button chat-close" onClick={closeJamie} aria-label="Chat bezárása"><X size={19} /></button>
          </div>
          <JamieMountPoint />
        </section>
      )}
      {!isJamieOpen && (
        <button className="chat-launcher" type="button" onClick={openJamie} aria-label="Chat megnyitása">
          <span className="chat-launcher__pulse" />
          <MessageCircle size={23} fill="currentColor" />
          <span className="chat-launcher__label">Kérdezd Jamiet</span>
        </button>
      )}
    </div>
  )
}

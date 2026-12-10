import { useLanguage } from '../context/LanguageContext'

interface PortraitPlaceholderProps {
  src?: string
  alt?: string
}

export default function PortraitPlaceholder({ src, alt }: PortraitPlaceholderProps) {
  const { t } = useLanguage()
  const imageAlt = alt ?? t.home.about.imageAlt

  if (src) return <img className="portrait-image" src={src} alt={imageAlt} />

  return (
    <div className="portrait-placeholder" role="img" aria-label={`${imageAlt} — ${t.home.about.portraitPlaceholder}`}>
      <svg viewBox="0 0 220 270" aria-hidden="true">
        <path d="M37 265c3-51 26-78 70-87 5-1 9-5 9-11v-8c-18-11-29-34-29-58V76c0-34 22-55 54-55s54 21 54 55v25c0 25-11 47-29 59v8c0 5 4 9 9 10 43 9 66 36 69 87Z" fill="#7B454E" opacity=".92" />
        <path d="M84 94c1-30 20-48 53-48 28 0 47 17 48 45-12-5-23-15-30-27-13 18-39 28-71 30Z" fill="#3D3B3B" />
        <path d="M98 112c7 5 13 7 19 7m38-7c-7 5-13 7-19 7" fill="none" stroke="#63353E" strokeLinecap="round" strokeWidth="2" />
        <path d="M116 139c8 7 18 7 26 0" fill="none" stroke="#63353E" strokeLinecap="round" strokeWidth="2" />
        <path d="M86 181c13 10 27 15 43 15 17 0 31-5 44-15" fill="none" stroke="#FDC7BC" strokeLinecap="round" strokeWidth="3" opacity=".8" />
      </svg>
    </div>
  )
}

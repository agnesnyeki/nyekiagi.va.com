import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import Footer from '../components/Footer'
import LanguageToggle from '../components/LanguageToggle'
import Logo from '../components/Logo'
import { useLanguage } from '../context/LanguageContext'

function LegalLayout({ title, children }: { title: string; children: ReactNode }) {
  const { language, t } = useLanguage()
  const legal = t.legal.common

  return (
    <>
      <header className="legal-header">
        <div className="container legal-header-inner">
          <Logo compact />
          <div className="legal-header-actions">
            <LanguageToggle />
            <Link className="legal-back" to="/"><ArrowLeft size={16} /> {legal.back}</Link>
          </div>
        </div>
      </header>
      <main className="legal-main">
        <div className="container legal-content">
          <span className="eyebrow">{legal.eyebrow}</span>
          <h1>{title}</h1>
          {language === 'en' && <p className="legal-translation-note">{legal.englishNote}</p>}
          <p className="legal-alert">{legal.alert}</p>
          {children}
          <p className="legal-updated">{legal.updated}</p>
        </div>
      </main>
      <Footer />
    </>
  )
}

export function PrivacyPage() {
  const { t } = useLanguage()
  const p = t.legal.privacy
  const controllerRows = [
    [p.name, p.namePlaceholder],
    [p.registeredAddress, p.addressPlaceholder],
    [p.registrationNumber, p.registrationPlaceholder],
    [p.taxNumber, p.taxPlaceholder],
    [p.email, p.emailPlaceholder],
    [p.phone, p.phonePlaceholder],
  ]
  const authorityRows = [
    [p.authority, p.authorityName],
    [p.authorityAddress, p.authorityAddressValue],
    [p.authorityMail, p.authorityMailValue],
    [p.authorityEmail, p.authorityEmailValue],
    [p.authorityWeb, p.authorityWebValue],
  ]
  const rights = [
    [p.rightAccessTitle, p.rightAccess],
    [p.rightCorrectionTitle, p.rightCorrection],
    [p.rightErasureTitle, p.rightErasure],
    [p.rightRestrictionTitle, p.rightRestriction],
    [p.rightPortabilityTitle, p.rightPortability],
    [p.rightConsentTitle, p.rightConsent],
  ]

  return (
    <LegalLayout title={p.title}>
      <p><strong>{p.effective}</strong></p>
      <p>{p.intro}</p>

      <h2>{p.controllerTitle}</h2>
      <dl className="imprint-list">
        {controllerRows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
      <p>{p.dpo}</p>

      <h2>{p.processingTitle}</h2>
      <h3>{p.contactTitle}</h3>
      <h4>{p.contactSubtitle}</h4>
      <p><strong>{p.purpose}</strong> {p.contactPurpose}</p>
      <p><strong>{p.data}</strong> {p.contactData}</p>
      <p><strong>{p.basis}</strong> {p.contactBasis}</p>
      <p><strong>{p.retention}</strong> {p.contactRetention}</p>

      <h3>{p.bookingTitle}</h3>
      <p><strong>{p.purpose}</strong> {p.bookingPurpose}</p>
      <p><strong>{p.data}</strong> {p.bookingData}</p>
      <p><strong>{p.basis}</strong> {p.bookingBasis}</p>
      <p><strong>{p.retention}</strong> {p.bookingRetention}</p>

      <h3>{p.jamieTitle}</h3>
      <p><strong>{p.purpose}</strong> {p.jamiePurpose}</p>
      <p><strong>{p.data}</strong> {p.jamieData}</p>
      <p><strong>{p.basis}</strong> {p.jamieBasis}</p>
      <p><strong>{p.jamieWarning}</strong></p>
      <p><strong>{p.retention}</strong> {p.jamieRetention}</p>

      <h3>{p.contractTitle}</h3>
      <p><strong>{p.purpose}</strong> {p.contractPurpose}</p>
      <p><strong>{p.data}</strong> {p.contractData}</p>
      <p><strong>{p.basis}</strong> {p.contractBasis}</p>
      <p><strong>{p.retention}</strong> {p.contractRetention}</p>

      <h2>{p.processorsTitle}</h2>
      <p>{p.processorsIntro}</p>
      <table className="legal-table">
        <thead><tr><th>{p.processorName}</th><th>{p.processorAddress}</th><th>{p.processorPurpose}</th></tr></thead>
        <tbody>
          <tr><td>Vercel Inc.</td><td>{p.vercelAddress}</td><td>{p.vercelPurpose}</td></tr>
          <tr><td>Render Services, Inc.</td><td>{p.renderAddress}</td><td>{p.renderPurpose}</td></tr>
          <tr><td>Google Ireland Limited / Google LLC</td><td>{p.googleAddress}</td><td>{p.googlePurpose}</td></tr>
          <tr><td>Plus Five Five, Inc. (Resend)</td><td>{p.resendAddress}</td><td>{p.resendPurpose}</td></tr>
          <tr><td>FormSubmit</td><td>{p.formSubmitAddress}</td><td>{p.formSubmitPurpose}</td></tr>
          <tr><td>{p.bookingProvider}</td><td>{p.bookingProviderAddress}</td><td>{p.bookingProviderPurpose}</td></tr>
          <tr><td>{p.invoiceProvider}</td><td>{p.invoiceProviderAddress}</td><td>{p.invoiceProviderPurpose}</td></tr>
          <tr><td>{p.accountant}</td><td>{p.accountantAddress}</td><td>{p.accountantPurpose}</td></tr>
        </tbody>
      </table>
      <p><strong>{p.transferTitle}</strong> {p.transfer}</p>

      <h2>{p.cookiesTitle}</h2>
      <p>{p.cookies}</p>

      <h2>{p.rightsTitle}</h2>
      <ul className="legal-list">
        {rights.map(([heading, detail]) => <li key={heading}><strong>{heading}</strong> {detail}</li>)}
      </ul>
      <p>{p.responseTime}</p>
      <h3>{p.remediesTitle}</h3>
      <p>{p.complaint}</p>
      <dl className="imprint-list">
        {authorityRows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
      <p>{p.court}</p>
    </LegalLayout>
  )
}

export function ImprintPage() {
  const { t } = useLanguage()
  const i = t.legal.imprint
  const providerRows = [
    [i.name, i.nameValue],
    [i.address, i.addressValue],
    [i.mailing, i.mailingValue],
    [i.authority, i.authorityValue],
    [i.registration, i.registrationValue],
    [i.tax, i.taxValue],
    [i.chamber, i.chamberValue],
    [i.email, i.emailValue],
    [i.phone, i.phoneValue],
    [i.website, i.websiteValue],
  ]
  const hostRows = [
    [i.frontend, i.vercelDetails],
    [i.backend, i.renderDetails],
    [i.registrar, i.registrarValue],
  ]

  return (
    <LegalLayout title={i.title}>
      <p>{i.intro}</p>
      <h2>{i.providerTitle}</h2>
      <dl className="imprint-list">
        {providerRows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
      <h2>{i.infrastructureTitle}</h2>
      <dl className="imprint-list">
        {hostRows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
      <h2>{i.copyrightTitle}</h2>
      <p>{i.copyright}</p>
    </LegalLayout>
  )
}

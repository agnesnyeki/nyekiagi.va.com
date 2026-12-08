import { useEffect } from 'react'
import { getCalApi } from '@calcom/embed-react'
import { Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import JamieWidgetSlot from './components/JamieWidgetSlot'
import { ImprintPage, PrivacyPage } from './pages/LegalPages'
import HomePage from './pages/HomePage'

export default function App() {
  useEffect(() => {
    ;(async function () {
      const cal = await getCalApi({ namespace: '15min' })
      cal('ui', {
        cssVarsPerTheme: {
          light: { 'cal-brand': '#7B454E' },
          dark: { 'cal-brand': '#FDC7BC' },
        },
        hideEventTypeDetails: false,
        layout: 'month_view',
      })
    })()
  }, [])

  return (
    <>
      <Routes>
        <Route path="/" element={<><Header /><HomePage /></>} />
        <Route path="/adatkezeles" element={<PrivacyPage />} />
        <Route path="/impresszum" element={<ImprintPage />} />
        <Route path="*" element={<><Header /><HomePage /></>} />
      </Routes>
      <JamieWidgetSlot />
    </>
  )
}

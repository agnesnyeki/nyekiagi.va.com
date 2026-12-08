import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'

interface JamieContextValue {
  isJamieOpen: boolean
  openJamie: () => void
  closeJamie: () => void
}

const JamieContext = createContext<JamieContextValue | null>(null)

export function JamieProvider({ children }: { children: ReactNode }) {
  const [isJamieOpen, setIsJamieOpen] = useState(false)
  const value = useMemo(
    () => ({
      isJamieOpen,
      openJamie: () => setIsJamieOpen(true),
      closeJamie: () => setIsJamieOpen(false),
    }),
    [isJamieOpen],
  )

  return <JamieContext.Provider value={value}>{children}</JamieContext.Provider>
}

export function useJamie() {
  const context = useContext(JamieContext)
  if (!context) throw new Error('useJamie must be used within JamieProvider')
  return context
}

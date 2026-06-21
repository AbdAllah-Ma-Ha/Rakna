import { createContext, useContext, useEffect, useState } from 'react'

const SettingsContext = createContext(null)

const FONT_SIZES = {
  sm: '14px',
  md: '16px',
  lg: '18px',
  xl: '20px',
}

const FONT_LABELS = {
  sm: 'صغير',
  md: 'متوسط',
  lg: 'كبير',
  xl: 'كبير جداً',
}

export function SettingsProvider({ children }) {
  const [theme,      setTheme]      = useState(() => localStorage.getItem('mw_theme')      || 'light')
  const [fontSize,   setFontSize]   = useState(() => localStorage.getItem('mw_fontSize')   || 'md')
  const [driveMode,  setDriveMode]  = useState(() => localStorage.getItem('mw_driveMode')  === 'true')
  const [contrast,   setContrast]   = useState(() => localStorage.getItem('mw_contrast')   === 'true')

  useEffect(() => {
    const root = document.documentElement

    // Theme
    root.setAttribute('data-theme', theme)
    localStorage.setItem('mw_theme', theme)

    // Font size
    root.style.fontSize = FONT_SIZES[fontSize]
    localStorage.setItem('mw_fontSize', fontSize)

    // Drive mode
    root.setAttribute('data-drive', driveMode ? 'true' : 'false')
    localStorage.setItem('mw_driveMode', driveMode)

    // High contrast
    root.setAttribute('data-contrast', contrast ? 'true' : 'false')
    localStorage.setItem('mw_contrast', contrast)
  }, [theme, fontSize, driveMode, contrast])

  const toggleTheme     = () => setTheme(t => t === 'light' ? 'dark' : 'light')
  const toggleDriveMode = () => setDriveMode(p => !p)
  const toggleContrast  = () => setContrast(p => !p)

  return (
    <SettingsContext.Provider value={{
      theme, toggleTheme,
      fontSize, setFontSize, FONT_LABELS,
      driveMode, toggleDriveMode,
      contrast, toggleContrast,
    }}>
      {children}
    </SettingsContext.Provider>
  )
}

export const useSettings = () => useContext(SettingsContext)
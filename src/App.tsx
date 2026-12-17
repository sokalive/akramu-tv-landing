import { useEffect, useState } from 'react'
import { LoadingScreen } from './components/LoadingScreen'
import { LandingPage } from './components/LandingPage'
import { PLAY_STORE_URL, REDIRECT_KEY } from './constants'

type View = 'loading' | 'landing'

function getInitialView(): View {
  return sessionStorage.getItem(REDIRECT_KEY) === 'true' ? 'landing' : 'loading'
}

function App() {
  const [view] = useState<View>(getInitialView)

  useEffect(() => {
    if (view !== 'loading') {
      return
    }

    const timer = window.setTimeout(() => {
      sessionStorage.setItem(REDIRECT_KEY, 'true')
      window.location.replace(PLAY_STORE_URL)
    }, 150)

    return () => window.clearTimeout(timer)
  }, [view])

  if (view === 'loading') {
    return <LoadingScreen />
  }

  return <LandingPage />
}

export default App

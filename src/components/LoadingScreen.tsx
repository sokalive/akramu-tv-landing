import './LoadingScreen.css'

export function LoadingScreen() {
  return (
    <div className="loading-screen" role="status" aria-live="polite">
      <div className="loading-content">
        <div className="loading-logo">
          <img src="/logo.svg" alt="Akramu TV" width={72} height={72} />
        </div>
        <div className="loading-spinner" aria-hidden="true" />
        <p className="loading-text">Redirecting to Google Play Store...</p>
      </div>
    </div>
  )
}

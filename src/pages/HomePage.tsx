import { useState, type CSSProperties } from 'react'
import AnalogClock from '../components/AnalogClock'
import DigitalClock from '../components/DigitalClock'
import CalendarWidget from '../components/CalendarWidget'
import WeatherWidget from '../components/WeatherWidget'
import GreetingWidget from '../components/GreetingWidget'
import QuoteWidget from '../components/QuoteWidget'
import SettingsModal from '../components/SettingsModal'
import { useClock } from '../hooks/useClock'
import { DESIGN_HEIGHT, DESIGN_WIDTH, useViewportScale } from '../hooks/useViewportScale'

function WindowControls() {
  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={() => window.electronAPI?.windowMinimize()}
        className="theme-text-secondary theme-hover flex h-8 w-8 items-center justify-center rounded-lg transition-colors"
        aria-label="Minimize"
      >
        ─
      </button>
      <button
        type="button"
        onClick={() => window.electronAPI?.windowClose()}
        className="theme-text-secondary flex h-8 w-8 items-center justify-center rounded-lg transition-colors hover:bg-[#EF4444]/20 hover:text-[#EF4444]"
        aria-label="Close"
      >
        ✕
      </button>
    </div>
  )
}

export default function HomePage() {
  const now = useClock()
  const scale = useViewportScale()
  const [settingsOpen, setSettingsOpen] = useState(false)

  return (
    <div className="theme-bg relative flex h-screen w-screen items-center justify-center overflow-hidden">
      <div
        className="theme-bg theme-text flex flex-col overflow-hidden"
        style={{
          width: DESIGN_WIDTH,
          height: DESIGN_HEIGHT,
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
        }}
      >
        <header
          className="flex shrink-0 items-center justify-between px-8 py-4"
          style={{ WebkitAppRegion: 'drag' } as CSSProperties}
        >
          <p className="theme-text-secondary text-xs font-medium tracking-[0.25em] uppercase">
            Cozy Desk Clock
          </p>

          <div
            className="flex items-center gap-2"
            style={{ WebkitAppRegion: 'no-drag' } as CSSProperties}
          >
            <button
              type="button"
              onClick={() => setSettingsOpen(true)}
              className="theme-text-secondary theme-hover flex h-8 w-8 items-center justify-center rounded-lg transition-colors"
              aria-label="Open settings"
            >
              ⚙
            </button>
            {window.electronAPI && <WindowControls />}
          </div>
        </header>

        <main className="flex flex-1 flex-col items-center justify-center gap-10 px-10 pb-10">
          <section className="flex items-center justify-center gap-16">
            <div className="flex flex-col items-center gap-5">
              <AnalogClock now={now} />
              <DigitalClock now={now} />
              <GreetingWidget now={now} />
            </div>

            <CalendarWidget now={now} />
          </section>

          <div className="theme-divider h-px w-full max-w-3xl" />

          <section className="w-full max-w-3xl px-4">
            <WeatherWidget />
          </section>

          <div className="theme-divider h-px w-full max-w-3xl" />

          <section>
            <QuoteWidget />
          </section>
        </main>
      </div>

      <SettingsModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </div>
  )
}

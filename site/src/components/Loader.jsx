import { useState } from 'react'

export default function Loader() {
  const [phase, setPhase] = useState('loading')
  if (phase === 'gone') return null

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 bg-bg transition-opacity duration-300 ${
        phase === 'done' ? 'opacity-0' : ''
      }`}
      aria-hidden="true"
      onTransitionEnd={() => setPhase('gone')}
    >
      <span
        className="select-none text-6xl"
        style={{ animation: 'loader-candy-drop 0.55s cubic-bezier(0.3, 1.6, 0.5, 1) forwards' }}
        onAnimationEnd={() => setPhase('done')}
      >
        🍬
      </span>
      <div
        className="label text-center"
        style={{ opacity: 0, animation: 'loader-label-in 0.3s ease 0.2s forwards' }}
      >
        candice shen
      </div>
    </div>
  )
}

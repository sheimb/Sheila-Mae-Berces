import { useEffect, useMemo, useState } from 'react'

function AnimatedBackground() {
  const [pointer, setPointer] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (event) => {
      setPointer({ x: event.clientX, y: event.clientY })
    }

    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  const particles = useMemo(
    () =>
      Array.from({ length: 26 }, (_, index) => ({
        id: index,
        left: `${(index * 7) % 100}%`,
        top: `${(index * 13) % 100}%`,
        size: 4 + (index % 4),
        duration: 14 + (index % 8),
        delay: index * 0.4,
      })),
    [],
  )

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(138,102,54,0.2),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(214,179,123,0.16),_transparent_30%)]" />
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          transform: `perspective(900px) rotateX(70deg) translate3d(${(pointer.x / window.innerWidth - 0.5) * 6}px, ${(pointer.y / window.innerHeight - 0.5) * 8}px, 0)`,
        }}
      />
      {particles.map((particle) => (
        <span
          key={particle.id}
          className="absolute rounded-full bg-[#e4c182] shadow-[0_0_18px_rgba(228,193,130,0.45)]"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            animation: `float ${particle.duration}s ease-in-out infinite`,
            animationDelay: `${particle.delay}s`,
            opacity: 0.55 + (particle.id % 4) * 0.1,
          }}
        />
      ))}
    </div>
  )
}

export default AnimatedBackground

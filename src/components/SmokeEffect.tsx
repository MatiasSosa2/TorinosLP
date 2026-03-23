import { motion } from 'framer-motion'

interface SmokeEffectProps {
  position?: 'left' | 'right' | 'center'
}

export default function SmokeEffect({ position = 'center' }: SmokeEffectProps) {
  const xPos = position === 'left' ? '20%' : position === 'right' ? '80%' : '50%'

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: xPos,
            bottom: '10%',
            width: 120 + i * 60,
            height: 120 + i * 60,
            borderRadius: '50%',
            background: `radial-gradient(circle, rgba(255,255,255,${0.03 - i * 0.008}) 0%, transparent 70%)`,
            transform: 'translateX(-50%)',
          }}
          animate={{
            y: [0, -200 - i * 80],
            x: [0, 30 * Math.sin(i)],
            scale: [1, 2 + i * 0.5],
            opacity: [0.4, 0],
          }}
          transition={{
            duration: 5 + i * 2,
            delay: i * 1.5,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        />
      ))}
    </div>
  )
}

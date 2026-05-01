'use client'
import { useRef, useEffect } from 'react'

interface RevealTextProps {
  children: React.ReactNode
  delay?: number
  className?: string
  style?: React.CSSProperties
}

export default function RevealText({
  children,
  delay = 0,
  className,
  style
}: RevealTextProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              if (innerRef.current) {
                innerRef.current.style.transform = 'translateY(0%)'
              }
            }, delay)
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.3 }
    )
    if (wrapperRef.current) {
      observer.observe(wrapperRef.current)
    }
    return () => observer.disconnect()
  }, [delay])

  return (
    <div
      ref={wrapperRef}
      style={{ overflow: 'hidden', display: 'block', ...style }}
      className={className}
    >
      <div
        ref={innerRef}
        style={{
          transform: 'translateY(105%)',
          transition: `transform 0.8s cubic-bezier(0.16,1,0.3,1)`,
          willChange: 'transform'
        }}
      >
        {children}
      </div>
    </div>
  )
}
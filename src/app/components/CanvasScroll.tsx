'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion'

const TOTAL_FRAMES = 40
const FRAME_PATH = (i: number) =>
  `/images/ezgif-split/ezgif-frame-${String(i).padStart(3, '0')}.jpg`

// Preload all images
function preloadImages(): Promise<HTMLImageElement[]> {
  const promises = Array.from({ length: TOTAL_FRAMES }, (_, i) => {
    return new Promise<HTMLImageElement>((resolve, reject) => {
      const img = new window.Image()
      img.onload = () => resolve(img)
      img.onerror = reject
      img.src = FRAME_PATH(i + 1)
    })
  })
  return Promise.all(promises)
}

interface CanvasScrollProps {
  scrollProgress: MotionValue<number>
}

export default function CanvasScroll({ scrollProgress }: CanvasScrollProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imagesRef = useRef<HTMLImageElement[]>([])
  const [loaded, setLoaded] = useState(false)
  const [loadProgress, setLoadProgress] = useState(0)
  const currentFrameRef = useRef(0)
  const rafRef = useRef<number | null>(null)

  // Load all frames on mount
  useEffect(() => {
    let loaded = 0
    const total = TOTAL_FRAMES
    const imgs: HTMLImageElement[] = []

    const loadOne = (index: number): Promise<void> =>
      new Promise<void>((resolve) => {
        const img = new window.Image()
        img.onload = () => {
          imgs[index] = img
          loaded++
          setLoadProgress(Math.round((loaded / total) * 100))
          resolve()
        }
        img.onerror = () => resolve() // skip failed
        img.src = FRAME_PATH(index + 1)
      })

    Promise.all(Array.from({ length: total }, (_, i) => loadOne(i))).then(() => {
      imagesRef.current = imgs
      setLoaded(true)
    })
  }, [])

  // Draw the correct frame on canvas when scroll changes
  useEffect(() => {
    const unsubscribe = scrollProgress.on('change', (v) => {
      const frameIndex = Math.min(
        TOTAL_FRAMES - 1,
        Math.floor(v * (TOTAL_FRAMES - 1))
      )

      if (frameIndex !== currentFrameRef.current) {
        currentFrameRef.current = frameIndex
        if (rafRef.current) cancelAnimationFrame(rafRef.current)
        rafRef.current = requestAnimationFrame(() => drawFrame(frameIndex))
      }
    })
    return unsubscribe
  }, [scrollProgress, loaded])

  function drawFrame(index: number) {
    const canvas = canvasRef.current
    const img = imagesRef.current[index]
    if (!canvas || !img) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const { width, height } = canvas
    ctx.clearRect(0, 0, width, height)

    // Cover-fit the image
    const imgAspect = img.naturalWidth / img.naturalHeight
    const canvasAspect = width / height
    let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight

    if (imgAspect > canvasAspect) {
      sw = img.naturalHeight * canvasAspect
      sx = (img.naturalWidth - sw) / 2
    } else {
      sh = img.naturalWidth / canvasAspect
      sy = (img.naturalHeight - sh) / 2
    }

    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, width, height)
  }

  // Resize canvas handler
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      if (loaded && imagesRef.current[currentFrameRef.current]) {
        drawFrame(currentFrameRef.current)
      }
    }

    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [loaded])

  // Draw first frame once loaded
  useEffect(() => {
    if (loaded) drawFrame(0)
  }, [loaded])

  return (
    <div className="canvas-wrapper" style={{ position: 'relative', width: '100%', height: '100%' }}>
      {/* Loading screen */}
      {!loaded && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#080808',
            zIndex: 10,
          }}
        >
          <div
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '11px',
              letterSpacing: '0.3em',
              color: '#555',
              textTransform: 'uppercase',
              marginBottom: '24px',
            }}
          >
            Loading Experience
          </div>
          <div
            style={{
              width: '200px',
              height: '1px',
              background: 'rgba(255,255,255,0.08)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                height: '100%',
                width: `${loadProgress}%`,
                background: 'linear-gradient(90deg, #c9a96e, #e8c98c)',
                transition: 'width 0.1s ease',
              }}
            />
          </div>
          <div
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '10px',
              letterSpacing: '0.2em',
              color: '#333',
              marginTop: '12px',
            }}
          >
            {loadProgress}%
          </div>
        </div>
      )}

      <canvas
        ref={canvasRef}
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.5s ease',
        }}
      />
    </div>
  )
}

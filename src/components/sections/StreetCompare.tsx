'use client'

import Image from 'next/image'
import { useState } from 'react'

const size = { width: 1200, height: 1325, sizes: '(max-width: 1024px) 100vw, 600px' }

/** Two aligned drawings of one street. The slider moves the line between them. */
export function StreetCompare() {
  const [shared, setShared] = useState(55)
  const line = 100 - shared

  return (
    <figure>
      <div className="relative has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-teal-700 rounded-[22px]">
        <Image
          {...size}
          src="/images/illustrations/street-today.webp"
          alt="Drawing of a street with grey and pale homes around an empty square"
          priority
          className="w-full h-auto mix-blend-multiply"
          style={{ clipPath: `inset(0 ${shared}% 0 0)` }}
        />
        <Image
          {...size}
          src="/images/illustrations/street-shared.webp"
          alt="The same street with some homes in magenta, new homes being built and a shared garden"
          priority
          className="absolute inset-0 w-full h-auto mix-blend-multiply"
          style={{ clipPath: `inset(0 0 0 ${line}%)` }}
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-ink" style={{ left: `${line}%` }}>
          <span className="absolute top-[93%] left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ink text-white">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 7-5 5 5 5M15 7l5 5-5 5" />
            </svg>
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={line}
          onChange={(event) => setShared(100 - Number(event.target.value))}
          aria-label="Compare the street today with the street with community-owned homes"
          aria-valuetext={`${shared}% of the drawing shows community-owned homes`}
          className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
        />
      </div>
      <figcaption className="mt-4 flex justify-between gap-6 text-sm leading-snug text-ink-600">
        <span>An imagined street today</span>
        <span className="text-right">
          The same street, with <strong className="font-semibold text-magenta">community-owned homes</strong>
        </span>
      </figcaption>
    </figure>
  )
}

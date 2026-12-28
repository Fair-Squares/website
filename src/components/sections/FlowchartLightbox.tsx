'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { Close } from '@/components/icons'

export function FlowchartLightbox() {
  const [open, setOpen] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (!open) return
    const opener = document.activeElement as HTMLElement | null
    const dialog = dialogRef.current
    dialog?.showModal()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      dialog?.close()
      opener?.focus()
      document.body.style.overflow = previousOverflow
    }
  }, [open])

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="View the flowchart full size"
        className="block w-full bg-white rounded-[20px] p-4 sm:p-[26px] shadow-[0_18px_44px_rgba(35,30,35,0.1)] cursor-zoom-in transition-transform duration-150 hover:-translate-y-0.5"
      >
        <Image
          src="/images/fs-flowchart.jpg"
          alt="Earlier concept diagram of proposed funding and housing roles"
          width={3508}
          height={2481}
          className="w-full h-auto rounded-[10px]"
          sizes="(max-width: 1000px) 100vw, 950px"
        />
      </button>

      {open && (
        <dialog
          ref={dialogRef}
          aria-label="Earlier Fair Squares concept diagram"
          onCancel={(event) => { event.preventDefault(); setOpen(false) }}
          onClick={(event) => { if (event.target === event.currentTarget) setOpen(false) }}
          className="m-0 h-dvh max-h-none w-screen max-w-none border-0 bg-ink/90 p-4 sm:p-8 backdrop:bg-transparent"
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close"
            className="absolute top-5 right-6 w-11 h-11 rounded-full bg-white/[.14] text-white flex items-center justify-center cursor-pointer hover:bg-white/[.24] focus-visible:outline-white"
          >
            <Close className="w-[22px] h-[22px]" />
          </button>
          <p className="absolute top-5 left-6 right-20 text-sm leading-snug text-white">Earlier concept. Fund shares are not property title.</p>
          <div className="flex h-full items-center justify-center pt-14">
          <div className="bg-white rounded-[14px] overflow-auto overscroll-contain max-w-[95vw] max-h-[80dvh]">
            <Image
              src="/images/fs-flowchart.jpg"
              alt="Earlier concept diagram of proposed funding and housing roles"
              width={3508}
              height={2481}
              className="block max-w-[95vw] max-h-[80dvh] w-auto h-auto object-contain"
              sizes="95vw"
            />
          </div>
          </div>
        </dialog>
      )}
    </>
  )
}

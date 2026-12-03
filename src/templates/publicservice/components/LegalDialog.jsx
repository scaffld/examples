import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'

/** Native modal dialog for legal notices: focus trapping and Escape come for free. */
export const LegalDialog = ({ document: doc, onClose }) => {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (doc && !dialog.open) dialog.showModal()
    if (!doc && dialog.open) dialog.close()
  }, [doc])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(event) => event.target === ref.current && onClose()}
      aria-labelledby="legal-title"
      className="m-auto w-[min(40rem,calc(100%-2rem))] bg-white p-0 text-charcoal backdrop:bg-forest-900/70 backdrop:backdrop-blur-sm"
    >
      {doc && (
        <div className="p-8 sm:p-12">
          <div className="flex items-start justify-between gap-6">
            <h2 id="legal-title" className="font-display text-3xl font-semibold tracking-tight text-forest">
              {doc.title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="-mt-1 -mr-2 flex h-10 w-10 shrink-0 items-center justify-center text-stone hover:text-forest"
              aria-label="Close"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-6 space-y-4 leading-relaxed text-stone">
            {doc.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      )}
    </dialog>
  )
}

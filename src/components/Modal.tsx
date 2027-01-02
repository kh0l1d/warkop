import type { ReactNode } from "react"
import { createPortal } from "react-dom"

type ModalProps = {
  isOpen: boolean,
  onClose: () => void,
  children: ReactNode
}

const Modal = ({isOpen, onClose, children}:ModalProps) => {
  if(!isOpen) return null
  return createPortal(
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="min-w-[280px] rounded-lg bg-neutral-900 p-5 text-white shadow-xl"
      >
        {children}
      </div>
    </div>,
    document.body
  )
}

export default Modal
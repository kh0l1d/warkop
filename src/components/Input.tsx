import { type RefObject } from "react"

type InputProps = {
  inputRef: RefObject<HTMLInputElement | null>,
  value: string,
  onChange: (value: string) => void
}

const Input = ({inputRef, value, onChange}: InputProps) => {
  return (
    <>
      <input 
        ref={inputRef}
        className="p-3"
        type="text" 
        placeholder="cari menu..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </>
  )
}

export default Input
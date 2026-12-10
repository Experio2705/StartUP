import { cloneElement } from 'react'

export default function FormField({ id, label, required = false, hint, error, children }) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-mist-50">
        {label}
        {required && <span className="ml-1 text-signal-500">*</span>}
      </label>
      {cloneElement(children, {
        id,
        name: id,
        required,
        'aria-invalid': Boolean(error),
        'aria-describedby': describedBy,
      })}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-2 text-xs text-mist-400">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-signal-400">
          {error}
        </p>
      )}
    </div>
  )
}

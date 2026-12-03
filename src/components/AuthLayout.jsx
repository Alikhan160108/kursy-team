import { useState } from 'react'

export function AuthLayout({ aside, children }) {
  return (
    <section className="auth">
      <div className="glow glow-1" />
      <div className="container auth-grid">
        <aside className="auth-aside">{aside}</aside>
        <div className="auth-card">{children}</div>
      </div>
    </section>
  )
}

export function Field({ label, error, children, hint }) {
  return (
    <label className={`field ${error ? 'field--error' : ''}`}>
      <span className="field-label">{label}</span>
      {children}
      {error ? <span className="field-error">{error}</span> : hint ? <span className="field-hint">{hint}</span> : null}
    </label>
  )
}

export function PasswordInput(props) {
  const [show, setShow] = useState(false)
  return (
    <div className="password">
      <input {...props} type={show ? 'text' : 'password'} />
      <button
        type="button"
        className="password-toggle"
        onClick={() => setShow((v) => !v)}
        aria-label={show ? 'Скрыть пароль' : 'Показать пароль'}
      >
        {show ? 'Скрыть' : 'Показать'}
      </button>
    </div>
  )
}

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AuthLayout, Field, PasswordInput, isEmail } from '../components/AuthLayout.jsx'

const aside = (
  <>
    <span className="eyebrow">Личный кабинет</span>
    <h1>С возвращением! Продолжим с того места, где вы остановились</h1>
    <div className="progress-card">
      <div className="progress-top">
        <span>⚛️ Frontend-разработчик</span>
        <b>64%</b>
      </div>
      <div className="progress"><i style={{ width: '64%' }} /></div>
      <div className="muted">Следующий урок: «Хуки в React»</div>
    </div>
  </>
)

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '', remember: true })
  const [touched, setTouched] = useState({})
  const [done, setDone] = useState(false)

  const errors = {
    email: !isEmail(form.email) ? 'Введите корректный email' : '',
    password: !form.password ? 'Введите пароль' : '',
  }
  const err = (k) => (touched[k] ? errors[k] : '')
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })
  const blur = (k) => () => setTouched({ ...touched, [k]: true })

  const submit = (e) => {
    e.preventDefault()
    setTouched({ email: true, password: true })
    if (!errors.email && !errors.password) setDone(true)
  }

  if (done) {
    return (
      <AuthLayout aside={aside}>
        <div className="success">
          <div className="success-icon">✓</div>
          <h2>Вы вошли</h2>
          <p className="muted">Демо-режим: личный кабинет появится, когда будет готов backend.</p>
          <Link to="/#courses" className="btn btn-primary btn-lg btn-block">К курсам</Link>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout aside={aside}>
      <form onSubmit={submit} noValidate>
        <h2>Вход</h2>
        <p className="muted form-sub">Нет аккаунта? <Link to="/register">Зарегистрироваться</Link></p>

        <Field label="Email" error={err('email')}>
          <input type="email" value={form.email} onChange={set('email')} onBlur={blur('email')} placeholder="you@example.com" autoComplete="email" />
        </Field>
        <Field label="Пароль" error={err('password')}>
          <PasswordInput value={form.password} onChange={set('password')} onBlur={blur('password')} placeholder="Ваш пароль" autoComplete="current-password" />
        </Field>

        <div className="form-row">
          <label className="check">
            <input type="checkbox" checked={form.remember} onChange={set('remember')} />
            <span>Запомнить меня</span>
          </label>
          <a href="#" className="link-muted" onClick={(e) => e.preventDefault()}>Забыли пароль?</a>
        </div>

        <button className="btn btn-primary btn-lg btn-block" type="submit">Войти</button>

        <div className="divider"><span>или</span></div>
        <div className="socials">
          <button type="button" className="btn btn-ghost">GitHub</button>
          <button type="button" className="btn btn-ghost">Google</button>
        </div>
      </form>
    </AuthLayout>
  )
}

import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AuthLayout, Field, PasswordInput, isEmail } from '../components/AuthLayout.jsx'
import { courses } from '../data/courses.js'

function strength(pw) {
  let s = 0
  if (pw.length >= 8) s++
  if (/[A-ZА-Я]/.test(pw) && /[a-zа-я]/.test(pw)) s++
  if (/\d/.test(pw)) s++
  if (/[^\wА-Яа-я]/.test(pw)) s++
  return s
}
const strengthLabel = ['Слишком простой', 'Слабый', 'Средний', 'Хороший', 'Отличный']

// Казахстанский мобильный: +7 (7xx) xxx-xx-xx.
// Значение с «+» уже содержит код страны; «8…» превращается в «+7…»; иначе +7 добавляется сам.
const phoneDigits = (v) => {
  const raw = v.trim()
  let d = raw.replace(/\D/g, '')
  if (!raw.startsWith('+')) {
    if (d.startsWith('8')) d = '7' + d.slice(1)
    else if (d) d = '7' + d
  }
  return d.slice(0, 11)
}
function formatPhone(v) {
  const d = phoneDigits(v)
  if (!d) return ''
  if (d.length === 1) return '+7 '
  let out = '+7 (' + d.slice(1, 4)
  if (d.length > 4) out += ') ' + d.slice(4, 7)
  if (d.length > 7) out += '-' + d.slice(7, 9)
  if (d.length > 9) out += '-' + d.slice(9, 11)
  return out
}
const hasPhone = (v) => phoneDigits(v).length > 1
// Коды мобильных операторов РК: 700–709, 747, 750–759, 760–769, 770–779
const isKzMobile = (v) => /^7(70\d|747|75\d|76\d|77\d)\d{7}$/.test(phoneDigits(v))

const aside = (
  <>
    <span className="eyebrow">Бесплатный старт</span>
    <h1>Создайте аккаунт и начните учиться сегодня</h1>
    <ul className="checklist">
      <li>Первый модуль любого курса — бесплатно</li>
      <li>Наставник ответит на вопросы в чате</li>
      <li>Прогресс и сертификаты в личном кабинете</li>
    </ul>
    <div className="aside-note muted">Уже 12 000+ студентов из всех регионов Казахстана</div>
  </>
)

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', course: '', password: '', confirm: '', agree: false })
  const [touched, setTouched] = useState({})
  const [done, setDone] = useState(false)

  const errors = {
    name: form.name.trim().length < 2 ? 'Введите имя' : '',
    email: !isEmail(form.email) ? 'Введите корректный email' : '',
    phone: hasPhone(form.phone) && !isKzMobile(form.phone) ? 'Номер в формате +7 (7xx) xxx-xx-xx' : '',
    password: form.password.length < 8 ? 'Минимум 8 символов' : '',
    confirm: form.confirm !== form.password || !form.confirm ? 'Пароли не совпадают' : '',
    agree: !form.agree ? 'Нужно согласие' : '',
  }
  const valid = Object.values(errors).every((e) => !e)
  const err = (k) => (touched[k] ? errors[k] : '')
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })
  const blur = (k) => () => setTouched({ ...touched, [k]: true })
  const pwScore = strength(form.password)

  const submit = (e) => {
    e.preventDefault()
    setTouched({ name: true, email: true, phone: true, password: true, confirm: true, agree: true })
    if (valid) setDone(true)
  }

  if (done) {
    return (
      <AuthLayout aside={aside}>
        <div className="success">
          <div className="success-icon">✓</div>
          <h2>Добро пожаловать, {form.name.trim()}!</h2>
          <p className="muted">Аккаунт создан. Мы отправили письмо на <b>{form.email}</b> (демо-режим — без реальной отправки).</p>
          <Link to="/login" className="btn btn-primary btn-lg btn-block">Войти в кабинет</Link>
        </div>
      </AuthLayout>
    )
  }

  return (
    <AuthLayout aside={aside}>
      <form onSubmit={submit} noValidate>
        <h2>Регистрация</h2>
        <p className="muted form-sub">Уже есть аккаунт? <Link to="/login">Войти</Link></p>

        <Field label="Имя" error={err('name')}>
          <input value={form.name} onChange={set('name')} onBlur={blur('name')} placeholder="Как к вам обращаться" autoComplete="name" />
        </Field>
        <Field label="Email" error={err('email')}>
          <input type="email" value={form.email} onChange={set('email')} onBlur={blur('email')} placeholder="you@example.com" autoComplete="email" />
        </Field>
        <Field label="Телефон" error={err('phone')} hint="Необязательно — для связи с куратором">
          <input
            type="tel"
            inputMode="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: formatPhone(e.target.value) })}
            onFocus={() => { if (!form.phone) setForm({ ...form, phone: '+7 ' }) }}
            onBlur={() => {
              if (!hasPhone(form.phone)) setForm({ ...form, phone: '' })
              setTouched({ ...touched, phone: true })
            }}
            placeholder="+7 (7__) ___-__-__"
            autoComplete="tel"
          />
        </Field>
        <Field label="Интересующий курс" hint="Необязательно — можно выбрать позже">
          <select value={form.course} onChange={set('course')}>
            <option value="">Пока не решил(а)</option>
            {courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
          </select>
        </Field>
        <Field label="Пароль" error={err('password')}>
          <PasswordInput value={form.password} onChange={set('password')} onBlur={blur('password')} placeholder="Минимум 8 символов" autoComplete="new-password" />
          {form.password && (
            <div className="strength" data-score={pwScore}>
              <div className="strength-bar"><i /><i /><i /><i /></div>
              <span>{strengthLabel[pwScore]}</span>
            </div>
          )}
        </Field>
        <Field label="Повторите пароль" error={err('confirm')}>
          <PasswordInput value={form.confirm} onChange={set('confirm')} onBlur={blur('confirm')} placeholder="Ещё раз" autoComplete="new-password" />
        </Field>

        <label className={`check ${err('agree') ? 'check--error' : ''}`}>
          <input type="checkbox" checked={form.agree} onChange={set('agree')} onBlur={blur('agree')} />
          <span>Согласен(на) с условиями обучения и обработкой персональных данных</span>
        </label>

        <button className="btn btn-primary btn-lg btn-block" type="submit">Создать аккаунт</button>
      </form>
    </AuthLayout>
  )
}

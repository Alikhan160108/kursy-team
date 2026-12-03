import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'

export function Logo() {
  return (
    <Link to="/" className="logo" aria-label="Kursy — на главную">
      <span className="logo-mark">K</span>
      <span>Kursy</span>
    </Link>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { pathname, hash } = useLocation()

  useEffect(() => setOpen(false), [pathname, hash])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
      <div className="container header-inner">
        <Logo />

        <nav className={`nav ${open ? 'nav--open' : ''}`} aria-label="Основное меню">
          <Link to="/#courses">Курсы</Link>
          <Link to="/#how">Как учимся</Link>
          <Link to="/#reviews">Отзывы</Link>
          <div className="nav-actions">
            <NavLink to="/login" className="btn btn-ghost">Войти</NavLink>
            <NavLink to="/register" className="btn btn-primary">Регистрация</NavLink>
          </div>
        </nav>

        <button
          className={`burger ${open ? 'burger--open' : ''}`}
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  )
}

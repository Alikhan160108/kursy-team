import { Link } from 'react-router-dom'
import { Logo } from './Header.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Logo />
          <p className="muted footer-about">
            Онлайн-школа программирования в Казахстане. Учим с нуля до первой работы в IT — с наставниками и реальными проектами.
          </p>
        </div>
        <div>
          <h4>Направления</h4>
          <Link to="/#courses">Frontend</Link>
          <Link to="/#courses">Backend</Link>
          <Link to="/#courses">DevOps</Link>
          <Link to="/#courses">Дизайн</Link>
        </div>
        <div>
          <h4>Студентам</h4>
          <Link to="/register">Регистрация</Link>
          <Link to="/login">Личный кабинет</Link>
          <Link to="/#how">Как проходит обучение</Link>
        </div>
        <div>
          <h4>Контакты</h4>
          <a href="tel:+77000000000">+7 (700) 000-00-00</a>
          <a href="mailto:hello@kursy.example">hello@kursy.example</a>
          <span className="muted">Алматы · Астана</span>
          <span className="muted">Ежедневно 9:00–21:00 (время Астаны)</span>
        </div>
      </div>
      <div className="container footer-bottom muted">
        © {new Date().getFullYear()} Kursy. Учебный проект команды.
      </div>
    </footer>
  )
}

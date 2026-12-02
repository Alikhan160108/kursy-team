import { Link } from 'react-router-dom'

export default function Register() {
  return (
    <form className="form" onSubmit={(e) => e.preventDefault()}>
      <h1>Регистрация</h1>
      <label>Имя<input type="text" required /></label>
      <label>Email<input type="email" required /></label>
      <label>Пароль<input type="password" required /></label>
      <button className="btn" type="submit">Зарегистрироваться</button>
      <p>Уже есть аккаунт? <Link to="/login">Войти</Link></p>
    </form>
  )
}

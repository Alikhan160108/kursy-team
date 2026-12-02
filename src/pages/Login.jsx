import { Link } from 'react-router-dom'

export default function Login() {
  return (
    <form className="form" onSubmit={(e) => e.preventDefault()}>
      <h1>Вход</h1>
      <label>Email<input type="email" required /></label>
      <label>Пароль<input type="password" required /></label>
      <button className="btn" type="submit">Войти</button>
      <p>Нет аккаунта? <Link to="/register">Зарегистрироваться</Link></p>
    </form>
  )
}

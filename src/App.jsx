import { NavLink, Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Register from './pages/Register.jsx'
import Login from './pages/Login.jsx'

export default function App() {
  return (
    <>
      <header className="header">
        <NavLink to="/" className="logo">Курсы</NavLink>
        <nav>
          <NavLink to="/" end>Главная</NavLink>
          <NavLink to="/register">Регистрация</NavLink>
          <NavLink to="/login">Вход</NavLink>
        </nav>
      </header>
      <main className="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<h1>Страница не найдена</h1>} />
        </Routes>
      </main>
    </>
  )
}

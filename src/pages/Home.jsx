import { Link } from 'react-router-dom'

const courses = [
  { id: 1, title: 'Frontend с нуля', price: '19 900 ₽' },
  { id: 2, title: 'React для начинающих', price: '24 900 ₽' },
  { id: 3, title: 'DevOps: Git, CI/CD, деплой', price: '29 900 ₽' },
]

export default function Home() {
  return (
    <>
      <h1>Онлайн-курсы для разработчиков</h1>
      <p>Выберите курс и начните учиться уже сегодня.</p>
      <div className="cards">
        {courses.map((c) => (
          <article key={c.id} className="card">
            <h2>{c.title}</h2>
            <p className="price">{c.price}</p>
            <Link to="/register" className="btn">Записаться</Link>
          </article>
        ))}
      </div>
    </>
  )
}

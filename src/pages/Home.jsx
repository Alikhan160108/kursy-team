import { useState } from 'react'
import { Link } from 'react-router-dom'
import { categories, courses, formatPrice } from '../data/courses.js'

const stats = [
  { value: '12 000+', label: 'студентов' },
  { value: '17', label: 'регионов Казахстана' },
  { value: '87%', label: 'нашли работу' },
]

const features = [
  { icon: '🧑‍🏫', title: 'Личный наставник', text: 'Практикующий разработчик проверяет код и отвечает на вопросы в течение дня.' },
  { icon: '🛠️', title: 'Реальные проекты', text: 'В портфолио — 5–7 проектов, которые не стыдно показать на собеседовании.' },
  { icon: '💼', title: 'Помощь с работой', text: 'Резюме, пробные собеседования и рекомендации IT-компаниям Казахстана.' },
  { icon: '♾️', title: 'Доступ навсегда', text: 'Все уроки и обновления курса остаются с вами после выпуска.' },
]

const steps = [
  { n: '01', title: 'Выберите курс', text: 'Пройдите бесплатный вводный модуль и поймите, ваше ли это.' },
  { n: '02', title: 'Учитесь в своём темпе', text: 'Видео, практика и дедлайны, которые подстраиваются под ваш график.' },
  { n: '03', title: 'Защитите диплом', text: 'Финальный проект на реальном стеке — и сертификат школы.' },
]

const reviews = [
  { name: 'Айгерим К.', role: 'Frontend-разработчик, Алматы', text: 'Пришла без опыта, через 9 месяцев получила оффер в алматинский стартап. Наставник реально разбирал каждую строчку моего кода.' },
  { name: 'Нурлан Б.', role: 'DevOps-инженер, Астана', text: 'Лучшее — практика: Docker, CI/CD, деплой. На собеседовании спрашивали ровно то, что мы делали руками.' },
  { name: 'Дана С.', role: 'UX/UI-дизайнер, Шымкент', text: 'Удобно совмещать с работой. Портфолио из курса помогло пройти в студию с первой попытки — теперь работаю удалённо.' },
]

function CourseCard({ c }) {
  return (
    <article className="course" style={{ '--h': c.hue }}>
      <div className="course-cover">
        <span className="course-icon" aria-hidden="true">{c.icon}</span>
        {c.hit && <span className="badge badge-hot">Хит</span>}
      </div>
      <div className="course-body">
        <div className="course-meta">
          <span className="chip-sm">{c.category}</span>
          <span className="muted">{c.level} · {c.duration}</span>
        </div>
        <h3>{c.title}</h3>
        <ul className="skills">
          {c.skills.map((s) => <li key={s}>{s}</li>)}
        </ul>
        <div className="course-rating">
          <span className="star">★</span> {c.rating}
          <span className="muted"> · {c.students.toLocaleString('ru-RU')} студентов</span>
        </div>
        <div className="course-footer">
          <div>
            <div className="price">{formatPrice(c.price)}</div>
            <div className="old-price">{formatPrice(c.oldPrice)}</div>
            <div className="installment">Рассрочка 0-0-12</div>
          </div>
          <Link to="/register" className="btn btn-primary">Записаться</Link>
        </div>
      </div>
    </article>
  )
}

export default function Home() {
  const [active, setActive] = useState('Все')
  const list = active === 'Все' ? courses : courses.filter((c) => c.category === active)

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="glow glow-1" />
        <div className="glow glow-2" />
        <div className="container hero-grid">
          <div className="hero-text">
            <span className="pill"><span className="dot" /> Новый поток стартует 15 января</span>
            <h1>
              Освойте IT-профессию <span className="gradient-text">с нуля до первой работы</span>
            </h1>
            <p className="lead">
              Онлайн-курсы для Казахстана: наставники, реальные проекты и помощь в трудоустройстве. Первый модуль — бесплатно, оплата в тенге и рассрочка 0-0-12.
            </p>
            <div className="hero-actions">
              <Link to="/#courses" className="btn btn-primary btn-lg">Выбрать курс</Link>
              <Link to="/register" className="btn btn-ghost btn-lg">Попробовать бесплатно</Link>
            </div>
            <div className="stats">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="stat-value">{s.value}</div>
                  <div className="muted">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="code-window">
              <div className="code-bar"><i /><i /><i /><span>career.js</span></div>
              <pre>
<span className="k">const</span> you = <span className="f">new</span> <span className="t">Developer</span>()
{'\n'}you.<span className="f">learn</span>([<span className="s">'React'</span>, <span className="s">'Git'</span>])
{'\n'}you.<span className="f">build</span>(<span className="s">'portfolio'</span>)
{'\n'}<span className="k">await</span> you.<span className="f">getOffer</span>()
{'\n'}<span className="c">// ✓ Оффер получен 🎉</span>
              </pre>
            </div>
            <div className="float-card float-card-1">
              <span className="float-icon">🎓</span>
              <div><b>Диплом защищён</b><div className="muted">Frontend, поток #42</div></div>
            </div>
            <div className="float-card float-card-2">
              <span className="float-icon">💸</span>
              <div><b>+450 000 ₸</b><div className="muted">первая зарплата</div></div>
            </div>
          </div>
        </div>
      </section>

      {/* COURSES */}
      <section id="courses" className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Каталог</span>
              <h2>Популярные курсы</h2>
            </div>
            <div className="filters" role="tablist" aria-label="Направления">
              {categories.map((cat) => (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active === cat}
                  className={`chip ${active === cat ? 'chip--active' : ''}`}
                  onClick={() => setActive(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="courses">
            {list.map((c) => <CourseCard key={c.id} c={c} />)}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="section">
        <div className="container">
          <span className="eyebrow">Почему мы</span>
          <h2>Учиться здесь — не скучно и не одному</h2>
          <div className="features">
            {features.map((f) => (
              <div key={f.title} className="feature">
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p className="muted">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW */}
      <section id="how" className="section">
        <div className="container">
          <span className="eyebrow">Как учимся</span>
          <h2>Три шага до новой профессии</h2>
          <div className="steps">
            {steps.map((s) => (
              <div key={s.n} className="step">
                <div className="step-n">{s.n}</div>
                <h3>{s.title}</h3>
                <p className="muted">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section id="reviews" className="section">
        <div className="container">
          <span className="eyebrow">Отзывы</span>
          <h2>Что говорят выпускники</h2>
          <div className="reviews">
            {reviews.map((r) => (
              <figure key={r.name} className="review">
                <div className="stars">★★★★★</div>
                <blockquote>«{r.text}»</blockquote>
                <figcaption>
                  <span className="avatar">{r.name[0]}</span>
                  <div><b>{r.name}</b><div className="muted">{r.role}</div></div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container">
          <div className="cta">
            <div>
              <h2>Начните с бесплатного модуля</h2>
              <p>Зарегистрируйтесь за минуту — первые уроки откроются сразу.</p>
            </div>
            <Link to="/register" className="btn btn-light btn-lg">Создать аккаунт</Link>
          </div>
        </div>
      </section>
    </>
  )
}

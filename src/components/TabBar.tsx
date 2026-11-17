import { Navbar } from 'react-bootstrap'
import { NavLink } from 'react-router-dom'

export function TabBar() {
  return (
    <Navbar as="nav" className="tab-bar" aria-label="Основная навигация">
      <NavLink className="tab-button" to="/feed">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="m10 8 6 4-6 4z" /></svg>
        Лента
      </NavLink>
      <button className="tab-button" type="button" disabled>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M7 12h10m-5-5v10" /></svg>
        Добавление
      </button>
      <NavLink className="tab-button" to="/" end>
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>
        Каталог
      </NavLink>
      <button className="tab-button" type="button" disabled>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>
        Вход
      </button>
    </Navbar>
  )
}

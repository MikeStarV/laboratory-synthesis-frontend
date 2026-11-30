import { useState } from 'react'
import { Navbar } from 'react-bootstrap'
import { NavLink, useNavigate } from 'react-router-dom'
import { signOut } from '../api/session'
import { useAppDispatch, useAppSelector } from '../store/store'
import { clearLaboratorySynthesisUser } from '../store/synthesesSlice'
import { RequestStatus } from './RequestStatus'

export function TabBar() {
  const { user, action } = useAppSelector((state) => state.laboratorySyntheses)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const exit = async () => {
    setBusy(true)
    setError('')
    try {
      await signOut()
      dispatch(clearLaboratorySynthesisUser())
      navigate('/')
    } catch {
      setError('Не удалось выйти. Повтори попытку.')
    } finally {
      setBusy(false)
    }
  }
  const accountIcon = <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>
  const addIcon = <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M7 12h10m-5-5v10" /></svg>
  return (
    <>
      <RequestStatus error={error} />
      <Navbar as="nav" className="tab-bar" aria-label="Основная навигация">
        <NavLink className="tab-button" to="/feed">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="m10 8 6 4-6 4z" /></svg>
          Лента
        </NavLink>
        {user
          ? <NavLink className="tab-button" to="/add">{addIcon}Добавление</NavLink>
          : <button className="tab-button" type="button" disabled>{addIcon}Добавление</button>}
        <NavLink className="tab-button" to="/" end>
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>
          Каталог
        </NavLink>
        {user
          ? <button className="tab-button" type="button" onClick={() => void exit()}
              disabled={busy || action.status === 'loading'}>{accountIcon}{busy ? 'Выход…' : 'Выход'}</button>
          : import.meta.env.MODE === 'pages'
            ? <button className="tab-button" type="button" disabled>{accountIcon}Вход</button>
            : <NavLink className="tab-button" to="/auth">{accountIcon}Вход</NavLink>}
      </Navbar>
    </>
  )
}

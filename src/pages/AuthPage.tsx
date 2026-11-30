import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { Button, Form } from 'react-bootstrap'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { isAxiosError } from 'axios'
import { register, signIn } from '../api/session'
import { RequestStatus } from '../components/RequestStatus'
import { useAppDispatch, useAppSelector } from '../store/store'
import { setLaboratorySynthesisUser } from '../store/synthesesSlice'

export function AuthPage() {
  const user = useAppSelector((state) => state.laboratorySyntheses.user)
  const [name, setName] = useState('')
  const [password, setPassword] = useState('')
  const [searchParams] = useSearchParams()
  const mode = searchParams.get('mode') === 'register' ? 'register' : 'login'
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  useEffect(() => {
    document.title = `${mode === 'login' ? 'Вход' : 'Регистрация'} · Лабораторные синтезы`
    setError('')
  }, [mode])
  if (user) return <Navigate to="/" replace />
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setBusy(true)
    const credentials = {
      laboratory_synthesis_user_name: name.trim(), laboratory_synthesis_user_password: password,
    }
    try {
      if (mode === 'register') await register(credentials)
      dispatch(setLaboratorySynthesisUser(await signIn(credentials)))
      navigate('/')
    } catch (reason) {
      const status = isAxiosError(reason) ? reason.response?.status : undefined
      setError(status === 401 ? 'Проверь имя пользователя и пароль.'
        : status === 409 ? 'Такое имя уже занято.'
        : status === 422 ? 'Проверь длину имени и пароля.'
        : 'Сервис входа недоступен. Попробуй позже.')
    } finally {
      setBusy(false)
    }
  }
  return (
    <main className="catalog-screen">
      <header className="catalog-heading"><p>Лабораторные синтезы</p>
        <h1>{mode === 'login' ? 'Вход' : 'Регистрация'}</h1></header>
      <Form className="edit-form" onSubmit={(event) => { void submit(event) }}>
        <Form.Group controlId="laboratory-user">
          <Form.Label>Имя пользователя</Form.Label>
          <Form.Control autoComplete="username" required minLength={3} maxLength={100}
            value={name} onChange={(event) => setName(event.target.value)} disabled={busy} />
        </Form.Group>
        <Form.Group controlId="laboratory-password">
          <Form.Label>Пароль</Form.Label>
          <Form.Control type="password" autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
            required minLength={8} maxLength={128} value={password}
            onChange={(event) => setPassword(event.target.value)} disabled={busy} />
        </Form.Group>
        <Button className="theme-button" type="submit" disabled={busy}>
          {mode === 'login' ? 'Войти' : 'Зарегистрироваться'}
        </Button>
        {!busy && <Link className="btn btn-outline-light"
          to={mode === 'login' ? '/auth?mode=register' : '/auth'}>
          {mode === 'login' ? 'Создать аккаунт' : 'Уже есть аккаунт'}
        </Link>}
        <RequestStatus busy={busy} error={error} />
      </Form>
    </main>
  )
}

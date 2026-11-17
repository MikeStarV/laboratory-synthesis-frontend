import { Spinner } from 'react-bootstrap'

export function RequestStatus({ busy, error }: { busy?: boolean; error?: string | null }) {
  return (
    <>
      {busy && <p className="request-status" role="status"><Spinner size="sm" /> Загрузка…</p>}
      {error && <p className="request-error" role="alert">{error}</p>}
    </>
  )
}

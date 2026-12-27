import { useCallback, useEffect, useState } from 'react'
import { api } from './api.js'
import FloorForm from './FloorForm.jsx'

export const STATUSES = ['Active', 'Under Maintenance', 'Closed']

export default function Dashboard({ session, onLogout }) {
  const [floors, setFloors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [editing, setEditing] = useState(null) // null = closed, {} = new floor

  const request = useCallback(async (path, options) => {
    try {
      return await api(path, { ...options, token: session.token })
    } catch (err) {
      if (err.status === 401) onLogout()
      throw err
    }
  }, [session.token])

  const load = useCallback(async () => {
    try {
      setFloors(await request('/floors'))
      setError('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [request])

  useEffect(() => { load() }, [load])

  async function save(floor) {
    await request(floor.id ? `/floors/${floor.id}` : '/floors',
      { method: floor.id ? 'PUT' : 'POST', body: floor })
    setEditing(null)
    await load()
  }

  async function remove(floor) {
    if (!window.confirm(`Delete "${floor.floorName}"?`)) return
    try {
      await request(`/floors/${floor.id}`, { method: 'DELETE' })
      await load()
    } catch (err) {
      setError(err.message)
    }
  }

  const q = search.trim().toLowerCase()
  const visible = floors.filter(f =>
    (!status || f.serviceStatus === status) &&
    `${f.floorName} ${f.sectionType}`.toLowerCase().includes(q))

  return (
    <>
      <header>
        <strong>Mall Floor Management</strong>
        <span>{session.username} <button onClick={onLogout}>Log out</button></span>
      </header>
      <main className="page">
        <section className="stats">
          <div className="card"><span className="muted">Total floors</span><b>{floors.length}</b></div>
          {STATUSES.map(s => (
            <div className="card" key={s}>
              <span className="muted">{s}</span>
              <b>{floors.filter(f => f.serviceStatus === s).length}</b>
            </div>
          ))}
        </section>

        <div className="toolbar">
          <input aria-label="Search" placeholder="Search floor or section" value={search} onChange={e => setSearch(e.target.value)} />
          <select aria-label="Filter by status" value={status} onChange={e => setStatus(e.target.value)}>
            <option value="">All statuses</option>
            {STATUSES.map(s => <option key={s}>{s}</option>)}
          </select>
          <button className="primary" onClick={() => setEditing({})}>+ Add floor</button>
        </div>

        {error && <p className="error" role="alert">{error}</p>}

        <div className="card table">
          <table>
            <thead><tr><th>ID</th><th>Floor</th><th>Section type</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {visible.map(f => (
                <tr key={f.id}>
                  <td>{f.id}</td>
                  <td>{f.floorName}</td>
                  <td>{f.sectionType}</td>
                  <td><span className={`badge s${STATUSES.indexOf(f.serviceStatus)}`}>{f.serviceStatus}</span></td>
                  <td>
                    <button onClick={() => setEditing(f)}>Edit</button>{' '}
                    <button className="danger" onClick={() => remove(f)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!visible.length && <p className="muted empty">{loading ? 'Loading…' : 'No floors to show'}</p>}
        </div>
      </main>
      {editing && <FloorForm floor={editing} onSave={save} onCancel={() => setEditing(null)} />}
    </>
  )
}

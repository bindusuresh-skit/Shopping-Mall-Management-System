import { useState } from 'react'
import { STATUSES } from './Dashboard.jsx'

export default function FloorForm({ floor, onSave, onCancel }) {
  const [form, setForm] = useState({ floorName: '', sectionType: '', serviceStatus: 'Active', ...floor })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const change = e => setForm({ ...form, [e.target.name]: e.target.value })
  // keep any older status value already stored in the database
  const options = [...new Set([...STATUSES, form.serviceStatus])]

  async function submit(e) {
    e.preventDefault()
    setBusy(true)
    try {
      await onSave(form)
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  return (
    <div className="overlay">
      <form className="card" onSubmit={submit}>
        <h2>{floor.id ? 'Edit floor' : 'Add floor'}</h2>
        <label>Floor name<input name="floorName" value={form.floorName} onChange={change} placeholder="Ground Floor" required autoFocus /></label>
        <label>Section type<input name="sectionType" value={form.sectionType} onChange={change} placeholder="Food Court" required /></label>
        <label>Service status
          <select name="serviceStatus" value={form.serviceStatus} onChange={change}>
            {options.map(s => <option key={s}>{s}</option>)}
          </select>
        </label>
        {error && <p className="error" role="alert">{error}</p>}
        <div className="actions">
          <button type="button" onClick={onCancel}>Cancel</button>
          <button className="primary" disabled={busy}>Save</button>
        </div>
      </form>
    </div>
  )
}

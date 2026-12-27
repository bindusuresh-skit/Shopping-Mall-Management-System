export async function api(path, { method = 'GET', body, token } = {}) {
  const res = await fetch('/api' + path, {
    method,
    headers: {
      ...(body && { 'Content-Type': 'application/json' }),
      ...(token && { Authorization: `Bearer ${token}` })
    },
    body: body && JSON.stringify(body)
  })
  if (!res.ok) {
    const message = res.status === 401 ? (token ? 'Session expired' : 'Invalid username or password')
      : res.status === 400 ? 'Please fill in all fields'
      : res.status === 404 ? 'Floor not found'
      : 'Server error. Is the backend running?'
    throw Object.assign(new Error(message), { status: res.status })
  }
  return res.status === 204 ? null : res.json()
}

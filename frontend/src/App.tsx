import { useEffect, useState } from 'react'
import api from './services/api'

function App() {
  const [status, setStatus] = useState('Checking API...')

  useEffect(() => {
    api.get('/api/v1/health')
      .then(response => {
        setStatus(response.data.status)
      })
      .catch(() => {
        setStatus('API unavailable')
      })
  }, [])

  return (
    <main className="min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold">
        Bar Tour
      </h1>

      <p className="mt-4">
        Backend status: {status}
      </p>
    </main>
  )
}

export default App
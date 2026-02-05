import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()

    // 1. Send Credentials to Django
    const response = await fetch('http://127.0.0.1:8000/api/token/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    })

    const data = await response.json()

    if (response.ok) {
      // 2. Save the Key Card (Access Token) in Browser Storage
      localStorage.setItem('accessToken', data.access)
      alert('Login Successful!')
      navigate('/') // Redirect to Home Page
    } else {
      alert('Invalid Credentials')
    }
  }

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', textAlign: 'center' }}>
      <h2 style={{ color: '#61dafb' }}>Admin Login</h2>
      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        
        <input 
          type="text" 
          placeholder="Username" 
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ padding: '10px', borderRadius: '5px', border: 'none' }}
        />
        
        <input 
          type="password" 
          placeholder="Password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ padding: '10px', borderRadius: '5px', border: 'none' }}
        />
        
        <button type="submit" style={{ 
          padding: '10px', 
          backgroundColor: '#61dafb', 
          color: '#242424', 
          fontWeight: 'bold', 
          border: 'none', 
          borderRadius: '5px', 
          cursor: 'pointer' 
        }}>
          Sign In
        </button>

      </form>
    </div>
  )
}

export default Login
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { API_URL } from './api'

function Register() {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleRegister = async (e) => {
    e.preventDefault()

    const response = await fetch(`${API_URL}/register/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email, password })
    })

    if (response.ok) {
      alert("Registration Successful! Please Login.")
      navigate('/login')
    } else {
      alert("Registration failed. Username might be taken.")
    }
  }

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', textAlign: 'center' }}>
      <h2 style={{ color: '#61dafb' }}>Join the Community</h2>
      <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        
        <input 
          type="text" placeholder="Username" value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ padding: '10px', borderRadius: '5px', border: 'none' }}
          required
        />
        
        <input 
          type="email" placeholder="Email" value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ padding: '10px', borderRadius: '5px', border: 'none' }}
          required
        />

        <input 
          type="password" placeholder="Password" value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ padding: '10px', borderRadius: '5px', border: 'none' }}
          required
        />
        
        <button type="submit" style={{ 
          padding: '10px', backgroundColor: '#61dafb', color: '#242424', 
          fontWeight: 'bold', border: 'none', borderRadius: '5px', cursor: 'pointer' 
        }}>
          Sign Up
        </button>

      </form>
      <p style={{ color: '#888', marginTop: '20px' }}>
        Already have an account? <Link to="/login" style={{ color: '#61dafb' }}>Login here</Link>
      </p>
    </div>
  )
}

export default Register
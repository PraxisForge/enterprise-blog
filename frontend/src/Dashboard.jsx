import { useState, useEffect } from 'react'
import { API_URL, getAuthHeaders } from './api'
import { Link } from 'react-router-dom'

function Dashboard() {
  const [stats, setStats] = useState(null)

  useEffect(() => {
    fetch(`${API_URL}/dashboard/`, {
        headers: getAuthHeaders()
    })
      .then(res => {
        if (res.ok) return res.json()
        throw new Error("Failed to fetch")
      })
      .then(data => setStats(data))
      .catch(err => console.error(err))
  }, [])

  if (!stats) return <div style={{ color: 'white', textAlign: 'center', marginTop: '50px' }}>Loading Stats...</div>

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
          <h1 style={{ color: '#61dafb' }}>User Dashboard</h1>
          <Link to="/" style={{ color: '#ccc', textDecoration: 'none' }}>← Back to Home</Link>
      </div>

      <h2 style={{ color: 'white' }}>Welcome, {stats.username}!</h2>
      <p style={{ color: '#888', marginBottom: '30px' }}>Here is how your content is performing:</p>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
        
        {/* Card 1: Posts */}
        <div style={{ backgroundColor: '#333', padding: '20px', borderRadius: '10px', textAlign: 'center' }}>
            <h3 style={{ margin: '0', color: '#61dafb', fontSize: '3rem' }}>{stats.total_posts}</h3>
            <p style={{ color: '#ccc', margin: '10px 0 0 0' }}>Total Posts</p>
        </div>

        {/* Card 2: Likes */}
        <div style={{ backgroundColor: '#333', padding: '20px', borderRadius: '10px', textAlign: 'center' }}>
            <h3 style={{ margin: '0', color: '#ff4d4d', fontSize: '3rem' }}>{stats.total_likes}</h3>
            <p style={{ color: '#ccc', margin: '10px 0 0 0' }}>Total Likes Received</p>
        </div>

        {/* Card 3: Comments */}
        <div style={{ backgroundColor: '#333', padding: '20px', borderRadius: '10px', textAlign: 'center' }}>
            <h3 style={{ margin: '0', color: '#4CAF50', fontSize: '3rem' }}>{stats.total_comments}</h3>
            <p style={{ color: '#ccc', margin: '10px 0 0 0' }}>Total Comments</p>
        </div>

      </div>
    </div>
  )
}

export default Dashboard
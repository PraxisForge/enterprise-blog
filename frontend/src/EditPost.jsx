import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

function EditPost() {
  const { id } = useParams() // Get the ID from the URL (e.g., /edit/1)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const navigate = useNavigate()

  // 1. Fetch the existing data when the page loads
  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/posts/${id}/`)
      .then(res => res.json())
      .then(data => {
        setTitle(data.title)
        setContent(data.content)
      })
  }, [id])

  // 2. Handle the Update
  const handleUpdate = async (e) => {
    e.preventDefault()
    const token = localStorage.getItem('accessToken')

    const response = await fetch(`http://127.0.0.1:8000/api/posts/${id}/`, {
      method: 'PUT', // PUT means "Update/Replace"
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ title, content })
    })

    if (response.ok) {
      alert("Post Updated!")
      navigate('/')
    } else {
      alert("Failed to update. You might not be the owner.")
    }
  }

  return (
    <div style={{ maxWidth: '600px', margin: '50px auto' }}>
      <h2 style={{ color: '#61dafb', textAlign: 'center' }}>Edit Post</h2>
      <form onSubmit={handleUpdate} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <input 
          type="text" value={title} onChange={e => setTitle(e.target.value)}
          style={{ padding: '15px', borderRadius: '5px', border: 'none', fontSize: '1.2rem' }}
        />
        <textarea 
          value={content} onChange={e => setContent(e.target.value)} rows="10"
          style={{ padding: '15px', borderRadius: '5px', border: 'none', fontFamily: 'sans-serif' }}
        />
        <button type="submit" style={{ 
          padding: '15px', backgroundColor: '#61dafb', color: '#242424', 
          fontWeight: 'bold', border: 'none', borderRadius: '5px', cursor: 'pointer' 
        }}>
          Save Changes
        </button>
      </form>
    </div>
  )
}

export default EditPost
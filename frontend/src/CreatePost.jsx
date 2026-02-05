import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function CreatePost() {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // 1. Get the Key Card from your pocket
    const token = localStorage.getItem('accessToken')

    if (!token) {
      alert("You must be logged in!")
      navigate('/login')
      return
    }

    // 2. Send the Request with the Key Card attached
    const response = await fetch('http://127.0.0.1:8000/api/posts/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}` // <--- THE SECRET SAUCE
      },
      body: JSON.stringify({ title, content })
    })

    if (response.ok) {
      alert("Post Created Successfully!")
      navigate('/')
    } else {
      alert("Failed to create post. Your token might be expired.")
    }
  }

  return (
    <div style={{ maxWidth: '600px', margin: '50px auto' }}>
      <h2 style={{ color: '#61dafb', textAlign: 'center' }}>Create New Post</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        <input 
          type="text" 
          placeholder="Title" 
          value={title}
          onChange={e => setTitle(e.target.value)}
          style={{ padding: '15px', borderRadius: '5px', border: 'none', fontSize: '1.2rem' }}
        />
        
        <textarea 
          placeholder="Write your content here..." 
          value={content}
          onChange={e => setContent(e.target.value)}
          rows="10"
          style={{ padding: '15px', borderRadius: '5px', border: 'none', fontFamily: 'sans-serif' }}
        />
        
        <button type="submit" style={{ 
          padding: '15px', backgroundColor: '#61dafb', color: '#242424', 
          fontWeight: 'bold', border: 'none', borderRadius: '5px', cursor: 'pointer', fontSize: '1rem' 
        }}>
          Publish Post
        </button>

      </form>
    </div>
  )
}

export default CreatePost
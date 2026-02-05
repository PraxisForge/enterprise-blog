import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'

function PostDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [post, setPost] = useState(null)
  const [newComment, setNewComment] = useState('')
  
  // Local state for Likes so we can update UI instantly
  const [likesCount, setLikesCount] = useState(0)
  const [isLiked, setIsLiked] = useState(false)

  const isLoggedIn = !!localStorage.getItem('accessToken')

  // 1. Fetch the Post (With Token to check "is_liked")
  const fetchPost = () => {
    const token = localStorage.getItem('accessToken')
    const headers = { 'Content-Type': 'application/json' }
    
    // Attach token if logged in
    if (token) {
        headers['Authorization'] = `Bearer ${token}`
    }

    fetch(`http://127.0.0.1:8000/api/posts/${id}/`, { headers })
      .then(res => res.json())
      .then(data => {
        setPost(data)
        setLikesCount(data.likes_count)
        setIsLiked(data.is_liked)
      })
      .catch(err => console.error(err))
  }

  useEffect(() => {
    fetchPost()
  }, [id])

  // 2. Handle Like Button Click
  const handleLike = async () => {
    if (!isLoggedIn) {
        alert("Please login to like this post.")
        navigate('/login')
        return
    }

    const token = localStorage.getItem('accessToken')
    
    // Optimistic UI Update (Change it instantly before server replies)
    const previousLiked = isLiked
    const previousCount = likesCount
    setIsLiked(!isLiked)
    setLikesCount(isLiked ? likesCount - 1 : likesCount + 1)

    // Send request to server
    const response = await fetch(`http://127.0.0.1:8000/api/posts/${id}/like/`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`
        }
    })

    // If server fails, revert changes
    if (!response.ok) {
        setIsLiked(previousLiked)
        setLikesCount(previousCount)
        alert("Something went wrong.")
    }
  }

  // 3. Handle Comment Submission
  const handleCommentSubmit = async (e) => {
    e.preventDefault()
    const token = localStorage.getItem('accessToken')

    const response = await fetch(`http://127.0.0.1:8000/api/posts/${id}/comment/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ text: newComment })
    })

    if (response.ok) {
      setNewComment('') 
      fetchPost() 
    } else {
      alert("Failed to post comment.")
    }
  }

  if (!post) return <div style={{ color: 'white', textAlign: 'center', marginTop: '50px' }}>Loading...</div>

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      
      {/* Back Button */}
      <Link to="/" style={{ color: '#61dafb', textDecoration: 'none' }}>← Back to Feed</Link>

      {/* The Blog Post */}
      <div style={{ marginTop: '20px', borderBottom: '1px solid #444', paddingBottom: '20px' }}>
        <h1 style={{ color: 'white', fontSize: '2.5rem', marginBottom: '10px' }}>{post.title}</h1>
        <p style={{ color: '#888' }}>By User #{post.author} on {new Date(post.created_at).toLocaleDateString()}</p>
        
        {/* --- LIKE BUTTON SECTION --- */}
        <div style={{ margin: '20px 0' }}>
            <button 
                onClick={handleLike}
                style={{ 
                    backgroundColor: isLiked ? '#ff4d4d' : '#444', 
                    color: 'white', 
                    border: 'none', 
                    padding: '10px 20px', 
                    borderRadius: '20px', 
                    cursor: 'pointer',
                    fontSize: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    transition: '0.2s'
                }}
            >
               <span>{isLiked ? '❤️ Liked' : '🤍 Like'}</span>
               <span style={{ fontWeight: 'bold' }}>{likesCount}</span>
            </button>
        </div>

        <p style={{ color: '#e0e0e0', lineHeight: '1.6', fontSize: '1.1rem' }}>{post.content}</p>
      </div>

      {/* Comment Section (Same as before) */}
      <div style={{ marginTop: '40px' }}>
        <h3 style={{ color: '#61dafb' }}>Comments ({post.comments.length})</h3>

        <div style={{ marginBottom: '30px' }}>
          {post.comments.length === 0 ? (
            <p style={{ color: '#888' }}>No comments yet. Be the first!</p>
          ) : (
            post.comments.map(comment => (
              <div key={comment.id} style={{ 
                backgroundColor: '#333', padding: '15px', borderRadius: '8px', marginBottom: '10px' 
              }}>
                <strong style={{ color: '#61dafb' }}>{comment.author_username}</strong>
                <span style={{ color: '#888', fontSize: '0.8rem', marginLeft: '10px' }}>
                  {new Date(comment.created_at).toLocaleString()}
                </span>
                <p style={{ color: '#eee', margin: '5px 0 0 0' }}>{comment.text}</p>
              </div>
            ))
          )}
        </div>

        {isLoggedIn ? (
          <form onSubmit={handleCommentSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Write a comment..."
              rows="3"
              style={{ padding: '10px', borderRadius: '5px', border: 'none', width: '100%' }}
              required
            />
            <button type="submit" style={{ 
              alignSelf: 'flex-end', backgroundColor: '#61dafb', color: '#242424', 
              border: 'none', padding: '8px 16px', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' 
            }}>
              Post Comment
            </button>
          </form>
        ) : (
          <p style={{ color: '#888' }}>
            <Link to="/login" style={{ color: '#61dafb' }}>Log in</Link> to leave a comment.
          </p>
        )}
      </div>

    </div>
  )
}

export default PostDetail
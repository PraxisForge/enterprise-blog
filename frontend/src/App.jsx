import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Login from './Login'
import CreatePost from './CreatePost'
import EditPost from './EditPost'
import PostDetail from './PostDetail'
import Dashboard from './Dashboard'
import Register from './Register' // <--- THIS WAS MISSING!
import { API_URL, getAuthHeaders } from './api';

function BlogFeed() {
  const [posts, setPosts] = useState([])
  const isLoggedIn = !!localStorage.getItem('accessToken')

  const fetchPosts = () => {
    fetch(`${API_URL}/posts/`)
      .then(response => response.json())
      .then(data => setPosts(data))
      .catch(error => console.error('Error:', error));
  }

  useEffect(() => {
    fetchPosts()
  }, [])

  const handleDelete = async (id) => {
    if(!confirm("Are you sure you want to delete this post?")) return;
    const response = await fetch(`${API_URL}/posts/${id}/`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    if (response.ok) {
      alert("Post deleted!");
      fetchPosts();
    } else {
      alert("You are not authorized to delete this post.");
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('accessToken'); 
    window.location.reload(); 
  }

  return (
    <div>
      {/* --- HEADER --- */}
      <header style={{ borderBottom: '1px solid #444', marginBottom: '40px', textAlign: 'center', paddingBottom: '20px' }}>
        <h1 style={{ color: '#61dafb', fontSize: '3rem', margin: '0' }}>Enterprise Blog</h1>
        <p style={{ color: '#ccc', fontSize: '1.2rem' }}>Built with Django + React</p>
        
        {/* Navigation Bar */}
        <nav style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', gap: '20px' }}>
           {!isLoggedIn ? (
             <div style={{ display: 'flex', gap: '20px' }}>
                <Link to="/login" style={{ color: '#61dafb', textDecoration: 'none', border: '1px solid #61dafb', padding: '10px 20px', borderRadius: '4px' }}>
                  Login
                </Link>
                <Link to="/register" style={{ backgroundColor: '#61dafb', color: '#242424', textDecoration: 'none', padding: '10px 20px', borderRadius: '4px', fontWeight: 'bold' }}>
                  Sign Up
                </Link>
             </div>
           ) : (
             <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                <Link to="/dashboard" style={{ color: '#61dafb', textDecoration: 'none', border: '1px solid #61dafb', padding: '10px 20px', borderRadius: '4px' }}>
                  My Dashboard
                </Link>
                <Link to="/create" style={{ backgroundColor: '#61dafb', color: '#242424', textDecoration: 'none', padding: '10px 20px', borderRadius: '4px', fontWeight: 'bold' }}>
                  + Create New Post
                </Link>
                <button 
                    onClick={handleLogout}
                    style={{ 
                        backgroundColor: 'transparent', 
                        color: '#ff4d4d', 
                        border: '1px solid #ff4d4d', 
                        padding: '10px 20px', 
                        borderRadius: '4px', 
                        cursor: 'pointer' 
                    }}
                >
                    Logout
                </button>
             </div>
           )}
        </nav>
      </header>

      {/* --- BLOG POSTS LIST --- */}
      <div>
        {posts.map(post => (
            <div key={post.id} style={{ 
              border: '1px solid #444', backgroundColor: '#333', 
              borderRadius: '8px', padding: '25px', marginBottom: '20px', boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
              position: 'relative'
            }}>
              <h2 style={{ margin: '0 0 10px 0', color: '#ffffff' }}>{post.title}</h2>
              <p style={{ fontSize: '0.9rem', color: '#aaaaaa', marginBottom: '15px' }}>
                Posted on: {new Date(post.created_at).toLocaleDateString()}
              </p>
              <p style={{ lineHeight: '1.6', color: '#e0e0e0' }}>{post.content}</p>

              <Link to={`/posts/${post.id}`} style={{ 
                  display: 'block', marginTop: '15px', color: '#61dafb', textDecoration: 'none', fontWeight: 'bold' 
              }}>
                Read more & View {post.comments ? post.comments.length : 0} Comments →
              </Link>

              {isLoggedIn && (
                <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
                  <Link to={`/edit/${post.id}`} style={{ 
                      backgroundColor: '#4CAF50', color: 'white', textDecoration: 'none',
                      padding: '8px 15px', borderRadius: '4px', fontSize: '0.9rem', display: 'inline-block' 
                  }}>
                    Edit
                  </Link>
                  <button 
                    onClick={() => handleDelete(post.id)}
                    style={{ backgroundColor: '#ff4d4d', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '4px', cursor: 'pointer' }}
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
        ))}
      </div>
    </div>
  )
}

function App() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<BlogFeed />} />
          <Route path="/login" element={<Login />} />
          <Route path="/create" element={<CreatePost />} />
          <Route path="/edit/:id" element={<EditPost />} />
          <Route path="/posts/:id" element={<PostDetail />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../styles/blogs.css';

function Blogs() {
  const [allBlogs, setAllBlogs] = useState([]);

  useEffect(() => {
    const fetchBackendBlogs = async () => {
      try {
        // Sirf backend se original blogs lana
        const response = await fetch('http://localhost:5001/api/blogs');
        if (response.ok) {
          const backendPosts = await response.json();
          // Koi dummy data mix nahi karna, sirf database ka data set karna hai
          setAllBlogs(backendPosts);
        } else {
          console.error("Failed to fetch blogs");
          setAllBlogs([]);
        }
      } catch (error) {
        console.error("Backend server error:", error);
        setAllBlogs([]); // Error aane par page khali dikhega, galat data nahi
      }
    };

    fetchBackendBlogs();
  }, []);

  return (
    <div className="blogs-page">
      
      <div className="blogs-header" style={{ position: 'relative' }}>
        <h1>Roamify Travel Blog</h1>
        <p>Inspiration, advice, and tips for your next big adventure.</p>
        
        <Link 
          to="/add-blog" 
          className="nav-btn" 
          style={{ 
            position: 'absolute', 
            top: '30px', 
            right: '30px', 
            textDecoration: 'none'
          }}
        >
          + Add New Blog
        </Link>
      </div>

      <div className="blogs-grid container">
        {allBlogs.length > 0 ? (
          allBlogs.map((post) => (
            <div key={post._id} className="blog-card">
              
              <div className="blog-card-image">
                <span>✈️ Roamify</span>
              </div>
              
              <div className="blog-card-content">
                <span className="blog-category">{post.category}</span>
                <h3>{post.title}</h3>
                <p className="blog-desc">{post.desc}</p>
                
                <div className="blog-meta">
                  <span>{post.date}</span>
                  <Link to={`/blog/${post.slug}`} className="read-more-btn" style={{ textDecoration: 'none' }}>
                    Read More
                  </Link>
                </div>
                
              </div>
            </div>
          ))
        ) : (
          <p style={{ textAlign: "center", width: "100%", padding: "20px" }}>No blogs found. Add some from the dashboard!</p>
        )}
      </div>
      
    </div>
  );
}

export default Blogs;
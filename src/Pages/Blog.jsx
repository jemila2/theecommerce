import React, { useState } from 'react';

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const blogPosts = [
    {
      id: 1,
      title: "The Benefits of Organic Farming for Your Health",
      excerpt: "Discover how choosing organic produce can significantly impact your health and wellbeing...",
      imageText: "🌱 Health",
      author: "Dr. Sarah Johnson",
      date: "March 15, 2024",
      category: "health",
      readTime: "5 min read",
      featured: true
    },
    {
      id: 2,
      title: "Seasonal Eating: What's Fresh This Spring",
      excerpt: "Explore the best fruits and vegetables to enjoy during the spring season for maximum nutrition...",
      imageText: "🍓 Nutrition",
      author: "Chef Michael Chen",
      date: "March 12, 2024",
      category: "nutrition",
      readTime: "4 min read",
      featured: true
    },
    {
      id: 3,
      title: "Sustainable Farming Practices We Support",
      excerpt: "Learn about the eco-friendly farming methods our partner farms use to protect the environment...",
      imageText: "🌍 Sustainability",
      author: "Emily Rodriguez",
      date: "March 8, 2024",
      category: "sustainability",
      readTime: "6 min read",
      featured: false
    },
    {
      id: 4,
      title: "5 Easy Recipes with Fresh Vegetables",
      excerpt: "Quick and delicious recipes you can make with our fresh vegetable delivery...",
      imageText: "👨‍🍳 Recipes",
      author: "Chef Michael Chen",
      date: "March 5, 2024",
      category: "recipes",
      readTime: "3 min read",
      featured: false
    },
    {
      id: 5,
      title: "Understanding Food Labels: Organic vs Natural",
      excerpt: "A comprehensive guide to help you make informed choices about the food you buy...",
      imageText: "📚 Education",
      author: "Dr. Sarah Johnson",
      date: "March 1, 2024",
      category: "education",
      readTime: "7 min read",
      featured: false
    },
    {
      id: 6,
      title: "The Journey from Farm to Your Table",
      excerpt: "Follow the incredible journey of how our fresh produce reaches your doorstep...",
      imageText: "🚚 Delivery",
      author: "Emily Rodriguez",
      date: "February 28, 2024",
      category: "sustainability",
      readTime: "5 min read",
      featured: false
    }
  ];

  const categories = [
    { id: 'all', name: 'All Articles' },
    { id: 'health', name: 'Health' },
    { id: 'nutrition', name: 'Nutrition' },
    { id: 'sustainability', name: 'Sustainability' },
    { id: 'recipes', name: 'Recipes' },
    { id: 'education', name: 'Education' }
  ];

  const filteredPosts = activeCategory === 'all' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);

  const featuredPosts = blogPosts.filter(post => post.featured);

  // Inline styles
  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#f9fafb',
      padding: '2rem 0'
    },
    wrapper: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 1rem'
    },
    header: {
      textAlign: 'center',
      marginBottom: '3rem'
    },
    title: {
      fontSize: '2.25rem',
      fontWeight: 'bold',
      color: '#1f2937',
      marginBottom: '1rem'
    },
    subtitle: {
      fontSize: '1.125rem',
      color: '#6b7280',
      maxWidth: '42rem',
      margin: '0 auto'
    },
    sectionTitle: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: '#1f2937',
      marginBottom: '1.5rem'
    },
    featuredGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr',
      gap: '2rem'
    },
    featuredCard: {
      background: 'white',
      borderRadius: '0.75rem',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      overflow: 'hidden',
      transition: 'box-shadow 0.3s ease'
    },
    imagePlaceholder: {
      position: 'relative',
      width: '100%',
      height: '16rem',
      background: 'linear-gradient(135deg, #84cc16, #22c55e)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontSize: '1.5rem',
      fontWeight: 'bold'
    },
    featuredBadge: {
      position: 'absolute',
      top: '1rem',
      left: '1rem',
      background: '#84cc16',
      color: 'white',
      padding: '0.25rem 0.75rem',
      borderRadius: '9999px',
      fontSize: '0.875rem',
      fontWeight: '600'
    },
    cardContent: {
      padding: '1.5rem'
    },
    metaInfo: {
      display: 'flex',
      alignItems: 'center',
      fontSize: '0.875rem',
      color: '#6b7280',
      marginBottom: '0.75rem',
      flexWrap: 'wrap',
      gap: '0.5rem'
    },
    categoryTag: {
      background: '#dcfce7',
      color: '#166534',
      padding: '0.25rem 0.5rem',
      borderRadius: '9999px',
      textTransform: 'capitalize',
      fontSize: '0.75rem'
    },
    postTitle: {
      fontSize: '1.25rem',
      fontWeight: 'bold',
      color: '#1f2937',
      marginBottom: '0.75rem',
      transition: 'color 0.2s ease'
    },
    excerpt: {
      color: '#6b7280',
      marginBottom: '1rem'
    },
    cardFooter: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    },
    categoriesContainer: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '0.5rem',
      justifyContent: 'center',
      marginBottom: '2rem'
    },
    categoryButton: (active) => ({
      padding: '0.5rem 1rem',
      borderRadius: '9999px',
      fontWeight: '500',
      transition: 'all 0.2s ease',
      border: 'none',
      cursor: 'pointer',
      background: active ? '#84cc16' : 'white',
      color: active ? 'white' : '#6b7280'
    }),
    postsGrid: {
      display: 'grid',
      gridTemplateColumns: '1fr',
      gap: '2rem'
    },
    postCard: {
      background: 'white',
      borderRadius: '0.75rem',
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
      overflow: 'hidden',
      transition: 'box-shadow 0.3s ease'
    },
    smallImagePlaceholder: {
      width: '100%',
      height: '12rem',
      background: 'linear-gradient(135deg, #84cc16, #22c55e)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontSize: '1.125rem',
      fontWeight: 'bold'
    },
    authorAvatar: {
      width: '2rem',
      height: '2rem',
      background: '#dcfce7',
      borderRadius: '9999px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#65a30d',
      fontSize: '0.75rem',
      fontWeight: '600'
    },
    authorInfo: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem'
    },
    newsletter: {
      background: 'linear-gradient(to right, #84cc16, #22c55e)',
      borderRadius: '1rem',
      padding: '2rem',
      textAlign: 'center',
      marginTop: '4rem'
    },
    newsletterTitle: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: 'white',
      marginBottom: '1rem'
    },
    newsletterText: {
      color: '#d9f99d',
      marginBottom: '1.5rem',
      maxWidth: '42rem',
      marginLeft: 'auto',
      marginRight: 'auto'
    },
    newsletterForm: {
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
      maxWidth: '28rem',
      margin: '0 auto'
    },
    input: {
      flex: '1',
      padding: '0.75rem 1rem',
      borderRadius: '0.5rem',
      border: 'none',
      outline: 'none'
    },
    button: {
      background: 'white',
      color: '#65a30d',
      padding: '0.75rem 1.5rem',
      borderRadius: '0.5rem',
      fontWeight: '600',
      border: 'none',
      cursor: 'pointer',
      transition: 'background-color 0.2s ease'
    },
    tagsContainer: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '0.5rem',
      marginTop: '3rem'
    },
    tag: {
      background: '#f3f4f6',
      color: '#374151',
      padding: '0.25rem 0.75rem',
      borderRadius: '9999px',
      fontSize: '0.875rem',
      cursor: 'pointer',
      transition: 'all 0.2s ease'
    },
    emptyState: {
      textAlign: 'center',
      padding: '3rem 0'
    },
    emptyIcon: {
      fontSize: '3rem',
      color: '#9ca3af',
      marginBottom: '1rem'
    },
    emptyTitle: {
      fontSize: '1.25rem',
      fontWeight: '600',
      color: '#6b7280',
      marginBottom: '0.5rem'
    },
    emptyText: {
      color: '#6b7280'
    }
  };

  // Media queries as classes
  const mediaQueries = `
    @media (min-width: 768px) {
      .blog-title { font-size: 3rem; }
      .newsletter-title { font-size: 1.875rem; }
      .newsletter-form { flex-direction: row; }
      .posts-grid { grid-template-columns: 1fr 1fr; }
    }
    @media (min-width: 1024px) {
      .featured-grid { grid-template-columns: 1fr 1fr; }
      .posts-grid { grid-template-columns: 1fr 1fr 1fr; }
    }
    .featured-card:hover { box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1); }
    .post-card:hover { box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1); }
    .post-title:hover { color: #65a30d; }
    .category-button:hover { background: #f3f4f6; }
    .read-more:hover { color: #4d7c0f; }
    .tag:hover { background: #dcfce7; color: #166534; }
    .button:hover { background: #f3f4f6; }
    .input:focus { box-shadow: 0 0 0 2px white; }
  `;

  return (
    <>
      <style>{mediaQueries}</style>
      <div style={styles.container}>
        <div style={styles.wrapper}>
          {/* Header Section */}
          <div style={styles.header}>
            <h1 style={{...styles.title}} className="blog-title">Vegefoods Blog</h1>
            <p style={styles.subtitle}>
              Discover fresh insights about organic living, healthy recipes, and sustainable farming practices
            </p>
          </div>

          {/* Featured Posts */}
          {activeCategory === 'all' && (
            <section style={{marginBottom: '2rem'}}>
              <h2 style={styles.sectionTitle}>Featured Articles</h2>
              <div style={styles.featuredGrid} className="featured-grid">
                {featuredPosts.map(post => (
                  <div key={post.id} style={styles.featuredCard} className="featured-card">
                    <div style={styles.imagePlaceholder}>
                      {post.imageText}
                      <span style={styles.featuredBadge}>Featured</span>
                    </div>
                    <div style={styles.cardContent}>
                      <div style={styles.metaInfo}>
                        <span>{post.date}</span>
                        <span>•</span>
                        <span>{post.readTime}</span>
                        <span>•</span>
                        <span style={styles.categoryTag}>{post.category}</span>
                      </div>
                      <h3 style={styles.postTitle} className="post-title">{post.title}</h3>
                      <p style={styles.excerpt}>{post.excerpt}</p>
                      <div style={styles.cardFooter}>
                        <span style={{fontSize: '0.875rem', fontWeight: '500', color: '#374151'}}>By {post.author}</span>
                        <button style={{color: '#65a30d', fontWeight: '600', fontSize: '0.875rem', display: 'flex', alignItems: 'center', background: 'none', border: 'none', cursor: 'pointer'}} className="read-more">
                          Read More
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" style={{ marginLeft: '4px' }}>
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Categories Filter */}
          <section style={{marginBottom: '2rem'}}>
            <div style={styles.categoriesContainer}>
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  style={styles.categoryButton(activeCategory === category.id)}
                  className="category-button"
                >
                  {category.name}
                </button>
              ))}
            </div>
          </section>

          {/* Blog Posts Grid */}
          <section>
            <h2 style={styles.sectionTitle}>
              {activeCategory === 'all' ? 'All Articles' : categories.find(cat => cat.id === activeCategory)?.name}
            </h2>
            
            <div style={styles.postsGrid} className="posts-grid">
              {filteredPosts.map(post => (
                <article key={post.id} style={styles.postCard} className="post-card">
                  <div style={styles.smallImagePlaceholder}>
                    {post.imageText}
                  </div>
                  <div style={styles.cardContent}>
                    <div style={styles.metaInfo}>
                      <span>{post.date}</span>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>
                    
                    <h3 style={{...styles.postTitle, fontSize: '1.125rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden'}} className="post-title">
                      {post.title}
                    </h3>
                    
                    <p style={{...styles.excerpt, fontSize: '0.875rem', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden'}}>
                      {post.excerpt}
                    </p>
                    
                    <div style={styles.cardFooter}>
                      <div style={styles.authorInfo}>
                        <div style={styles.authorAvatar}>
                          {post.author.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>{post.author}</span>
                      </div>
                      <span style={styles.categoryTag}>{post.category}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* No Posts Message */}
            {filteredPosts.length === 0 && (
              <div style={styles.emptyState}>
                <div style={styles.emptyIcon}>📝</div>
                <h3 style={styles.emptyTitle}>No articles found</h3>
                <p style={styles.emptyText}>Try selecting a different category to see more articles.</p>
              </div>
            )}
          </section>

          {/* Newsletter Section */}
          <section style={styles.newsletter}>
            <h2 style={styles.newsletterTitle} className="newsletter-title">Stay Updated with Our Latest Articles</h2>
            <p style={styles.newsletterText}>
              Get the latest tips on healthy living, recipes, and sustainable practices delivered to your inbox.
            </p>
            <div style={styles.newsletterForm} className="newsletter-form">
              <input 
                type="email" 
                placeholder="Enter your email"
                style={styles.input}
                className="input"
              />
              <button style={styles.button} className="button">
                Subscribe
              </button>
            </div>
          </section>

          {/* Popular Tags */}
          <section style={{marginTop: '3rem'}}>
            <h3 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#1f2937', marginBottom: '1rem' }}>
              Popular Topics
            </h3>
            <div style={styles.tagsContainer}>
              {['Organic Farming', 'Healthy Recipes', 'Seasonal Produce', 'Food Sustainability', 'Nutrition Tips', 'Cooking Guides', 'Farm to Table', 'Eco Friendly'].map(tag => (
                <span key={tag} style={styles.tag} className="tag">
                  #{tag}
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default Blog;
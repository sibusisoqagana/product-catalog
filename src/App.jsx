// product catalog app - fetches from fake store api

import React, { useState, useEffect } from 'react'

function App() {
  // storing products and search stuff
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  // fetch products when page loads
  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok')
        }
        return response.json()
      })
      .then(data => {
        setProducts(data)
        setFilteredProducts(data)
        setLoading(false)
      })
      .catch(() => {
        setError(true)
        setLoading(false)
      })
  }, [])

  // when user types in search box
  function handleSearch(event) {
    const query = event.target.value
    setSearchQuery(query)

    // filter by title - case insensitive
    const filtered = products.filter(product =>
      product.title.toLowerCase().includes(query.toLowerCase())
    )
    setFilteredProducts(filtered)
  }

  return (
    <div className="app">
      <h1>Product Catalog</h1>

      <input
        type="text"
        className="search-box"
        placeholder="Search products..."
        value={searchQuery}
        onChange={handleSearch}
      />

      {loading && <p className="loading">Loading...</p>}

      {error && <p className="error">Failed to load products.</p>}

      {!loading && !error && (
        <div className="product-grid">
          {filteredProducts.length === 0 ? (
            <p className="no-results">No products found</p>
          ) : (
            filteredProducts.map(product => (
              <div key={product.id} className="product-card">
                <img src={product.image} alt={product.title} />
                <h3>{product.title}</h3>
                <p className="price">${product.price}</p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}

export default App
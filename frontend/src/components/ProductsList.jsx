import React, { useEffect, useState } from 'react';

const ProductsList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5100/api/products')
      .then(response => {
        if (!response.ok) {
          throw new Error('Error loading products');
        }
        return response.json();
      })
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(error => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div>Loading products...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div>
      <h2>Products List </h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {products.map(product => (
          <li
            key={product._id}
            style={{
              marginBottom: '20px',
              padding: '10px',
              border: '1px solid #ccc',
              borderRadius: '8px',
              maxWidth: '300px'
            }}
          >
            {product.image && (
              <img
                src={product.image}
                alt={product.name}
                width="150"
                height="150"
                style={{ objectFit: 'cover', borderRadius: '8px', marginBottom: '10px' }}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://via.placeholder.com/150?text=No+Image';
                }}
              />
            )}
            <div><strong>Name:</strong> {product.name}</div>
            <div><strong>Price:</strong> {product.price} $</div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductsList;

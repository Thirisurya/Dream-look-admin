import React from 'react';
import { Link } from 'react-router-dom';
import { useGetTopProductsQuery } from '../slices/productsApiSlice';
import { FaStar } from 'react-icons/fa';
import './ProductCarousel.css';

const ProductCarousel = () => {
    const { data: products, isLoading, error } = useGetTopProductsQuery();

    return isLoading ? (
        // Typically you'd show a loader here, but keeping it simple or empty
        null
    ) : error ? (
        <div className="error-message">{error?.data?.message || error.error}</div>
    ) : (
        <div className="carousel-container">
            <h2 className="carousel-title">Top Rated Products</h2>
            <div className="carousel">
                {products.map((product) => (
                    <div key={product._id} className="carousel-item">
                        <Link to={`/product/${product._id}`} className="carousel-link">
                            <img src={product.image} alt={product.name} className="carousel-img" />
                            <div className="carousel-caption">
                                <h3>
                                    {product.name} (₹{product.price})
                                </h3>
                            </div>
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductCarousel;

import React from 'react';
import { Link } from 'react-router-dom';
import Product from '../components/Product';
import ProductCarousel from '../components/ProductCarousel';
import { useGetProductsQuery } from '../slices/productsApiSlice';
import Button from '../components/ui/Button';
import './HomeScreen.css';

const HomeScreen = () => {
    // Fetch latest products (page 1 is fine for "latest")
    const { data, isLoading, error } = useGetProductsQuery({ keyword: '', pageNumber: 1 });

    return (
        <div className="homescreen">
            {/* Hero Section */}
            <div className="hero-section">
                <div className="hero-content">
                    <h1>Dream Look</h1>
                    <p>Elevate Your Style with Premium Fashion for Men</p>
                    <Link to="/collection" className="btn-hero-link">
                        <Button size="lg" variant="accent">
                            Shop Collection
                        </Button>
                    </Link>
                </div>
            </div>

            {/* Featured Section */}
            <div className="section">
                <ProductCarousel />
            </div>

            {/* Latest Products Preview */}
            <div className="section latest-products">
                <div className="section-header">
                    <h2 className="section-title">Latest Arrivals</h2>
                    <Link to="/collection" className="view-all-link">
                        View All <span className="arrow">&rarr;</span>
                    </Link>
                </div>

                {isLoading ? (
                    <div className="loading-spinner">Loading...</div>
                ) : error ? (
                    <div className="error-message">{error?.data?.message || error.error}</div>
                ) : (
                    <div className="products-grid">
                        {/* Show only first 4 products */}
                        {data.products.slice(0, 4).map((product) => (
                            <div key={product._id} className="product-item">
                                <Product product={product} />
                            </div>
                        ))}
                    </div>
                )}

                <div className="cta-section">
                    <Link to="/collection">
                        <Button variant="secondary" size="lg">Browse Full Collection</Button>
                    </Link>
                </div>
            </div>

            {/* Features / Why Choose Us */}
            <div className="features-section">
                <div className="feature-item">
                    <h3>Premium Quality</h3>
                    <p>Crafted with the finest materials for lasting comfort and style.</p>
                </div>
                <div className="feature-item">
                    <h3>Modern Design</h3>
                    <p>Contemporary styles that keep you looking sharp for any occasion.</p>
                </div>
                <div className="feature-item">
                    <h3>Fast Shipping</h3>
                    <p>Quick and reliable delivery to your doorstep.</p>
                </div>
            </div>
        </div>
    );
};

export default HomeScreen;

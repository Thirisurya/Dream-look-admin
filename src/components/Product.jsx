import React from 'react';
import { Link } from 'react-router-dom';
import { FaStar } from 'react-icons/fa';
import Button from './ui/Button';
import './Product.css';

const Product = ({ product }) => {
    return (
        <div className="card product-card">
            <div className="card-img-wrapper">
                <Link to={`/product/${product._id}`}>
                    <img src={product.image} alt={product.name} className="product-image" />
                </Link>
            </div>
            <div className="product-info">
                <Link to={`/product/${product._id}`}>
                    <h3 className="product-name">{product.name}</h3>
                </Link>
                <div className="product-rating">
                    <span>{product.rating}</span> <FaStar color="#fbbf24" size={14} />
                    <span className="reviews">({product.numReviews})</span>
                </div>
                <div className="product-price-row">
                    <h3 className="product-price">₹{product.price}</h3>
                    <Link to={`/product/${product._id}`}>
                        <Button variant="ghost" size="sm">
                            View
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Product;

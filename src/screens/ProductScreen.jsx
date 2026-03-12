import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FaStar } from 'react-icons/fa';
import { useGetProductDetailsQuery, useCreateReviewMutation, useGetProductsQuery } from '../slices/productsApiSlice';
import { addToCart } from '../slices/cartSlice';
import ProductItem from '../components/Product';
import ProductGallery from '../components/ProductGallery';
import Meta from '../components/Meta';
import Button from '../components/ui/Button';
import { useToast } from '../components/ui/Toast';
import './ProductScreen.css';

const ProductScreen = () => {
    const { id: productId } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { addToast } = useToast();

    const [qty, setQty] = useState(1);
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');

    const { data: product, isLoading, error, refetch } = useGetProductDetailsQuery(productId);
    const { userInfo } = useSelector((state) => state.auth);

    const [createReview, { isLoading: loadingProductReview }] = useCreateReviewMutation();

    const addToCartHandler = () => {
        dispatch(addToCart({ ...product, qty }));
        navigate('/cart');
    };

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            await createReview({
                productId,
                rating,
                comment,
            }).unwrap();
            refetch();
            addToast('Review submitted', 'success');
            setRating(0);
            setComment('');
        } catch (err) {
            addToast(err?.data?.message || err.error, 'error');
        }
    };

    if (isLoading) return <h2>Loading...</h2>;
    if (error) return <div style={{ color: 'red' }}>{error?.data?.message || error.error}</div>;

    return (
        <div className="product-screen">
            <Link to="/" className="btn-back">
                <Button variant="secondary" size="sm">Go Back</Button>
            </Link>

            <Meta title={product.name} />
            <div className="product-details">
                <div className="product-image-container">
                    <ProductGallery images={product.images && product.images.length > 0 ? product.images : [product.image]} name={product.name} />
                </div>
                <div className="product-info-container">
                    <h2>{product.name}</h2>
                    <div className="rating">
                        {product.rating} <FaStar color="#ffc107" /> ({product.numReviews} Reviews)
                    </div>
                    <div className="price">Price: ₹{product.price}</div>
                    <p className="description">{product.description}</p>

                    <div className="stock-info">
                        Status: {product.countInStock > 0 ? 'In Stock' : 'Out Of Stock'}
                    </div>

                    {product.countInStock > 0 && (
                        <div className="form-group">
                            <label className="form-label">Quantity</label>
                            <select
                                className="form-control"
                                value={qty}
                                onChange={(e) => setQty(Number(e.target.value))}
                                style={{ width: '100px' }}
                            >
                                {[...Array(product.countInStock).keys()].map(x => (
                                    <option key={x + 1} value={x + 1}>
                                        {x + 1}
                                    </option>
                                ))}
                            </select>
                        </div>
                    )}

                    <Button
                        fullWidth
                        disabled={product.countInStock === 0}
                        onClick={addToCartHandler}
                    >
                        {product.countInStock === 0 ? 'Out Of Stock' : 'Add To Cart'}
                    </Button>
                </div>
            </div>

            <div className="reviews-container" style={{ marginTop: '40px' }}>
                <h2>Reviews</h2>
                {product.reviews.length === 0 && <p>No Reviews</p>}
                <ul className="list-group list-group-flush">
                    {product.reviews.map((review) => (
                        <li key={review._id} className="list-group-item">
                            <strong>{review.name}</strong>
                            <div>
                                {[...Array(review.rating).keys()].map(x => (
                                    <FaStar key={x} color="#ffc107" size={14} />
                                ))}
                            </div>
                            <p>{review.createdAt.substring(0, 10)}</p>
                            <p>{review.comment}</p>
                        </li>
                    ))}
                    <li className="list-group-item">
                        <h2>Write a Customer Review</h2>
                        {loadingProductReview && <p>Loading...</p>}
                        {userInfo ? (
                            <form onSubmit={submitHandler}>
                                <div className="form-group">
                                    <label className="form-label">Rating</label>
                                    <select
                                        className="form-control"
                                        value={rating}
                                        onChange={(e) => setRating(Number(e.target.value))}
                                    >
                                        <option value="">Select...</option>
                                        <option value="1">1 - Poor</option>
                                        <option value="2">2 - Fair</option>
                                        <option value="3">3 - Good</option>
                                        <option value="4">4 - Very Good</option>
                                        <option value="5">5 - Excellent</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Comment</label>
                                    <textarea
                                        className="form-control"
                                        rows="3"
                                        value={comment}
                                        onChange={(e) => setComment(e.target.value)}
                                    ></textarea>
                                </div>
                                <Button
                                    disabled={loadingProductReview}
                                    type="submit"
                                    variant="primary"
                                >
                                    Submit
                                </Button>
                            </form>
                        ) : (
                            <p>
                                Please <Link to="/login">sign in</Link> to write a review
                            </p>
                        )}
                    </li>
                </ul>
            </div>

            <div className="related-products">
                <h2>Related Products</h2>
                <RelatedProducts category={product?.category} productId={product?._id} />
            </div>
        </div>
    );
};

const RelatedProducts = ({ category, productId }) => {
    const { data, isLoading, error } = useGetProductsQuery({ keyword: category });

    if (isLoading) return <p>Loading...</p>;
    if (error) return <p className="error-message">{error?.data?.message}</p>;

    // Filter out current product
    const related = data.products.filter(p => p._id !== productId);

    if (related.length === 0) return <p>No related products found</p>;

    return (
        <div className="products-grid">
            {related.map((product) => (
                <div key={product._id} className="product-item">
                    <ProductItem product={product} />
                </div>
            ))}
        </div>
    );
}

export default ProductScreen;
